const test=require('node:test');
const assert=require('node:assert/strict');
const {events,contacts,missions,documents,posts,alerts,filterEvents,initialActivity}=require('./activity');
const {sectionIds}=require('./sections');
test('event results combine query, category, medium, dates, school and host',()=>{
  assert.equal(filterEvents().length,5);
  assert.deepEqual(filterEvents({medium:'Virtual',collection:true,host:'Juniper Metrics',date:'30',query:'analytics'}).map(e=>e.id),['e4']);
  assert.deepEqual(filterEvents({date:'10'}).map(e=>e.id),['e1','e3']);
  assert.deepEqual(filterEvents({category:'School career fair',medium:'Virtual'}),[]);
});
test('activity records have unique IDs and display metadata',()=>{
  for(const [data,fields] of [[events,['title','host','date','time','type','medium']],[contacts,['name','organization','role']],[missions,['title','group','category','duration','level']],[documents,['name','type','date']],[posts,['author','organization','body']],[alerts,['title','destination','body']]]){
    assert.equal(new Set(data.map(r=>r.id)).size,data.length);
    for(const r of data)for(const field of fields)assert.ok(r[field],r.id+':'+field);
  }
  for(const n of alerts)assert.ok(sectionIds.includes(n.destination));
});
test('separate demo sessions own independent messages and documents',()=>{
  const a=initialActivity(),b=initialActivity();a.threads.c1.push({from:'me',text:'Demo message'});a.documents[0].visible=false;a.savedEvents.push('e1');
  assert.equal(b.threads.c1.length,contacts[0].messages.length);assert.equal(b.documents[0].visible,true);assert.equal(b.savedEvents.length,0);
});
test('mobile navigation includes the five observed tabs, and contextual account destinations',()=>{
  const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
  const nav=html.match(/<nav id="mobile-nav"[\s\S]*?<\/nav>/)[0];
  assert.deepEqual([...nav.matchAll(/data-section="([^"]+)"/g)].map(m=>m[1]),['jobs','events','ai-skills-studio','ai-work','inbox']);
  for(const id of ['notifications','saved','resume-optimizer']){assert.ok(sectionIds.includes(id));assert.ok(html.includes('data-account="'+id+'"'));}
});
