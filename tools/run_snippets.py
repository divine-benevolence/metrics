#!/usr/bin/env python3
"""Run every ```python block that is followed by a ```text block, and write or check its output.

python3 tools/run_snippets.py            fills in the outputs
python3 tools/run_snippets.py --check    fails if a printed output is stale
"""
import pathlib, re, subprocess, sys
check, bad, n = "--check" in sys.argv, 0, 0
for f in sorted(pathlib.Path(__file__).resolve().parent.parent.glob("*.md")):
    t = f.read_text()
    def go(m):
        global bad, n
        r = subprocess.run([sys.executable, "-W", "ignore", "-c", m[1]], capture_output=True, text=True); n += 1
        if r.returncode: bad += 1; print(f.name, r.stderr[-600:]); return m[0]
        out = "\n".join(l.rstrip() for l in r.stdout.rstrip().splitlines()) + "\n"
        if check and out != m[2]: bad += 1; print(f"{f.name}: stale output\n{out}")
        return f"```python\n{m[1]}```\n```text\n{out}```"
    new = re.sub(r"```python\n(.*?)```\n```text\n(.*?)```", go, t, flags=re.S)
    if not check and new != t: f.write_text(new)
print(f"{n} snippets, {bad} problems"); sys.exit(bool(bad))
