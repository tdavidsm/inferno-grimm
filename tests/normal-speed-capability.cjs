// Reproducible local-browser capability probe for the cadence gate.
const fs=require('node:fs');
const candidates=[
  process.env.CHROMIUM_PATH,
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chrome',
  '/opt/codex/browsers/chromium/chrome-linux64/chrome',
  '/home/agent/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome'
].filter(Boolean);
const result=candidates.map(path=>{
  const exists=fs.existsSync(path);
  const executable=exists&&!!(fs.statSync(path).mode&0o111);
  const launchTarget=path==='/usr/bin/chromium'?'/usr/lib/chromium/chromium':path;
  return {path,launchTarget,exists,executable,targetExists:fs.existsSync(launchTarget),targetExecutable:fs.existsSync(launchTarget)&&!!(fs.statSync(launchTarget).mode&0o111)};
});
const runnable=result.find(x=>x.targetExists&&x.targetExecutable);
console.log(JSON.stringify({runnable:runnable?.path||null,candidates:result},null,2));
if(!runnable) process.exitCode=2;
