(() => {
  'use strict';
  const {events,eventCategories,contacts,missions,posts,alerts,filterEvents}=window.CareerActivity;
  window.renderCareerActivity=function(id,view,ctx){
    const {state,create,uiIcon,notify,showSection,renderSection,allJobs,openJob}=ctx,a=state.activity;
    const el=create;
    const heading=(text)=>el('h3','activity-heading',text);
    const para=(text)=>el('p','activity-muted',text);
    function button(text,onClick,kind='secondary',pressed){
      const b=el('button',kind,text);b.type='button';b.addEventListener('click',onClick);
      if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));return b;
    }
    function toggle(array,value,on,off){
      const i=array.indexOf(value);i<0?array.push(value):array.splice(i,1);
      if(on)notify(i<0?on:off);renderSection(true);
    }
    function mark(initials,color){
      const b=el('span','activity-avatar',initials);if(color)b.style.background=color;b.setAttribute('aria-hidden','true');return b;
    }
    function input(label,value,onInput,id){
      const l=el('label','activity-search');l.append(uiIcon('search'));
      const i=el('input');i.type='search';i.placeholder=label;i.setAttribute('aria-label',label);i.id=id;i.value=value;i.addEventListener('input',()=>onInput(i.value));l.append(i);return l;
    }
    function select(label,options,value,onChange){
      const s=el('select','activity-select');s.setAttribute('aria-label',label);
      for(const item of options){const [v,t]=Array.isArray(item)?item:[item,item];const o=el('option','',t);o.value=v;s.append(o);}
      s.value=value;s.addEventListener('change',()=>onChange(s.value));return s;
    }
    function bookmark(active,click,label){
      const b=button('',click,'mini-icon',active);b.setAttribute('aria-label',label);b.title=label;b.append(uiIcon('bookmark'));return b;
    }
    function empty(text,description){const box=el('div','activity-empty');box.append(heading(text),para(description));return box;}
    function listRow(label,meta,action,avatar,active=false){
      const b=button('',action,'activity-row'+(active?' selected':''));if(avatar)b.append(avatar);
      const t=el('span','activity-row-text');t.append(el('strong','',label),el('small','',meta));b.append(t);return b;
    }
    function dateText(date){return new Date(date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});}
    function renderEvents(){
      const f=a.eventFilters,toolbar=el('div','activity-toolbar'),filters=el('div','activity-filters');
      const update=(key,value)=>{f[key]=value;a.eventDetail=false;renderSection(true);};
      toolbar.append(input('Search events, hosts, topics',f.query,v=>update('query',v),'event-search'));
      filters.append(select('Category',[['','Category'],...eventCategories],f.category,v=>update('category',v)),
        select('Medium',[['','Medium'],'Virtual','In-person'],f.medium,v=>update('medium',v)),
        select('Date',[['','All dates'],['today','Today'],['10','Next 10 days'],['30','Next 30 days'],['past','Past events']],f.date,v=>update('date',v)),
        select('Employers or hosts',[['','All hosts'],...new Set(events.map(e=>e.host))],f.host,v=>update('host',v)),
        button('School collection',()=>update('collection',!f.collection),'filter-chip',f.collection),
        button('Clear filters',()=>{Object.assign(f,{query:'',category:'',medium:'',date:'',host:'',collection:false});a.eventDetail=false;renderSection(true);},'text-button'));
      toolbar.append(filters);view.append(toolbar);
      const categories=el('div','event-categories');
      const labels=['Career fairs at your school','Career center employer events','Career center guidance events','Events hosted by employers'];
      eventCategories.forEach((category,i)=>{const b=button(labels[i],()=>update('category',f.category===category?'':category),'category-tile',f.category===category);b.prepend(uiIcon(['graduation','badge','compass','people'][i]));categories.append(b);});
      view.append(categories);
      const matches=filterEvents(f);if(!matches.some(e=>e.id===a.selectedEvent))a.selectedEvent=matches[0]?.id||null;
      const split=el('div','activity-split event-split'+(a.eventDetail?' has-detail':'')),left=el('div','activity-list'),right=el('article','activity-detail');
      left.append(para(matches.length+' '+(matches.length===1?'event':'events')+' · Relevant results'));
      for(const e of matches){
        const row=el('div','activity-list-item');
        row.append(listRow(e.title,e.host+' · '+dateText(e.date)+' · '+e.medium,()=>{a.selectedEvent=e.id;a.eventDetail=true;renderSection(true);},mark(e.host.split(' ').slice(0,2).map(w=>w[0]).join('')),e.id===a.selectedEvent),bookmark(a.savedEvents.includes(e.id),()=>toggle(a.savedEvents,e.id,'Event saved.','Event removed.'),(a.savedEvents.includes(e.id)?'Unsave ':'Save ')+e.title));left.append(row);
      }
      const e=matches.find(x=>x.id===a.selectedEvent);
      if(e){
        right.append(button('← Back to events',()=>{a.eventDetail=false;renderSection(true);},'text-button activity-back'),para(e.host),heading(e.title),para(dateText(e.date)+' · '+e.time+' · '+e.medium),para(e.location));
        const tags=el('div','activity-tags');e.tags.forEach(t=>tags.append(el('span','pill',t)));right.append(tags,el('p','activity-body',e.description),button(a.registeredEvents.includes(e.id)?'Registered (demo)':'Register (demo)',()=>toggle(a.registeredEvents,e.id,'Demo registration recorded.','Demo registration canceled.'),'primary',a.registeredEvents.includes(e.id)),button(a.savedEvents.includes(e.id)?'Saved event':'Save event',()=>toggle(a.savedEvents,e.id,'Event saved.','Event removed.'),'secondary',a.savedEvents.includes(e.id)));
      }else left.append(empty('No matching events','Change the filters or search another topic.'));
      split.append(left,right);view.append(split);
    }
    function renderInbox(){
      const split=el('div','activity-split inbox-split'+((a.inboxDetail||a.compose)?' has-detail':'')),left=el('div','activity-list'),right=el('article','activity-detail conversation');
      const tools=el('div','activity-toolbar');tools.append(input('Search conversations',a.inboxQuery,v=>{a.inboxQuery=v;renderSection(true);},'inbox-search'),button('+ New message',()=>{a.compose=true;a.inboxDetail=true;renderSection(true);},'primary'));left.append(tools);
      const active=contacts.filter(c=>a.threads[c.id].length&&(c.name+' '+c.organization+' '+a.threads[c.id].at(-1).text).toLowerCase().includes(a.inboxQuery.toLowerCase()));
      for(const c of active){
        const last=a.threads[c.id].at(-1);const row=listRow(c.name,(last.from==='me'?'You: ':'')+last.text,()=>{a.selectedContact=c.id;a.inboxDetail=true;a.compose=false;if(!a.readContacts.includes(c.id))a.readContacts.push(c.id);renderSection(true);},mark(c.initials,c.color),a.selectedContact===c.id&&!a.compose);
        const meta=el('span','thread-time',last.from==='me'?'Now':c.ago);if(c.unread&&!a.readContacts.includes(c.id))meta.append(el('span','unread-dot'));row.append(meta);left.append(row);
      }
      if(!active.length)left.append(empty('No conversations found','Try a different name or start a new message.'));
      right.append(button('← Back to inbox',()=>{a.inboxDetail=false;a.compose=false;renderSection(true);},'text-button activity-back'));
      function composer(recipient){
        const form=el('form','message-form'),textarea=el('textarea');textarea.placeholder='Write a fictional demo message';textarea.setAttribute('aria-label','Message');textarea.required=true;textarea.maxLength=500;textarea.rows=2;
        const send=el('button','primary','Send demo message');send.type='submit';form.append(textarea,send);
        form.addEventListener('submit',event=>{event.preventDefault();const c=recipient(),value=textarea.value.trim();if(!c||!value)return;a.threads[c].push({from:'me',text:value,time:'Just now'});a.selectedContact=c;a.compose=false;a.inboxDetail=true;if(!a.readContacts.includes(c))a.readContacts.push(c);notify('Demo message added locally.');renderSection(true);});
        return form;
      }
      if(a.compose){
        right.append(heading('New message'),para('Choose a fictional recipient.'));
        const recipient=select('Recipient',contacts.map(c=>[c.id,c.name+' · '+c.role]),a.selectedContact||contacts[0].id,()=>{});right.append(recipient,composer(()=>recipient.value));
      }else{
        const c=contacts.find(c=>c.id===a.selectedContact)||contacts[0],header=el('div','conversation-header');
        const text=el('div');text.append(heading(c.name),para(c.role+' · '+c.organization));header.append(mark(c.initials,c.color),text);right.append(header);
        const thread=el('div','message-thread');
        for(const m of a.threads[c.id]){const bubble=el('div','message-bubble '+(m.from==='me'?'outgoing':'incoming'));bubble.append(el('small','',m.from==='me'?'You · '+m.time:c.name+' · '+m.time),el('p','',m.text));thread.append(bubble);}
        right.append(thread,composer(()=>c.id));requestAnimationFrame(()=>{thread.scrollTop=thread.scrollHeight;});
      }
      split.append(left,right);view.append(split);
    }
    function renderMissions(){
      const cats=[...new Set(missions.map(m=>m.category))],tiles=el('div','activity-filters mission-filters');
      tiles.append(button('All topics',()=>{a.missionCategory='';renderSection(true);},'filter-chip',!a.missionCategory));
      cats.forEach(c=>tiles.append(button(c,()=>{a.missionCategory=c;renderSection(true);},'filter-chip',a.missionCategory===c)));view.append(tiles);
      for(const group of ['No experience necessary','Recently added','All missions']){
        const matches=missions.filter(m=>(group==='All missions'||m.group===group)&&(!a.missionCategory||m.category===a.missionCategory));if(!matches.length)continue;
        view.append(heading(group));const grid=el('div','mission-grid');
        for(const m of matches){const card=el('article','mission-card');card.append(mark(m.mark),para(m.tool+' · '+m.level),el('h4','',m.title),el('p','activity-body',m.description),para(m.duration+' · '+m.participants+' fictional participants'),button(a.startedMissions.includes(m.id)?'Mission started':'Start mission',()=>toggle(a.startedMissions,m.id,'Demo mission started.','Mission reset.'),'secondary',a.startedMissions.includes(m.id)));grid.append(card);}
        view.append(grid);
      }
    }
    function renderDocuments(){
      const tools=el('div','activity-filters'),rows=el('div','activity-list document-list');
      tools.append(button('+ Add sample document',()=>{const n=a.documents.length+1,id='demo-doc-'+Date.now();a.documents.unshift({id,name:'Sample_Project_Document_'+n+'.pdf',type:'Other document',date:'Dec 30, 2026',visible:false});a.selectedDocument=id;notify('Sample record added; no file uploaded.');renderSection(true);},'primary'),button(a.documentSelecting?'Done':'Select',()=>{a.documentSelecting=!a.documentSelecting;a.selectedDocuments=[];renderSection(true);},'secondary'));
      if(a.documentSelecting&&a.selectedDocuments.length)tools.append(button('Remove '+a.selectedDocuments.length+' sample records',()=>{a.documents=a.documents.filter(d=>!a.selectedDocuments.includes(d.id));a.selectedDocument=null;a.selectedDocuments=[];renderSection(true);},'secondary'));
      view.append(tools);
      for(const d of a.documents){const row=el('div','activity-list-item');row.append(listRow(d.name,d.type+' · '+(d.visible?'Visible to employers (demo) · ':'')+d.date,()=>{if(a.documentSelecting)toggle(a.selectedDocuments,d.id);else{a.selectedDocument=a.selectedDocument===d.id?null:d.id;renderSection(true);}},mark(a.documentSelecting&&a.selectedDocuments.includes(d.id)?'✓':'PDF'),a.selectedDocument===d.id||a.selectedDocuments.includes(d.id)));rows.append(row);}
      if(!a.documents.length)rows.append(empty('No documents','Add a fictional sample document record.'));
      const d=a.documents.find(d=>d.id===a.selectedDocument);const split=el('div','activity-split document-split');split.append(rows);
      if(d&&!a.documentSelecting){const detail=el('article','activity-detail');detail.append(heading(d.name),para(d.type+' · '+d.date),para('Illustrative metadata only. Nothing is uploaded, shared, or downloaded.'),button(d.visible?'Visible to employers (demo)':'Private (demo)',()=>{d.visible=!d.visible;renderSection(true);},'secondary',d.visible));split.append(detail);}
      view.append(split);
    }
    function renderFeed(){
      const toolbar=el('div','activity-filters');toolbar.append(select('Feed category',[['','All posts'],['following','Following'],'Employer updates','Student posts','Career guidance'],a.feedCategory,v=>{a.feedCategory=v;renderSection(true);}));view.append(toolbar);
      const form=el('form','feed-compose'),t=el('textarea');t.placeholder='Share a fictional career update';t.setAttribute('aria-label','Demo post');t.required=true;t.maxLength=600;t.rows=2;const b=el('button','primary','Post (demo)');b.type='submit';form.append(t,b);form.addEventListener('submit',e=>{e.preventDefault();if(!t.value.trim())return;a.newPosts.unshift({id:'p-'+Date.now(),author:'Jordan Ellis',initials:'JE',organization:'Lakeside State University · Student',ago:'Now',body:t.value.trim(),category:'Student posts',likes:0});renderSection(true);});view.append(form);
      const feed=el('div','feed-list'),matches=[...a.newPosts,...posts].filter(p=>!a.feedCategory||(a.feedCategory==='following'?a.followedAuthors.includes(p.author):a.feedCategory===p.category));
      for(const p of matches){const card=el('article','feed-card'),header=el('div','feed-header'),author=el('div','activity-row-text');author.append(el('strong','',p.author),el('small','',p.organization+' · '+p.ago));header.append(mark(p.initials),author,button(a.followedAuthors.includes(p.author)?'Following':'Follow',()=>toggle(a.followedAuthors,p.author),'secondary',a.followedAuthors.includes(p.author)));card.append(header,el('p','activity-body',p.body));
        const actions=el('div','activity-filters');actions.append(button((a.likedPosts.includes(p.id)?'Liked':'Like')+' · '+(p.likes+Number(a.likedPosts.includes(p.id))),()=>toggle(a.likedPosts,p.id),'secondary',a.likedPosts.includes(p.id)),button(a.savedPosts.includes(p.id)?'Saved':'Save',()=>toggle(a.savedPosts,p.id),'secondary',a.savedPosts.includes(p.id)));card.append(actions);
        for(const comment of a.comments[p.id]||[])card.append(para('Jordan Ellis · '+comment));
        const form=el('form','feed-comment'),input=el('input');input.placeholder='Write a demo comment';input.setAttribute('aria-label','Comment on '+p.author+' post');input.required=true;input.maxLength=200;const submit=el('button','secondary','Comment');submit.type='submit';form.append(input,submit);form.addEventListener('submit',e=>{e.preventDefault();if(!input.value.trim())return;(a.comments[p.id]??=[]).push(input.value.trim());renderSection(true);});card.append(form);feed.append(card);
      }
      if(!matches.length)feed.append(empty('Nothing in this feed yet','Follow a fictional author or change the feed filter.'));view.append(feed);
    }
    function renderSaved(){
      const grid=el('div','context-grid'),groups=[['Jobs',allJobs.filter(j=>state.saved.includes(j.id)).map(j=>[j.name,j.company,()=>openJob(j.id)])],['Events',events.filter(e=>a.savedEvents.includes(e.id)).map(e=>[e.title,e.host,()=>{a.selectedEvent=e.id;a.eventDetail=true;Object.assign(a.eventFilters,{query:'',category:'',medium:'',date:'',host:'',collection:false});showSection('events');}])],['Feed posts',[...a.newPosts,...posts].filter(p=>a.savedPosts.includes(p.id)).map(p=>[p.author,p.body,()=>{a.feedCategory='';showSection('feed');}])]];
      for(const [label,items] of groups){const card=el('article','context-card');card.append(heading(label+' ('+items.length+')'));if(!items.length)card.append(para('Nothing saved yet.'));for(const [title,meta,action] of items)card.append(listRow(title,meta,action));grid.append(card);}view.append(grid);
    }
    function renderNotifications(){
      const list=el('div','activity-list');for(const n of alerts){const row=listRow(n.title,n.body+' · '+n.time,()=>{if(!a.readAlerts.includes(n.id))a.readAlerts.push(n.id);showSection(n.destination);},mark('!'),false);if(!a.readAlerts.includes(n.id))row.append(el('span','unread-dot'));list.append(row);}view.append(button('Mark all as read',()=>{a.readAlerts=alerts.map(n=>n.id);renderSection(true);},'secondary'),list);
    }
    const routes={events:renderEvents,inbox:renderInbox,'ai-skills-studio':renderMissions,documents:renderDocuments,feed:renderFeed,saved:renderSaved,notifications:renderNotifications};
    if(!routes[id])return false;routes[id]();return true;
  };
})();
