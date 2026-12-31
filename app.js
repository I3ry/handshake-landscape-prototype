(() => {
  'use strict';
  const {jobs:allJobs,filteredJobs,resolveSelection,resolveLayout} = window.CareerModel;
  const {pages,sectionIds} = window.CareerSections;
  const $ = id => document.getElementById(id);
  const app=$('app'), stage=$('stage'), list=$('job-list'), pane=$('detail-pane'), detail=$('job-detail'), search=$('search');
  const dialog=$('apply-dialog');
  const state={query:'',filter:'all',role:'',location:'',workplace:'',collection:false,sort:'relevance',tab:'jobs',saved:[],applied:[],selectedId:'j1',screen:'list',preview:'auto',layout:'landscape',section:'jobs',navOpen:false,accountOpen:false,aiExpanded:true,pageActions:{},activity:window.CareerActivity.initialActivity()};
  let toastTimer, applicationId=null;
  const compact=window.matchMedia('(max-width:700px) and (orientation:portrait), (max-height:560px) and (orientation:landscape)');
  const create = (tag, className, content) => { const el=document.createElement(tag); if(className) el.className=className; if(content!==undefined) el.textContent=content; return el; };
  function uiIcon(name){const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),use=document.createElementNS(ns,"use");svg.setAttribute("class","ui-icon");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");use.setAttribute("href","#icon-"+name);svg.append(use);return svg;}
  function icon(job){const el=create('span','company-icon',job.initials);el.style.backgroundColor=job.color;el.style.color=job.text;el.setAttribute('aria-hidden','true');return el;}
  function notify(message){clearTimeout(toastTimer);const toast=$('toast');toast.textContent=message;toast.hidden=false;toastTimer=setTimeout(()=>toast.hidden=true,2500);}
  function selectJob(id){state.selectedId=id;state.screen='detail';pane.scrollTop=0;render();if(state.layout==='portrait') pane.focus({preventScroll:true});}
  function save(id){const index=state.saved.indexOf(id),selected=state.selectedId; if(index===-1){state.saved.push(id);notify('Job saved.');}else{state.saved.splice(index,1);notify('Job removed from saved jobs.');} render();if(state.tab==='saved'&&selected!==state.selectedId&&state.layout==='portrait'){state.screen='list';app.dataset.screen='list';}}
  function updateNavigation(){
    const drawer=state.layout==='portrait'||compact.matches;
    app.dataset.navMode=drawer?'drawer':'rail';
    if(!drawer)state.navOpen=false;
    app.dataset.navOpen=String(drawer&&state.navOpen);
    $('menu-toggle').setAttribute('aria-expanded',String(drawer&&state.navOpen));
    $('menu-toggle').setAttribute('aria-label',state.navOpen?'Close application navigation':'Open application navigation');
    $('nav-backdrop').hidden=!(drawer&&state.navOpen);
    document.querySelector('.app-main').inert=drawer&&state.navOpen;
    $('mobile-nav').inert=drawer&&state.navOpen;
    $('ai-work-links').hidden=!state.aiExpanded;
    $('ai-work-toggle').setAttribute('aria-expanded',String(state.aiExpanded));
    document.querySelectorAll('[data-section]').forEach(button=>{
      const active=button.dataset.section===state.section;
      button.classList.toggle('active',active);
      if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-account]').forEach(button=>{
      const active=button.dataset.account===state.section;
      if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
    });
    $('account-menu').hidden=!state.accountOpen;
    $('account-toggle').setAttribute('aria-expanded',String(state.accountOpen));
    $('account-toggle').setAttribute('aria-label',state.accountOpen?'Close student account menu':'Open student account menu');
    $('jobs-view').hidden=state.section!=='jobs';
    $('section-view').hidden=state.section==='jobs';
  }
  function setDrawer(open,restoreFocus=false){
    state.navOpen=open;if(open)state.accountOpen=false;updateNavigation();
    if(open){const current=$('portal-nav').querySelector('[aria-current="page"]');(current||$('portal-nav').querySelector('button'))?.focus({preventScroll:true});}
    else if(restoreFocus)$('menu-toggle').focus({preventScroll:true});
  }
  function setAccount(open,restoreFocus=false){
    state.accountOpen=open;if(open)state.navOpen=false;updateNavigation();
    if(open){const current=$('account-menu').querySelector('[aria-current="page"]');(current||$('account-menu').querySelector('button'))?.focus({preventScroll:true});}
    else if(restoreFocus)$('account-toggle').focus({preventScroll:true});
  }
  function showSection(id){
    if(!sectionIds.includes(id))return;
    const moveFocus=state.navOpen||state.accountOpen||$('section-view').contains(document.activeElement);state.section=id;state.navOpen=false;state.accountOpen=false;
    if(['projects','payments','referrals'].includes(id))state.aiExpanded=true;
    if(id!=='jobs')renderSection();
    layout();
    if(moveFocus){const target=id==='jobs'?(state.layout==='portrait'&&state.screen==='detail'?pane:$('list-title')):$('section-title');if(target){target.tabIndex=-1;target.focus({preventScroll:true});}}
  }
  function openJob(id){
    Object.assign(state,{query:'',filter:'all',role:'',location:'',workplace:'',collection:false,sort:'relevance',tab:'jobs'});search.value='';showSection('jobs');selectJob(id);
  }
  function renderMyJobs(view){
    const grid=create('div','context-grid');
    for(const [label,ids,emptyMessage] of [['Saved jobs',state.saved,'Save a role from Jobs to see it here.'],['Demo applications',state.applied,'Submit a mock application to track it here.']]){
      const group=create('article','context-card my-jobs-group');group.append(create('h3','',`${label} (${ids.length})`));
      if(!ids.length)group.append(create('p','context-description',emptyMessage));
      else for(const id of ids){const job=allJobs.find(item=>item.id===id);if(!job)continue;const row=create('button','account-job',`${job.name} · ${job.company}`);row.type='button';row.addEventListener('click',()=>openJob(id));group.append(row);}
      grid.append(group);
    }
    view.append(grid);
    const browse=create('button','primary account-browse','Browse jobs');browse.type='button';browse.addEventListener('click',()=>showSection('jobs'));view.append(browse);
  }
  function renderSection(preserveScroll=false){
    const view=$('section-view'),page=pages[state.section];if(!page)return;
    const scrollTop=view.scrollTop,focused=document.activeElement,focusId=focused?.id,caret=focused?.tagName==='INPUT'&&focused.type==='search'?focused.value.length:null;
    view.dataset.activity=state.section;
    view.replaceChildren();
    const heading=create('h2','section-title',page.title);heading.id='section-title';heading.tabIndex=-1;
    const head=create('div','section-page-heading');head.append(heading,create('p','section-intro',page.intro));view.append(head);
    if(window.renderCareerActivity(state.section,view,{state,create,uiIcon,notify,showSection,renderSection,allJobs,openJob})){
      view.scrollTop=preserveScroll?scrollTop:0;
      if(preserveScroll&&focusId&&view.querySelector('#'+focusId)){const field=$(focusId);field.focus({preventScroll:true});if(caret!==null&&field.type!=='search')field.setSelectionRange(caret,caret);}
      return;
    }
    if(state.section==='my-jobs'){renderMyJobs(view);view.scrollTop=preserveScroll?scrollTop:0;return;}
    if(state.section==='home'){
      const stats=create('div','home-stats');
      [['Saved jobs',state.saved.length],['Demo applications',state.applied.length]].forEach(([label,count])=>{const stat=create('div','home-stat');stat.append(create('strong','',String(count)),create('span','',label));stats.append(stat);});
      view.append(stats);
    }
    const grid=create('div','context-grid');
    page.cards.forEach((item,index)=>{
      const card=create('article','context-card'),title=create('h3','',item.title);
      card.append(create('p','context-meta',item.meta),title,create('p','context-description',item.description));
      if(item.action){
        const key=`${state.section}:${index}`,done=!!state.pageActions[key];
        const button=create('button',item.destination?'secondary':'primary',done?item.done:item.action);button.type='button';
        if(item.destination)button.addEventListener('click',()=>showSection(item.destination));
        else{button.setAttribute('aria-pressed',String(done));button.title=done?'Undo this local demo action':'Record this local demo action';button.addEventListener('click',()=>{state.pageActions[key]=!done;notify(done?'Demo action undone.':'Demo action recorded.');renderSection(true);view.querySelectorAll('.context-card button')[page.cards.slice(0,index).filter(c=>c.action).length]?.focus({preventScroll:true});});}
        card.append(button);
      }
      grid.append(card);
    });view.append(grid);view.scrollTop=preserveScroll?scrollTop:0;
  }
  function layout(){
    const preview=compact.matches?'auto':state.preview;
    state.layout=resolveLayout(preview,innerWidth,innerHeight);
    stage.dataset.mode=preview;app.dataset.layout=state.layout;app.dataset.screen=state.screen;
    $('layout-status').textContent=state.layout==='landscape'?(state.section==='jobs'?'Landscape · split view':'Landscape · app navigation'):'Portrait · single view';
    $('preview-hint').textContent=preview==='auto'?'Resize or rotate your device to switch layouts.':'Rotate the preview without losing your search or selection.';
    document.querySelectorAll('[data-preview]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.preview===preview)));
    updateNavigation();
  }
  function renderCard(job){
    const card=create('article','job-card'+(job.id===state.selectedId?' selected':''));
    const open=create('button','job-open');open.type='button';open.setAttribute('aria-label',`View ${job.name} at ${job.company}`);open.dataset.jobId=job.id;
    if(job.id===state.selectedId)open.setAttribute('aria-current','true');
    open.append(create('span','company-name',job.company),create('span','job-name',job.name),create('span','card-meta',[job.pay,job.type,job.duration!==job.type?job.duration:null].filter(Boolean).join(' · ')),create('span','card-meta',[job.location,job.mode!==job.location?job.mode:null,job.posted].filter(Boolean).join(' · ')));
    if(job.collection)open.append(create('span','pill','School collection'));
    open.addEventListener('click',()=>selectJob(job.id));
    const saved=state.saved.includes(job.id),btn=create('button','save-button');btn.append(uiIcon('bookmark'));btn.type='button';btn.setAttribute('aria-pressed',String(saved));btn.setAttribute('aria-label',`${saved?'Unsave':'Save'} ${job.name}`);btn.dataset.saveId=job.id;btn.addEventListener('click',()=>save(job.id));
    card.append(icon(job),open,btn);return card;
  }
  function empty(title,body,detailMode=false){const box=create('div','empty'+(detailMode?' detail-empty':''));const symbol=create('span','empty-symbol');symbol.append(uiIcon(detailMode?'file':'search'));box.append(symbol,create('h3','',title),create('p','',body));return box;}
  function section(title,text,items){const wrapper=create('section','detail-section');wrapper.append(create('h3','',title));if(text)wrapper.append(create('p','',text));if(items){const ul=create('ul');items.forEach(item=>ul.append(create('li','',item)));wrapper.append(ul);}return wrapper;}
  function renderDetail(job){
    detail.replaceChildren();if(!job){detail.append(empty('No job selected','Try a different search or choose a saved job.',true));return;}
    const companyRow=create('div','company-row'),info=create('div','company-info');info.append(create('strong','',job.company),create('small','','Fictional employer'));companyRow.append(icon(job),info);
    const tags=create('div','detail-tags');[job.type,job.mode,...job.skills].forEach(tag=>tags.append(create('span','pill',tag)));
    const actions=create('div','detail-actions');const applied=state.applied.includes(job.id),saved=state.saved.includes(job.id);
    const apply=create('button','primary',applied?'Demo application submitted':'Apply (demo)');if(applied)apply.prepend(uiIcon('check'));apply.type='button';apply.disabled=applied;apply.dataset.applyId=job.id;apply.addEventListener('click',()=>{applicationId=job.id;$('apply-message').textContent=`Submit a pretend application for ${job.name} at ${job.company}?`;dialog.returnValue='';dialog.showModal();});
    const saveBtn=create('button','secondary save-detail',saved?'Saved':'Save job');saveBtn.prepend(uiIcon('bookmark'));saveBtn.type='button';saveBtn.setAttribute('aria-pressed',String(saved));saveBtn.dataset.saveId=job.id;saveBtn.addEventListener('click',()=>save(job.id));actions.append(apply,saveBtn);
    const facts=create('div','facts');[['Compensation',job.pay],['Program',job.duration],['Location',job.location],['Apply by',job.deadline]].forEach(([label,value])=>{const fact=create('div','fact');fact.append(create('span','',label),create('strong','',value));facts.append(fact);});
    detail.append(companyRow,create('h2','detail-title',job.name),create('p','detail-location',`${job.location} · ${job.mode}`),tags,actions,facts,section('About the role',job.about),section('What you’ll do',null,job.tasks));
  }
  function render(){
    const previousFocus=document.activeElement;const savedFocus=previousFocus?.dataset?.saveId,jobFocus=previousFocus?.dataset?.jobId,focusInDetail=detail.contains(previousFocus);const position=list.scrollTop,previousDetailTop=pane.scrollTop;
    const jobs=filteredJobs(state),old=state.selectedId;state.selectedId=resolveSelection(jobs,old);if(!state.selectedId)state.screen='list';
    $('saved-count').textContent=state.saved.length;$('list-title').textContent=state.tab==='saved'?'Your saved jobs':'Find your next opportunity';$('results-count').textContent=`${jobs.length} ${jobs.length===1?'job':'jobs'}`;
    document.querySelectorAll('[data-tab]').forEach(btn=>{const active=btn.dataset.tab===state.tab;btn.classList.toggle('active',active);if(active)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current');});
    document.querySelectorAll('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===state.filter)));
    for(const name of ['role','location','workplace','sort'])$('job-'+name).value=state[name];
    $('job-collection').setAttribute('aria-pressed',String(state.collection));
    list.replaceChildren(...jobs.map(renderCard));if(!jobs.length)list.append(empty(state.tab==='saved'&&!state.saved.length?'No saved jobs yet':'No matching jobs',state.tab==='saved'&&!state.saved.length?'Save a job from Discover to find it here later.':'Try another keyword or change your filters.'));
    list.scrollTop=position;renderDetail(jobs.find(job=>job.id===state.selectedId));pane.scrollTop=old===state.selectedId?previousDetailTop:0;layout();
    if(savedFocus){const parent=focusInDetail?detail:list;parent.querySelector(`[data-save-id="${savedFocus}"]`)?.focus({preventScroll:true});}else if(jobFocus&&state.layout==='landscape')list.querySelector(`[data-job-id="${jobFocus}"]`)?.focus({preventScroll:true});
  }
  search.addEventListener('input',()=>{state.query=search.value;state.screen='list';list.scrollTop=0;render();});
  document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{state.filter=btn.dataset.filter;state.screen='list';list.scrollTop=0;render();}));
  document.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{Object.assign(state,{tab:btn.dataset.tab,query:'',filter:'all',role:'',location:'',workplace:'',collection:false,sort:'relevance',screen:'list'});search.value='';list.scrollTop=0;render();}));
  for(const key of ['role','location','workplace','sort'])$('job-'+key).addEventListener('change',event=>{state[key]=event.target.value;state.screen='list';list.scrollTop=0;render();});
  $('job-collection').addEventListener('click',()=>{state.collection=!state.collection;state.screen='list';render();});
  $('job-clear').addEventListener('click',()=>{Object.assign(state,{filter:'all',role:'',location:'',workplace:'',collection:false,sort:'relevance',query:'',screen:'list'});search.value='';render();});
  document.querySelectorAll('[data-preview]').forEach(btn=>btn.addEventListener('click',()=>{state.preview=btn.dataset.preview;layout();}));
  document.querySelectorAll('[data-section]').forEach(btn=>btn.addEventListener('click',()=>{if(btn.id==='ai-work-toggle')state.aiExpanded=!state.aiExpanded;showSection(btn.dataset.section);}));
  document.querySelectorAll('[data-account]').forEach(btn=>btn.addEventListener('click',()=>showSection(btn.dataset.account)));
  $('account-toggle').addEventListener('click',()=>setAccount(!state.accountOpen,true));
  document.addEventListener('click',event=>{if(state.accountOpen&&!$('account-menu').contains(event.target)&&!$('account-toggle').contains(event.target))setAccount(false);});
  $('menu-toggle').addEventListener('click',()=>setDrawer(!state.navOpen,true));
  $('nav-backdrop').addEventListener('click',()=>setDrawer(false,true));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(state.accountOpen)setAccount(false,true);else if(state.navOpen)setDrawer(false,true);}});
  $('back-button').addEventListener('click',()=>{state.screen='list';layout();list.querySelector(`[data-job-id="${state.selectedId}"]`)?.focus({preventScroll:true});});
  window.addEventListener('resize',layout);compact.addEventListener('change',layout);
  dialog.addEventListener('close',()=>{if(dialog.returnValue==='confirm'&&applicationId){if(!state.applied.includes(applicationId))state.applied.push(applicationId);notify('Demo application submitted. No real data was sent.');render();}applicationId=null;});
  $('reset-demo').addEventListener('click',()=>{Object.assign(state,{query:'',filter:'all',role:'',location:'',workplace:'',collection:false,sort:'relevance',tab:'jobs',saved:[],applied:[],selectedId:'j1',screen:'list',preview:'auto',section:'jobs',navOpen:false,accountOpen:false,aiExpanded:true,pageActions:{},activity:window.CareerActivity.initialActivity()});search.value='';list.scrollTop=0;pane.scrollTop=0;render();notify('Demo reset.');});
  render();
})();
