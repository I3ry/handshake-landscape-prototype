const test=require('node:test');
const assert=require('node:assert/strict');
const {jobs,filteredJobs,resolveSelection,resolveLayout}=require('./model');
test('all six fictional roles are listed by default',()=>assert.equal(filteredJobs().length,6));
test('keyword matches every query word across title and skills',()=>assert.deepEqual(filteredJobs({query:'software python'}).map(j=>j.id),['j1']));
test('remote and internship filters respect mock data',()=>{assert.deepEqual(filteredJobs({filter:'remote'}).map(j=>j.id),['j3','j6']);assert.equal(filteredJobs({filter:'internship'}).length,4);});
test('saved tab limits results to saved roles',()=>assert.deepEqual(filteredJobs({tab:'saved',saved:['j4','j2']}).map(j=>j.id),['j2','j4']));
test('empty query combination returns no results',()=>assert.equal(filteredJobs({query:'nonexistent keyword'}).length,0));
test('selection survives if its role remains visible',()=>assert.equal(resolveSelection(jobs,'j4'),'j4'));
test('selection falls back to first result or null',()=>{assert.equal(resolveSelection(filteredJobs({filter:'remote'}),'j1'),'j3');assert.equal(resolveSelection([],'j1'),null);});
test('orientation follows viewport in auto mode and explicit preview otherwise',()=>{assert.equal(resolveLayout('auto',390,844),'portrait');assert.equal(resolveLayout('auto',844,390),'landscape');assert.equal(resolveLayout('portrait',1440,900),'portrait');assert.equal(resolveLayout('landscape',390,844),'landscape');});
test('role, location, workplace and school collection filters combine',()=>{
  assert.deepEqual(filteredJobs({role:'Engineering',location:'Chicago, IL',workplace:'Hybrid',collection:true}).map(j=>j.id),['j1']);
  assert.equal(filteredJobs({collection:true}).length,3);
  assert.deepEqual(filteredJobs({location:'Remote',workplace:'On-site'}),[]);
});
test('newest sort orders by fictional posting recency',()=>assert.deepEqual(filteredJobs({sort:'newest'}).map(j=>j.id),['j4','j6','j3','j1','j5','j2']));
