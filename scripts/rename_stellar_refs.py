import re

# One-off rename: "Stellar Collapse" reset references -> "Dark Matter"
# (visible labels were already renamed earlier; this finishes ids,
#  reset type strings and local variable names)

path = 'index.html'
with open(path, encoding='utf-8') as f:
    src = f.read()

repls = [
    ("stellarCollapse", "darkMatterReset"),
    ("stellarSFX", "darkMatterSFX"),
    ("performReset('stellar')", "performReset('darkMatter')"),
    ("type === 'stellar'", "type === 'darkMatter'"),
    ("stellarBtn", "darkMatterBtn"),
    ("stellarText", "darkMatterText"),
    ("canStellar", "canDarkMatter"),
]

for old, new in repls:
    n = src.count(old)
    print(f"{old} -> {new}: {n} occurrence(s)")
    src = src.replace(old, new)

with open(path, 'w', encoding='utf-8') as f:
    f.write(src)

left = sorted(set(re.findall(r'(?i)\w*stellar\w*', src)))
print('remaining stellar tokens:', left)
