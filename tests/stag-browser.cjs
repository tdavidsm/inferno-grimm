// Cloud-browser cadence and legal replay verification.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');

const base=process.env.STAG_BASE_URL||'http://127.0.0.1:8765/tests/stag.html?stagSeed=3471';
const outDir=process.env.STAG_EVIDENCE_DIR||'evidence/stag';
fs.mkdirSync(outDir,{recursive:true});

async function runReplay(browser,name,expected){
  const page=await browser.newPage({viewport:{width:1365,height:900}});
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.goto(base,{waitUntil:'load'});
  await page.waitForFunction(()=>document.getElementById('loading')?.classList.contains('hidden'));
  const started=Date.now();
  await page.getByRole('button',{name,exact:true}).click();
  await page.waitForFunction(()=>['won','dead'].includes(JSON.parse(document.getElementById('game').dataset.state||'{}').mode),null,{timeout:60000});
  const elapsed=(Date.now()-started)/1000;
  const state=await page.locator('#game').evaluate(el=>JSON.parse(el.dataset.state));
  const status=await page.locator('output').textContent();
  assert.equal(state.mode,'won');
  assert.equal(state.tick,expected.tick);
  assert.equal(state.hp,expected.hp);
  assert.equal(state.damage,expected.damage);
  assert.equal(state.bossHp,0);
  const simulatedSeconds=state.tick/120;
  const cadence=simulatedSeconds/elapsed;
  assert(cadence>=0.90&&cadence<=1.10,`${name} cadence ${cadence.toFixed(3)} is not normal speed`);
  assert.deepEqual(errors,[]);
  const shot=`${outDir}/stag-${name}-normal-speed-victory.jpg`;
  await page.screenshot({path:shot,type:'jpeg',quality:90});
  return {page,state,status,elapsed,simulatedSeconds,cadence,shot,errors};
}

(async()=>{
  const browser=await chromium.launch({
    headless:true,
    ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),
  });
  try{
    const hitless=await runReplay(browser,'hitless',{tick:2215,hp:5,damage:0});
    await hitless.page.getByRole('button',{name:/BATTLE AGAIN/}).click();
    await hitless.page.waitForFunction(()=>{
      const s=JSON.parse(document.getElementById('game').dataset.state||'{}');
      return s.mode==='playing'&&s.tick<30&&s.hp===5&&s.bossHp===1200;
    });
    const retry=await hitless.page.locator('#game').evaluate(el=>JSON.parse(el.dataset.state));
    await hitless.page.locator('#game').press('Escape');
    await hitless.page.close();

    const hitlessSeed1=await runReplay(browser,'hitlessSeed1',{tick:2215,hp:5,damage:0});
    await hitlessSeed1.page.close();

    const imperfect=await runReplay(browser,'imperfect',{tick:2263,hp:3,damage:2});
    await imperfect.page.getByRole('button',{name:'Return to title',exact:true}).click();
    await imperfect.page.waitForFunction(()=>!document.getElementById('title').classList.contains('hidden'));
    await imperfect.page.locator('#boss-select').selectOption('legacy');
    const legacy=await imperfect.page.evaluate(()=>({
      selected:document.getElementById('boss-select').value,
      enabled:!document.getElementById('start').disabled,
      summary:document.getElementById('boss-summary').textContent
    }));
    assert.deepEqual(legacy,{selected:'legacy',enabled:true,summary:'The original fight, preserved unchanged.'});
    await imperfect.page.close();

    const compact=r=>({tick:r.state.tick,hp:r.state.hp,damage:r.state.damage,bossHp:r.state.bossHp,
      wallSeconds:+r.elapsed.toFixed(3),simulatedSeconds:+r.simulatedSeconds.toFixed(3),
      cadence:+r.cadence.toFixed(4),status:r.status,shot:r.shot,errors:r.errors});
    console.log(JSON.stringify({browser:'Chromium',speed:'normal wall-clock cadence',hitless:compact(hitless),
      hitlessSeed1:compact(hitlessSeed1),
      imperfect:compact(imperfect),retry:{mode:retry.mode,tick:retry.tick,hp:retry.hp,bossHp:retry.bossHp},
      legacy},null,2));
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
