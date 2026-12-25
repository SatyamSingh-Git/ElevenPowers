#!/usr/bin/env bash
# The rest of the sealed Gemini sweep, one quota window at a time, run by Task Scheduler so it
# does not depend on an editor session. The quota is about 1,250 counted requests per window,
# and a window resets 5 hours after its first request; the budget stops each window at 1,100.
# Usage: run-windows.sh [FIRST_BUDGET] [ROUNDS]; the first round takes FIRST_BUDGET, when a window
# is already partly used.
PY=/e/ElevenPowers/.venv/Scripts/python.exe
budget=${1:-1100}
next=$(date +%s)
for round in ${2:-3 4 5 6}; do
    while [ "$(date +%s)" -lt "$next" ]; do sleep 60; done
    cd /e/ep-wt || exit 1
    if git status --short | grep -q .; then echo "frozen checkout changed; not launching"; exit 1; fi
    start=$(date +%s)
    log=E:/ep-gemini/sweep-$round.log
    date "+launch %F %T %Z, budget $budget" > "$log.when"
    "$PY" results/heldout/sweep-2026-11-29-gemini/harness/sweep.py E:/ep-gemini/sweep C:/Users/user/.gemini/bin/agy.exe "$budget" 2 > "$log" 2>&1
    echo "round $round driver exit $?: $(tail -1 "$log")"
    grep -q "all slots launched" "$log" && exit 0
    grep -q "request budget reached" "$log" || exit 1
    [ -f E:/ep-gemini/sweep/stopped.txt ] && mv E:/ep-gemini/sweep/stopped.txt "E:/ep-gemini/sweep/stopped-$round.txt"
    budget=1100
    next=$((start + 5 * 3600 + 180))
done
