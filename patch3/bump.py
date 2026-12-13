import io, os
def bump(path, pairs):
    p = os.path.join(os.getcwd(), path)
    s = io.open(p, encoding='utf-8').read()
    for a, b in pairs:
        s = s.replace(a, b)
    io.open(p, 'w', encoding='utf-8').write(s)
    print('bumped', path)
bump('index.html', [('v=r559', 'v=r560')])
bump('sw.js', [('rw-shell-v559', 'rw-shell-v560'), ('v=r452', 'v=r453')])
bump('test/index.html', [('v=r557', 'v=r558')])
bump('test/sw.js', [('att-shell-v557', 'att-shell-v558'), ('v=r453', 'v=r454')])
