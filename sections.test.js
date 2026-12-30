const test=require('node:test');
const assert=require('node:assert/strict');
const {pages,navigationIds,accountIds,sectionIds}=require('./sections');

test('every requested application tab is present exactly once',()=>{
  assert.deepEqual(navigationIds,['home','jobs','career-center','inbox','events','people','employers','feed','ai-skills-studio','showcase','ai-work','projects','payments','referrals']);
  assert.equal(new Set(navigationIds).size,navigationIds.length);
});
test('all non-job tabs have their own mock-content page',()=>{
  for(const id of navigationIds.filter(id=>id!=='jobs')){
    assert.ok(pages[id]?.title,id);
    assert.ok(pages[id].cards.length>0,id);
    for(const card of pages[id].cards){assert.ok(card.title&&card.meta&&card.description,id);}
  }
});
test('context-screen actions are either valid navigation links or local demo actions',()=>{
  for(const [id,page] of Object.entries(pages))for(const card of page.cards){
    if(card.destination){assert.ok(sectionIds.includes(card.destination),id);assert.ok(card.action,id);}
    else if(card.action)assert.ok(card.done,id);
  }
});
test('every requested account menu item has its own distinct destination',()=>{
  assert.deepEqual(accountIds,['profile','my-jobs','meetings','documents','career-interests','notification-preferences','school-connections','settings','support','help-center','terms-of-service','log-out']);
  assert.equal(new Set(sectionIds).size,sectionIds.length);
  for(const id of accountIds){assert.ok(pages[id]?.title,id);assert.ok(pages[id].intro,id);assert.ok(id==='my-jobs'||pages[id].cards.length>0,id);}
});
test('all application and account destinations have matching HTML controls',()=>{
  const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
  for(const id of navigationIds)assert.ok(html.includes(`data-section="${id}"`),id);
  for(const id of accountIds)assert.ok(html.includes(`data-account="${id}"`),id);
});
test('primary navigation icons use matching inline vector symbols',()=>{
  const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
  for(const id of navigationIds.slice(0,11)){
    const button=html.match(new RegExp('<button[^>]+data-section="'+id+'"[^>]*>(.*?)</button>'))?.[1];
    const symbol=button?.match(/href="#(icon-[a-z-]+)"/)?.[1];
    assert.ok(symbol&&html.includes(`id="${symbol}"`),id);
  }
});
