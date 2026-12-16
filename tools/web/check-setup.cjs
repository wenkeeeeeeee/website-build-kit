#!/usr/bin/env node
// Checks that this computer has everything the build kit needs, and says how to fix what is missing.
// Run: node tools/web/check-setup.cjs   (from the kit folder; changes nothing)
// Arguments are passed through a shell on Windows, so keep them free of spaces.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const win = process.platform === 'win32';
const mac = process.platform === 'darwin';
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: 'utf8', shell: win, timeout: 30000 });
  return { ok: r.status === 0, out: `${r.stdout || ''}${r.stderr || ''}`.trim(), stdout: (r.stdout || '').trim() };
};
const first = (s) => (s.split(/\r?\n/)[0] || '').slice(0, 70);
// On Windows "python3" is often the Microsoft Store shortcut, so try "python" first there.
const python = (win ? ['python', 'py', 'python3'] : ['python3', 'python'])
  .find((p) => /Python 3/.test(run(p, ['--version']).out));
const install = (w, m, l) => (win ? w : mac ? m : l);

const checks = [
  ['Node 18 or newer', () => {
    const major = Number(process.versions.node.split('.')[0]);
    return { ok: major >= 18, info: `v${process.versions.node}` };
  }, 'Install the LTS version from https://nodejs.org'],
  ['Python 3', () => (python ? { ok: true, info: first(run(python, ['--version']).out) } : { ok: false }),
    install('winget install Python.Python.3.12', 'brew install python', 'sudo apt install python3 python3-pip')],
  ['Pillow and numpy (photo cut-outs)', () => {
    if (!python) return { ok: false, info: 'needs Python first' };
    return { ok: run(python, ['-c', "__import__('PIL');__import__('numpy')"]).ok };
  }, `${python || 'python'} -m pip install pillow numpy`],
  ['ffmpeg (video clips)', () => {
    const r = run('ffmpeg', ['-version']);
    return { ok: r.ok && run('ffprobe', ['-version']).ok, info: r.ok ? first(r.out) : '' };
  }, install('winget install Gyan.FFmpeg', 'brew install ffmpeg', 'sudo apt install ffmpeg')],
  ['yt-dlp (client reels)', () => {
    const r = run('yt-dlp', ['--version']);
    return { ok: r.ok, info: r.ok ? first(r.out) : '' };
  }, install('winget install yt-dlp.yt-dlp', 'brew install yt-dlp', 'python3 -m pip install yt-dlp')],
  ['Google Chrome', () => {
    const spots = win
      ? [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA]
        .filter(Boolean).map((d) => path.join(d, 'Google', 'Chrome', 'Application', 'chrome.exe'))
      : mac ? ['/Applications/Google Chrome.app']
        : ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'];
    return { ok: spots.some((p) => fs.existsSync(p)) };
  }, `${install('winget install Google.Chrome', 'brew install --cask google-chrome', 'see https://www.google.com/chrome')}`
    + ' (needed when the material has video: Playwright\'s Chromium cannot play MP4 and reports false video errors)'],
  ['Git', () => {
    const r = run('git', ['--version']);
    return { ok: r.ok, info: r.ok ? first(r.out) : '' };
  }, install('winget install Git.Git', 'xcode-select --install', 'sudo apt install git')],
  ['GitHub CLI, signed in (publishing)', () => {
    if (!run('gh', ['--version']).ok) return { ok: false, info: 'not installed' };
    const r = run('gh', ['auth', 'status']);
    return { ok: r.ok, info: r.ok ? 'signed in' : 'not signed in' };
  }, `${install('winget install GitHub.cli', 'brew install gh', 'see https://cli.github.com')}, then: gh auth login`],
  ['Vercel CLI, signed in (publishing)', () => {
    if (!run('vercel', ['--version']).ok) return { ok: false, info: 'not installed' };
    const r = run('vercel', ['whoami']);
    return { ok: r.ok, info: r.ok ? `signed in as ${first(r.stdout.split(/\r?\n/).pop() || '?')}` : 'not signed in' };
  }, 'npm install -g vercel, then: vercel login'],
];

let missing = 0;
console.log('Website Build Kit: setup check\n');
for (const [name, test, fix] of checks) {
  let res;
  try { res = test(); } catch (e) { res = { ok: false, info: e.message }; }
  console.log(`${res.ok ? 'OK     ' : 'MISSING'}  ${name}${res.info ? `  (${res.info})` : ''}`);
  if (!res.ok) { missing += 1; console.log(`         Fix: ${fix}`); }
}
console.log(missing
  ? `\n${missing} thing(s) to fix. Fix them, close and reopen the terminal, then run this check again.`
    + '\nOr open Claude Code in the kit folder and say "set up the kit for me": it installs them for you.'
  : '\nAll set. Open Claude Code in your work folder and start a build.');
console.log('Playwright\'s browser and the tool packages install themselves at the start of each build.');
process.exit(missing ? 1 : 0);
