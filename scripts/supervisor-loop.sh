#!/usr/bin/env bash
# The loop of the VARC bank's supervisor. Run as the supervisor's own user (`sup`), inside tmux, from its own copy of this repo:
#   cd ~/dev/varc-bank && bash scripts/supervisor-loop.sh
# It is the build's supervisor loop (the product's repo, scripts/supervisor-loop.sh), with this bank's names. The build's
# supervisor runs in a loop of its own; the two share nothing but the user.
#
# Each round is one fresh Claude Code session with nobody watching. The session reads MAIL/supervisor/HANDBOOK.md and does one
# round of supervising: it reads the agent's reports and the merges on main, and writes notes. It writes files only; this loop
# does all the git.
#
# Two folders, both this user's own:
#   REPO  this copy of the repo (where this script lives). Brought to main before each round; it can never push.
#   MAIL  this user's copy of the `mailbox` branch (MAIL_DIR, default ~/dev/varc-mailbox; cloned if missing). Its push address is
#         set to one that cannot work too, so a plain `git push` there fails; the loop's own pushes name the real address.
#
# A round starts, at a look every EVERY seconds, when any of these holds:
#   a report in mail/to-supervisor/ is new or changed since the last round; supervisor/from-owner.md changed since then;
#   fewer than MIN notes in mail/to-agent/ have no report, and those notes are not the same as when the last round ended;
#   no round has ended for QUIET.
# While supervisor/STOP exists, no round starts (mail/STOP is the agent's and does not stop this loop).
#
# After a round, only these are committed and pushed from MAIL: mail/to-agent/, mail/STOP, supervisor/for-owner.md,
# supervisor/STATE.md, supervisor/log.md. Anything else the session changed is put back, and so is any change to a note the
# agent has reported on or is on now (named in mail/status.md). supervisor/status.md says which files were put back.
#
# A run that ends with an error within QUICK seconds could not start: no round is counted, the status says so, and it is tried
# again every RETRY seconds.
#
# Settings (environment):  EVERY=300   seconds between looks at the mailbox
#                          MIN=2       a round starts when fewer notes than this have no report
#                          QUIET=3h    a round starts when none has ended for this long (s, m, h or d)
#                          LIMIT=90m   the longest one round may run (as `timeout` reads it)
#                          MODE=auto   Claude Code permission mode for the round
#                          QUICK=120   an error sooner than this many seconds is "could not start"
#                          RETRY=300   seconds to wait before a round that could not start is tried again
#                          MAIL_DIR=~/dev/varc-mailbox              the mailbox copy (not MAIL: a login shell sets that to the mail spool)
#                          STATE_DIR=~/.varc-supervisor-loop        when the last round ended, what it saw, the notes that
#                                                                 waited then, its last output
#                          LOCK_FILE=~/.varc-supervisor-loop.lock
#
# The whole script sits in main(), so a `git checkout` in this copy cannot change it while it runs.
# A change to this file takes effect only when the loop is stopped and started again.
set -uo pipefail

main() {
  local REPO MAIL URL MURL STATE NOPUSH
  REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
  MAIL="${MAIL_DIR:-$HOME/dev/varc-mailbox}"
  STATE="${STATE_DIR:-$HOME/.varc-supervisor-loop}"
  NOPUSH="no-push://the-supervisor-never-pushes-from-this-copy"
  : "${EVERY:=300}" "${MIN:=2}" "${QUIET:=3h}" "${LIMIT:=90m}" "${MODE:=auto}" "${QUICK:=120}" "${RETRY:=300}"
  local fails=0 said="" looks=0                         # runs in a row that could not start; the last status said; looks so far

  exec 9>"${LOCK_FILE:-$HOME/.varc-supervisor-loop.lock}"
  flock -n 9 || { echo "another loop of the VARC bank's supervisor is already running"; exit 1; }
  command -v claude >/dev/null || { echo "claude is not installed for this user"; exit 1; }
  URL="$(git -C "$REPO" remote get-url origin)" || { echo "this copy has no origin"; exit 1; }
  git -C "$REPO" remote set-url --push origin "$NOPUSH"    # guard:no-push
  echo "This copy ($REPO) cannot push: its push address is $NOPUSH."
  if [[ ! -d "$MAIL/.git" ]]; then
    git clone -q --branch mailbox --single-branch "$URL" "$MAIL" || { echo "cannot clone the mailbox branch"; exit 1; }
  fi
  MURL="$(git -C "$MAIL" remote get-url origin)" || { echo "the mailbox copy has no origin"; exit 1; }
  git -C "$MAIL" remote set-url --push origin "$NOPUSH"    # guard:mail-push
  echo "The mailbox copy ($MAIL) cannot push by hand: its push address is $NOPUSH; the loop pushes to $MURL by name."
  git -C "$MAIL" config user.name "VARC bank supervisor"
  git -C "$MAIL" config user.email "devbox@users.noreply.github.com"
  mkdir -p "$STATE" "$MAIL/supervisor"

  now() { date -u +%FT%TZ; }
  secs() { local n="${1%[smhd]}"; case "$1" in *m) echo $((n * 60));; *h) echo $((n * 3600));; *d) echo $((n * 86400));; *) echo "$n";; esac; }

  # Commit what is staged, with the status, and push it. If someone pushed meanwhile, take that in and try again.
  post() {
    [[ -e "$MAIL/supervisor/status.md" ]] && git -C "$MAIL" add -- supervisor/status.md
    git -C "$MAIL" diff --cached --quiet && return 0
    git -C "$MAIL" commit -q -m "$1"
    local i
    for i in 1 2 3; do
      git -C "$MAIL" push -q "$MURL" mailbox 2>/dev/null && return 0
      git -C "$MAIL" pull -q --rebase origin mailbox 2>/dev/null || git -C "$MAIL" rebase --abort 2>/dev/null
    done
    echo "[$(now)] could not push the mailbox ($1); it goes out with the next push"
  }

  # The loop's own status line, supervisor/status.md. Written only when what it says changes.
  status() {
    [[ "$1" == "$said" ]] && return 0
    said="$1"
    printf '%s  %s\n' "$(now)" "$1" > "$MAIL/supervisor/status.md"
    post "supervisor status: $1"
  }

  allowed() { case "$1" in mail/to-agent/*|mail/STOP|supervisor/for-owner.md|supervisor/STATE.md|supervisor/log.md) return 0;; esac; return 1; }

  # A note the agent has reported on, or is on now (mail/status.md names it), as it was when the round began.
  reported() {
    local b; b="$(basename "$2")"
    [[ "$2" == mail/to-agent/* ]] || return 1
    git -C "$MAIL" cat-file -e "$1:mail/to-supervisor/$b" 2>/dev/null && return 0
    git -C "$MAIL" show "$1:mail/status.md" 2>/dev/null | grep -qF -- "$b"
  }

  # Keep in the index what may go out; put back everything else as it was at $1. Prints the paths put back.
  settle() {
    local base="$1" p keep
    git -C "$MAIL" reset -q --soft "$base"                # the session was told not to commit; if it did, its commits are undone here
    git -C "$MAIL" add -A .
    while IFS= read -r -d '' p; do
      keep=1
      allowed "$p" || keep=0                              # guard:put-back
      reported "$base" "$p" && keep=0                     # guard:reported
      (( keep )) && continue
      if git -C "$MAIL" cat-file -e "$base:$p" 2>/dev/null; then git -C "$MAIL" checkout -q "$base" -- "$p"
      else git -C "$MAIL" rm -q --cached -- "$p"; rm -f -- "${MAIL:?}/$p"; fi
      echo "$p"
    done < <(git -C "$MAIL" diff --cached --no-renames --name-only -z "$base")
  }

  # What the trigger compares: each report and the owner's file, with the id of its content.
  seen() { git -C "$MAIL" ls-tree -r HEAD -- mail/to-supervisor supervisor/from-owner.md; }

  # The notes in mail/to-agent/ that have no report, one name a line.
  waiting() {
    local f
    for f in "$MAIL"/mail/to-agent/[0-9]*.md; do
      [[ -e "$f" && ! -e "$MAIL/mail/to-supervisor/$(basename "$f")" ]] && basename "$f"
    done
  }

  # Why a round should start now; empty when none should.
  reason() {
    local changed ended open w
    changed="$(comm -13 <(sort "$STATE/seen" 2>/dev/null) <(seen | sort) | awk -F'\t' '{print $2}' | tr '\n' ' ')"
    [[ -n "$changed" ]] && { echo "new or changed: ${changed% }"; return; }
    [[ -f "$STATE/seen" ]] && [[ "$(seen)" != "$(cat "$STATE/seen")" ]] && { echo "removed since the last round: a report or supervisor/from-owner.md"; return; }
    w="$(waiting)"; open="$(grep -c . <<< "$w")"
    # Fewer than MIN wait: a round only if they are not the ones that waited when the last round ended.
    (( open < MIN )) && [[ ! -f "$STATE/waiting" || "$w" != "$(cat "$STATE/waiting")" ]] \
      && { echo "$open notes without a report (fewer than $MIN)"; return; }
    ended="$(cat "$STATE/ended" 2>/dev/null || echo 0)"
    (( $(date +%s) - ended >= $(secs "$QUIET") )) && { echo "no round ended for $QUIET"; return; }
  }

  # REPO at the latest main, with the agent's work branches fetched, so the session can read them.
  bring_repo() {
    git -C "$REPO" fetch -q --prune origin main '+refs/heads/work/*:refs/remotes/origin/work/*' \
      && git -C "$REPO" checkout -q main && git -C "$REPO" merge -q --ff-only origin/main
  }

  round() {
    local why="$1" base snap code t0 took back msg
    snap="$(seen)"
    (( fails == 0 )) && status "round started ($why)"   # after one that could not start, the status keeps saying why until a round ends
    base="$(git -C "$MAIL" rev-parse HEAD)"; t0="$(date +%s)"
    echo "[$(now)] round started ($why)"
    (cd "$REPO" && timeout "$LIMIT" claude -p "You are the supervisor of the VARC bank. Read $MAIL/supervisor/HANDBOOK.md and do one round as it says. Write files only: the loop does the git." \
      --permission-mode "$MODE" --disallowedTools "WebFetch,WebSearch" --add-dir "$MAIL" < /dev/null > "$STATE/round.out" 2> "$STATE/round.err")
    code=$?
    took=$(( $(date +%s) - t0 ))
    back="$(settle "$base" | tr '\n' ' ')"; back="${back% }"
    if [[ $code != 0 && $code != 124 && $took -lt $QUICK ]]; then
      fails=$((fails + 1))
      msg="$(head -c 200 "$STATE/round.out" | tr '\n' ' ')"; [[ -n "$msg" ]] || msg="$(tail -n 1 "$STATE/round.err" | head -c 200)"
      if (( fails == 1 || fails % 12 == 0 )); then status "could not start a round (exit $code, try $fails): $msg"; else post "supervisor: could not start (try $fails)"; fi
      echo "[$(now)] could not start a round (exit $code after ${took}s, try $fails); trying again in ${RETRY}s"
      return 1
    fi
    fails=0
    date +%s > "$STATE/ended"; printf '%s\n' "$snap" > "$STATE/seen"
    msg="round ended (exit $code$([[ $code == 124 ]] && echo ", stopped at the $LIMIT limit"))"
    [[ -n "$back" ]] && msg="$msg; put back: $back"
    status "$msg"
    waiting > "$STATE/waiting"                            # after the put-back: what waits as the round ended
    echo "[$(now)] $msg"
  }

  # Anything an earlier round left uncommitted in MAIL is settled first, by the same rule.
  local left; left="$(settle "$(git -C "$MAIL" rev-parse HEAD)" | tr '\n' ' ')"
  [[ -n "$left" ]] && echo "[$(now)] put back what an earlier round left: $left"
  post "supervisor: what an earlier round left"
  status "loop started"
  echo "Supervisor loop running. Repo: $REPO. Mailbox: $MAIL. Looks every ${EVERY}s. Stop it with Ctrl+C."
  local why
  while true; do
    looks=$((looks + 1))
    if ! git -C "$MAIL" pull -q --rebase origin mailbox 2>/dev/null; then
      echo "[$(now)] could not pull the mailbox; trying at the next look"
    elif [[ -e "$MAIL/supervisor/STOP" ]]; then
      status "waiting: supervisor/STOP is there"
    else
      why="$(reason)"
      if [[ -z "$why" ]]; then
        status "waiting"
      elif ! bring_repo 2>/dev/null; then
        status "could not start a round: this copy cannot be brought to main (fast-forward only)"
      elif ! round "$why"; then
        [[ -n "${LOOKS:-}" ]] && (( looks >= LOOKS )) && break
        sleep "$RETRY"; continue
      fi
    fi
    [[ -n "${LOOKS:-}" ]] && (( looks >= LOOKS )) && break     # for testing: this many looks, then stop
    sleep "$EVERY"
  done
}

main "$@"
