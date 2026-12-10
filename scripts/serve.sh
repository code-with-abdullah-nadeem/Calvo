#!/usr/bin/env bash
# Restart the local production server on port 3458 (stops only that port's process).
pid=$(netstat -ano | grep -E "[:.]3458 .*LISTENING" | awk '{print $NF}' | head -1)
[ -n "$pid" ] && taskkill //F //PID "$pid" >/dev/null 2>&1
(npx next start -p 3458 >/dev/null 2>&1 &)
for i in $(seq 1 30); do curl -s -o /dev/null http://localhost:3458/ && break; sleep 1; done
