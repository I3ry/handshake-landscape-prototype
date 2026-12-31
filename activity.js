(function(root){
  'use strict';
  // Only fictional records created for this demo; no data from the recording.
  const events=[
    {id:'e1',title:'Spring Tech & Engineering Career Fair',host:'Lakeside State University',type:'School career fair',medium:'In-person',date:'2027-01-07',time:'10:00 AM',location:'Student Union',tags:['Hiring','Career fair'],collection:true,description:'Explore internship and graduate opportunities with fictional technology employers.'},
    {id:'e2',title:'Meet the Software Engineering Team',host:'Northwind Labs',type:'Employer event',medium:'Virtual',date:'2027-01-12',time:'1:00 PM',location:'Online (demo)',tags:['Hiring','Employers'],description:'Hear from a mock engineering team about early-career roles and sample projects.'},
    {id:'e3',title:'Resume & Portfolio Drop-in',host:'Lakeside State University',type:'Career center guidance',medium:'In-person',date:'2027-01-08',time:'2:00 PM',location:'Career center',tags:['Guidance'],collection:true,description:'Review a fictional resume and get tips for organizing a technical portfolio.'},
    {id:'e4',title:'Analytics Internship Information Session',host:'Juniper Metrics',type:'Career center employer event',medium:'Virtual',date:'2027-01-23',time:'3:00 PM',location:'Online (demo)',tags:['Hiring','Employers'],collection:true,description:'Learn about mock analytics projects, SQL reporting and dashboard responsibilities.'},
    {id:'e5',title:'Designing for Accessibility',host:'Fieldstone Studio',type:'Employer event',medium:'Virtual',date:'2027-02-04',time:'11:00 AM',location:'Online (demo)',tags:['Workshop'],description:'Explore inclusive design practices through a short fictional workshop.'}
  ];
  const eventCategories=['School career fair','Career center employer event','Career center guidance','Employer event'];
  const contacts=[
    {id:'c1',name:'Maya Chen',initials:'MC',organization:'Northwind Labs',role:'University recruiter',color:'#dce8fe',ago:'Today',unread:true,messages:[{from:'them',text:'Hi Jordan! Thanks for your interest in our software engineering internship. Would you like to learn more about the team and the sample interview process?',time:'10:15 AM'},{from:'me',text:'Thank you! I would love to hear about the engineering projects.',time:'10:27 AM'},{from:'them',text:'Absolutely. We have a mock information session on January 12. Happy to answer questions beforehand!',time:'11:01 AM'}]},
    {id:'c2',name:'Elliot Brooks',initials:'EB',organization:'Lakeside State University',role:'Career advisor',color:'#e5efd9',ago:'Yesterday',unread:true,messages:[{from:'them',text:'Hi Jordan! A resume and portfolio drop-in is coming up. You can also book a sample advising appointment in Career center.',time:'9:30 AM'}]},
    {id:'c3',name:'Nina Patel',initials:'NP',organization:'Juniper Metrics',role:'Early talent coordinator',color:'#f5e5d9',ago:'4 days ago',messages:[{from:'them',text:'Our fictional analytics team is hosting an information session. Bring questions about SQL, dashboards, or the internship program.',time:'2:10 PM'}]},
    {id:'c4',name:'Theo Walker',initials:'TW',organization:'Fieldstone Studio',role:'Design mentor',color:'#e8e1fa',ago:'1 week ago',messages:[{from:'them',text:'I enjoyed your portfolio discussion. Keep exploring accessible design and let me know if you have questions!',time:'12:00 PM'}]},
    {id:'c5',name:'Avery Morgan',initials:'AM',organization:'Lakeside State University',role:'Computer science student',color:'#d9ede8',ago:'',messages:[]}
  ];
  const missions=[
    {id:'m1',title:'Build a personal productivity assistant',tool:'AI assistant',mark:'AI',category:'Productivity',group:'No experience necessary',level:'Beginner',duration:'25 min',participants:128,description:'Create and test an assistant that organizes a fictional weekly study schedule.'},
    {id:'m2',title:'Prototype a campus app idea',tool:'Design tool',mark:'✦',category:'Design & development',group:'No experience necessary',level:'Beginner',duration:'40 min',participants:216,description:'Turn a student problem into a clickable prototype and test a key interaction.'},
    {id:'m3',title:'Publish a small portfolio site',tool:'Web development',mark:'</>',category:'Design & development',group:'No experience necessary',level:'Beginner',duration:'45 min',participants:94,description:'Build an original webpage and explain how you would publish it.'},
    {id:'m4',title:'Explore a fictional dataset with AI',tool:'Data analysis',mark:'▥',category:'Business analysis',group:'Recently added',level:'Intermediate',duration:'30 min',participants:63,description:'Identify patterns in made-up data and verify the accuracy of an AI-assisted summary.'},
    {id:'m5',title:'Design an interactive study guide',tool:'AI assistant',mark:'✎',category:'Teaching & learning',group:'Recently added',level:'Beginner',duration:'35 min',participants:85,description:'Create a study resource and test how well its practice questions support learning.'},
    {id:'m6',title:'Check AI-generated code for errors',tool:'Coding assistant',mark:'✓',category:'Design & development',group:'All missions',level:'Intermediate',duration:'20 min',participants:47,description:'Review a short generated function and design tests for its edge cases.'}
  ];
  const documents=[
    {id:'d1',name:'Jordan_Ellis_Sample_Resume.pdf',type:'Resume',date:'Dec 18, 2026',visible:true},
    {id:'d2',name:'Sample_Engineering_Cover_Letter.pdf',type:'Cover letter',date:'Dec 10, 2026',visible:false},
    {id:'d3',name:'Sample_Academic_Transcript.pdf',type:'Transcript',date:'Nov 5, 2026',visible:false},
    {id:'d4',name:'Campus_Project_Overview.pdf',type:'Other document',date:'Oct 22, 2026',visible:false}
  ];
  const posts=[
    {id:'p1',author:'Maya Chen',initials:'MC',organization:'Northwind Labs · University recruiter',ago:'2h',body:'Curious about software engineering internships? Our fictional team is hosting a student Q&A. Come ready to ask about mentoring, projects and the interview experience.',category:'Employer updates',likes:14},
    {id:'p2',author:'Avery Morgan',initials:'AM',organization:'Lakeside State University · Student',ago:'1d',body:'I tested my campus-event app in portrait and landscape today. A small layout change made it much easier to compare events. What device sizes do you test your projects on?',category:'Student posts',likes:9},
    {id:'p3',author:'Elliot Brooks',initials:'EB',organization:'Lakeside State University · Career advisor',ago:'2d',body:'A portfolio is more than screenshots. Describe the problem, your technical decisions, and what you learned from testing. That context helps reviewers understand your work.',category:'Career guidance',likes:21}
  ];
  const alerts=[
    {id:'n1',title:'New recruiter message',body:'Maya Chen sent you a sample message.',destination:'inbox',time:'Today'},
    {id:'n2',title:'Event coming up',body:'Spring Tech & Engineering Career Fair is on January 7.',destination:'events',time:'Yesterday'},
    {id:'n3',title:'Explore your skills',body:'New fictional missions are available in Skills Studio.',destination:'ai-skills-studio',time:'2 days ago'}
  ];
  const demoDate='2026-12-30';
  function filterEvents({query='',category='',medium='',date='',host='',collection=false}={}){
    const q=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const day = value=>Math.round((Date.parse(value)-Date.parse(demoDate))/86400000);
    return events.filter(e=>(!category||e.type===category)&&(!medium||e.medium===medium)&&(!host||e.host===host)&&(!collection||e.collection)&&(!date||(date==='today'?day(e.date)===0:date==='10'?day(e.date)>=0&&day(e.date)<=10:date==='30'?day(e.date)>=0&&day(e.date)<=30:date==='past'?day(e.date)<0:true))&&q.every(term=>[e.title,e.host,e.type,e.medium,...e.tags].join(' ').toLowerCase().includes(term)));
  }
  function initialActivity(){
    return {eventFilters:{query:'',category:'',medium:'',date:'',host:'',collection:false},selectedEvent:'e1',eventDetail:false,savedEvents:[],registeredEvents:[],inboxQuery:'',selectedContact:'c1',inboxDetail:false,compose:false,readContacts:[],threads:Object.fromEntries(contacts.map(c=>[c.id,c.messages.map(m=>({...m}))])),missionCategory:'',startedMissions:[],documents:documents.map(d=>({...d})),selectedDocument:null,documentSelecting:false,selectedDocuments:[],feedCategory:'',likedPosts:[],savedPosts:[],followedAuthors:[],comments:{},newPosts:[],readAlerts:[]};
  }
  const api={events,eventCategories,contacts,missions,documents,posts,alerts,filterEvents,initialActivity};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.CareerActivity=api;
})(typeof globalThis==='object'?globalThis:this);
