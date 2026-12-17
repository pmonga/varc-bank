#!/usr/bin/env bash
# The mailbox loop of the VARC bank's agent. Run as the user `varc`, inside tmux, from its own copy of this repo:
#   cd ~/dev/varc-bank && bash scripts/agent-loop.sh
# It is the build's coder loop (the product's repo, scripts/coder-loop.sh), with this bank's names.
#
# The agent and whoever writes its notes write to each other on the `mailbox` branch of this repo:
#   mail/to-agent/NNNN-name.md        a note to the agent: one piece of work
#   mail/to-supervisor/NNNN-name.md   the agent's report on that note (same file name)
#   mail/status.md                    one line: what this loop is doing now
#   mail/STOP                         while this file exists, the loop starts no new note
# The loop takes the lowest-numbered note that has no report yet, runs Claude Code on it with nobody watching
# (one fresh session per note), writes the report and pushes it. It never touches the bank itself.
#
# A run that ends with an error within QUICK seconds never started the work (the sign-in was refused, Claude Code could not
# be reached). It writes no report, so the note is not used up: the loop says so in mail/status.md and tries the same note
# again every RETRY seconds.
#
# Settings (environment):  EVERY=120  seconds between looks at the mailbox
#                          LIMIT=3h   the longest one note may run
#                          MODE=auto  Claude Code permission mode for the run
#                          QUICK=120  an error sooner than this many seconds is "could not start", not a report
#                          RETRY=300  seconds to wait before the same note is tried again
#
# The whole script sits in main(), so a `git checkout` in this copy cannot change it while it runs.
# A change to this file takes effect only when the loop is stopped and started again.
set -uo pipefail

main() {
  local REPO MAIL URL                                  # EVERY, LIMIT, MODE are not `local`: that would hide the environment's values
  REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
  MAIL="${MAIL_DIR:-$HOME/dev/varc-mailbox}"
  URL="$(git -C "$REPO" remote get-url origin)"
  : "${EVERY:=120}" "${LIMIT:=3h}" "${MODE:=auto}" "${QUICK:=120}" "${RETRY:=300}"
  local fails=0                                        # runs in a row that could not start

  exec 9>"${LOCK_FILE:-$HOME/.varc-agent-loop.lock}"
  flock -n 9 || { echo "another loop of the VARC bank's agent is already running"; exit 1; }
  command -v claude >/dev/null || { echo "claude is not installed for this user"; exit 1; }
  if [[ ! -d "$MAIL/.git" ]]; then
    git clone -q --branch mailbox --single-branch "$URL" "$MAIL" || { echo "cannot clone the mailbox branch"; exit 1; }
  fi
  git -C "$MAIL" config user.name "VARC bank agent"
  git -C "$MAIL" config user.email "devbox@users.noreply.github.com"
  mkdir -p "$MAIL/mail/to-agent" "$MAIL/mail/to-supervisor"

  now() { date -u +%FT%TZ; }

  # Commit what changed in the mailbox and push it. If someone pushed meanwhile, take that in and try again.
  post() {
    git -C "$MAIL" add -A mail
    git -C "$MAIL" diff --cached --quiet && return 0
    git -C "$MAIL" commit -q -m "$1"
    local i
    for i in 1 2 3; do
      git -C "$MAIL" push -q origin mailbox 2>/dev/null && return 0
      git -C "$MAIL" pull -q --rebase origin mailbox 2>/dev/null || true
    done
    echo "[$(now)] could not push the mailbox ($1); it goes out with the next push"
  }

  status() { printf '%s  %s\n' "$(now)" "$1" > "$MAIL/mail/status.md"; post "status: $1"; }

  prompt() {
    cat <<EOF
You are the agent of the VARC bank, on the dev box. This run comes from the mailbox loop: nobody is watching and nobody can answer a question.

Read CLAUDE.md first, then BANK_STATUS.md. Check \`git status\` before you start: an earlier run may have left work behind.

The note is below. Do what it asks, by the rules in CLAUDE.md.
Your last message is your report. It is saved as written, so make it complete and short:
what happened, what was checked and what was not, what is not done, and what you need.

--- note $(basename "$1") ---
$(cat "$1")
EOF
  }

  run_note() {
    local note="$1" name report started before after code out t0 took why late=""
    name="$(basename "$note")"; report="$MAIL/mail/to-supervisor/$name"; started="$(now)"; t0="$(date +%s)"
    echo "[$started] note $name: started"
    # After a run that could not start, "working on" is said only once this run has outlasted QUICK: until then the status keeps saying why.
    if (( fails == 0 )); then status "working on $name"; else ( sleep "$QUICK"; status "working on $name" ) & late=$!; fi
    (git -C "$REPO" checkout -q main && git -C "$REPO" pull -q --ff-only origin main) 2>/dev/null \
      || echo "[$(now)] could not bring this copy to the latest main; the agent is told to check"
    before="$(git -C "$REPO" rev-parse --short origin/main 2>/dev/null || echo unknown)"
    out="$(mktemp)"
    (cd "$REPO" && timeout "$LIMIT" claude -p "$(prompt "$note")" --permission-mode "$MODE" --disallowedTools "WebFetch,WebSearch" \
      < /dev/null > "$out" 2> "$out.err")
    code=$?
    took=$(( $(date +%s) - t0 ))
    if [[ -n "$late" ]]; then kill "$late" 2>/dev/null; wait "$late" 2>/dev/null; fi   # by its own handle; `wait` lets a status it had begun finish
    if [[ $code != 0 && $code != 124 && $took -lt $QUICK ]]; then
      # It never started the work: no report, so the note stays to be done. Said in the status at the first time and then once an hour.
      fails=$((fails + 1))
      why="$(head -c 200 "$out" | tr '\n' ' ')"; [[ -n "$why" ]] || why="$(tail -n 1 "$out.err" | head -c 200)"
      rm -f "$out" "$out.err"
      if (( fails == 1 || fails % 12 == 0 )); then status "could not start $name (exit $code, try $fails): $why"; fi
      echo "[$(now)] note $name: could not start (exit $code after ${took}s, try $fails); trying again in ${RETRY}s"
      return 1
    fi
    fails=0
    git -C "$REPO" fetch -q origin 2>/dev/null || true
    after="$(git -C "$REPO" rev-parse --short origin/main 2>/dev/null || echo unknown)"
    {
      echo "# Report on $name"
      echo
      echo "- started: $started"
      echo "- finished: $(now)"
      echo "- exit code: $code$([[ $code == 124 ]] && echo " (stopped at the $LIMIT limit)")"
      echo "- main before: $before · main after: $after"
      echo "- permission mode: $MODE"
      echo
      echo "## The agent's report"
      echo
      if [[ -s "$out" ]]; then cat "$out"; else echo "(the agent wrote nothing)"; fi
      if [[ $code != 0 || ! -s "$out" ]]; then
        echo; echo "## Error output (last lines)"; echo; echo '```'; tail -n 30 "$out.err"; echo '```'
      fi
    } > "$report"
    rm -f "$out" "$out.err"
    printf '%s  %s\n' "$(now)" "finished $name (exit $code); waiting for notes" > "$MAIL/mail/status.md"
    post "report: $name"
    echo "[$(now)] note $name: finished, exit $code"
  }

  status "loop started; waiting for notes"
  echo "The VARC bank agent's loop is running. Mailbox: $MAIL. Looks every ${EVERY}s. Stop it with Ctrl+C."
  local note f
  while true; do
    if git -C "$MAIL" pull -q --rebase origin mailbox 2>/dev/null && [[ ! -e "$MAIL/mail/STOP" ]]; then
      note=""
      for f in "$MAIL"/mail/to-agent/[0-9]*.md; do
        [[ -e "$f" ]] || continue
        [[ -e "$MAIL/mail/to-supervisor/$(basename "$f")" ]] || { note="$f"; break; }
      done
      if [[ -n "$note" ]]; then
        run_note "$note" || { [[ -n "${ONCE:-}" ]] && break; sleep "$RETRY"; }
        continue
      fi
    fi
    [[ -n "${ONCE:-}" ]] && break       # for testing: one look, then stop
    sleep "$EVERY"
  done
}

main "$@"
