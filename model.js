(function (root) {
  'use strict';
  const jobs = [
    { id:'j1', name:'Software Engineering Intern', company:'Northwind Labs', initials:'NL', color:'#dce8fe', text:'#345e9f', location:'Chicago, IL', mode:'Hybrid', type:'Internship', pay:'$28–34/hr', duration:'June–August 2027', deadline:'January 30, 2027', skills:['JavaScript','Python','REST APIs'], about:'Help a small engineering team build dependable internal tools. You will partner with a mentor, ship a focused feature, and learn how to turn student-centered ideas into accessible software.', tasks:['Implement and test a small full-stack feature.','Collaborate with design and engineering partners.','Document your approach and present your results.'] },
    { id:'j2', name:'Data Analytics Intern', company:'Juniper Metrics', initials:'JM', color:'#e8e1fa', text:'#7257a0', location:'Charlotte, NC', mode:'On-site', type:'Internship', pay:'$24–30/hr', duration:'May–August 2027', deadline:'February 12, 2027', skills:['SQL','Excel','Python'], about:'Turn fictional customer and product datasets into clearer dashboards. Learn how to validate metrics and communicate insights to a cross-functional team.', tasks:['Clean and validate sample datasets.','Build a recurring dashboard with documented metrics.','Present insights and recommendations to your mentor.'] },
    { id:'j3', name:'Product Design Intern', company:'Fieldstone Studio', initials:'FS', color:'#fae9dd', text:'#9b6040', location:'Remote', mode:'Remote', type:'Internship', pay:'$22–27/hr', duration:'June–August 2027', deadline:'February 18, 2027', skills:['Figma','Prototyping','Research'], about:'Support a design team studying how students discover opportunities. Build and validate lightweight prototypes and share what you learn from usability sessions.', tasks:['Create interactive prototypes.','Plan and summarize usability tests.','Work with engineering to refine responsive behavior.'] },
    { id:'j4', name:'Junior Backend Engineer', company:'Harborlight Systems', initials:'HS', color:'#d9ede8', text:'#387968', location:'Raleigh, NC', mode:'Hybrid', type:'Full-time', pay:'$72–85k/yr', duration:'Full-time', deadline:'March 5, 2027', skills:['Python','Databases','APIs'], about:'Join an engineering team supporting services that help small organizations operate securely. Develop APIs, improve data quality, and create reliable tests.', tasks:['Build and maintain REST endpoints.','Add automated tests for data integrity.','Review and document service changes.'] },
    { id:'j5', name:'Business Intelligence Intern', company:'Orchard Insights', initials:'OI', color:'#f6edcc', text:'#8b731e', location:'Atlanta, GA', mode:'Hybrid', type:'Internship', pay:'$25–31/hr', duration:'June–August 2027', deadline:'February 28, 2027', skills:['SQL','Tableau','Excel'], about:'Help a fictional operations team understand performance through clean, useful reporting. Collaborate on a dashboard and validate your findings against the source data.', tasks:['Design a consistent reporting dataset.','Create and test dashboard calculations.','Share findings in a weekly team review.'] },
    { id:'j6', name:'Associate QA Engineer', company:'Pinecrest Digital', initials:'PD', color:'#e3e8f4', text:'#4c5f92', location:'Remote', mode:'Remote', type:'Full-time', pay:'$62–74k/yr', duration:'Full-time', deadline:'March 12, 2027', skills:['Testing','JavaScript','Accessibility'], about:'Help improve software quality across responsive web experiences. Learn to write useful regression tests and report reproducible issues.', tasks:['Test common user flows across screen sizes.','Write reproducible bug reports.','Build automated smoke tests for core features.'] }
  ];
  const roleInfo=[['Engineering','3 days ago',true,3],['Data & analytics','1 week ago',true,7],['Design','2 days ago',false,2],['Engineering','Today',true,0],['Data & analytics','4 days ago',false,4],['Quality assurance','Yesterday',false,1]];
  jobs.forEach((j,i)=>{[j.role,j.posted,j.collection,j.postedDays]=roleInfo[i];});
  function filteredJobs({query='', filter='all', tab='jobs', saved=[],role='',location='',workplace='',collection=false,sort='relevance'} = {}) {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const results=jobs.filter(job => {
      if(tab==='saved' && !saved.includes(job.id)) return false;
      if(filter==='remote' && job.mode!=='Remote') return false;
      if(filter!=='all' && filter!=='remote' && job.type.toLowerCase()!==filter) return false;
      if(role&&job.role!==role||location&&job.location!==location||workplace&&job.mode!==workplace||collection&&!job.collection)return false;
      const haystack = [job.name,job.company,job.location,job.mode,job.type,...job.skills].join(' ').toLowerCase();
      return terms.every(term=>haystack.includes(term));
    });
    return sort==='newest'?results.sort((a,b)=>a.postedDays-b.postedDays):results;
  }
  function resolveSelection(results,selectedId){ return results.some(j=>j.id===selectedId)?selectedId:(results[0]?.id||null); }
  function resolveLayout(preview,width,height){ return preview==='portrait'||preview==='landscape'?preview:width>height?'landscape':'portrait'; }
  const model={jobs,filteredJobs,resolveSelection,resolveLayout};
  if(typeof module==='object' && module.exports) module.exports=model;
  else root.CareerModel=model;
})(typeof globalThis!=='undefined'?globalThis:this);
