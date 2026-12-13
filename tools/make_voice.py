#!/usr/bin/env python3
"""Record Chef Grandpa Andy's lines into voice.json files (line text -> base64 m4a clip).

    python3 tools/make_voice.py            # every folder
    python3 tools/make_voice.py pizza      # just one recipe (plus shared)

It finds every line Grandpa says in shared/*.js and recipes/<name>/recipe.js.
shared/voice.json gets the lines from the shared code; each recipe's voice.json gets its other lines.
Clips already recorded (in any voice.json) are reused; only new lines are recorded, with the
macOS voice "Evan (Enhanced)" (System Settings > Accessibility > Spoken Content > Manage Voices).
Run it from the project folder after changing anything Grandpa says.
"""
import base64, glob, json, os, re, subprocess, sys, tempfile

VOICE = 'Evan (Enhanced)'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEYS = 'say|hint|finishSay|reply|finale|repeatSay|keep|againSay|flipSay|flipHint|ding|wait|doneSay|pickSay|maxSay'


def lines_in(src):
    found = set()
    for m in re.finditer(r"\b(%s): (\"|')(.*?)\2" % KEYS, src):
        found.add(m.group(3))
    for name in ('again', 'PRAISE', 'COUNT', 'bites'):
        for arr in re.findall(name + r"\s*[:=]\s*\[(.*?)\]", src):
            for m in re.finditer(r"(\"|')(.*?)\1", arr):
                found.add(m.group(2))
    for m in re.finditer(r"(?:say|nextStep)\((\"|')(.*?)\1", src):
        found.add(m.group(2))
    for arr in re.findall(r"pick\(\[(.*?)\]\)", src):
        for m in re.finditer(r"(\"|')(.*?)\1", arr):
            found.add(m.group(2))
    for arr in re.findall(r"\[('Candy Gram!'.*?)\]", src):
        for m in re.finditer(r"(\"|')(.*?)\1", arr):
            found.add(m.group(2))
    found.discard('CATCHPHRASE')
    # skip colour codes like '#3a302c' that sit in pick([...]) lists of drawing code
    return {l for l in found if l.strip() and not re.fullmatch(r'#[0-9a-fA-F]{3,8}', l)}


def read(path):
    return open(path, encoding='utf-8').read()


def main():
    only = sys.argv[1:]
    shared_src = ''.join(read(p) for p in sorted(glob.glob(os.path.join(ROOT, 'shared', '*.js'))))
    shared = lines_in(shared_src) | {"Tap the green check when you're all done!"}
    per_recipe = {}
    for path in sorted(glob.glob(os.path.join(ROOT, 'recipes', '*', 'recipe.js'))):
        per_recipe['recipes/' + os.path.basename(os.path.dirname(path))] = lines_in(read(path))
    # a line two or more recipes say lives in shared/voice.json, so it is only stored once
    seen = {}
    for lines in per_recipe.values():
        for l in lines:
            seen[l] = seen.get(l, 0) + 1
    shared |= {l for l, n in seen.items() if n > 1}
    folders = {'shared': shared}
    for folder, lines in per_recipe.items():
        if not only or folder.split('/')[1] in only:
            folders[folder] = lines - shared

    cache = {}
    for vj in glob.glob(os.path.join(ROOT, '**', 'voice.json'), recursive=True):
        try:
            cache.update(json.load(open(vj)))
        except ValueError:
            pass

    recorded = 0
    with tempfile.TemporaryDirectory() as tmp:
        for folder, wanted in folders.items():
            out = {}
            for text in sorted(wanted):
                if text not in cache:
                    aiff, m4a = os.path.join(tmp, 'clip.aiff'), os.path.join(tmp, 'clip.m4a')
                    subprocess.run(['say', '-v', VOICE, '-r', '168', '-o', aiff, text], check=True)
                    subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', aiff, m4a], check=True)
                    cache[text] = base64.b64encode(open(m4a, 'rb').read()).decode()
                    recorded += 1
                    print('  recorded: ' + text)
                out[text] = cache[text]
            path = os.path.join(ROOT, folder, 'voice.json')
            json.dump(out, open(path, 'w'), separators=(',', ':'), sort_keys=True)
            print('%-22s %3d lines  %5d KB' % (folder, len(out), os.path.getsize(path) // 1024))
    print('%d new line(s) recorded' % recorded)


if __name__ == '__main__':
    main()
