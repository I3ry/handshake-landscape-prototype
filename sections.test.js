const test=require('node:test');
const assert=require('node:assert/strict');
const {pages,navigationIds}=require('./sections');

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
    if(card.destination){assert.ok(navigationIds.includes(card.destination),id);assert.ok(card.action,id);}
    else if(card.action)assert.ok(card.done,id);
  }
});
