(function(root){
  'use strict';
  // Context screens are deliberately small, fictional and entirely local.
  const pages={
    home:{title:'Home',intro:'Welcome back, Jordan.',cards:[
      {title:'Discover your next opportunity',meta:'Job search',description:'Explore internships and entry-level roles in the responsive job browser.',destination:'jobs',action:'Browse jobs'},
      {title:'Your upcoming events',meta:'Career exploration',description:'Find a fictional career fair, an employer session, or a workshop.',destination:'events',action:'Explore events'},
      {title:'Stay connected',meta:'Messages',description:'Check sample messages from fictional recruiters and career advisors.',destination:'inbox',action:'Open inbox'}]},
    'career-center':{title:'Career center',intro:'Resources and guidance for your career journey.',cards:[
      {title:'Resume review',meta:'Career advisor · 30 minutes',description:'Practice discussing your resume and highlighting your technical projects with an advisor.',action:'Request demo appointment',done:'Demo appointment requested'},
      {title:'Interview preparation workshop',meta:'Career resource',description:'Explore sample interview questions and prepare concise examples of your experience.',destination:'events',action:'See workshops'}]},
    inbox:{title:'Inbox',intro:'Your demo conversations.',cards:[
      {title:'Maya Chen',meta:'Northwind Labs · Fictional recruiter',description:'Hi Jordan! Thanks for your interest in our software engineering internship. Let me know if you have questions about the program.',action:'Mark as read',done:'Read'},
      {title:'Elliot Brooks',meta:'Career center · Fictional advisor',description:'Hi Jordan, there are sample resume appointments available this week. Feel free to explore the career center.',destination:'career-center',action:'Explore career center'}]},
    events:{title:'Events',intro:'Find events to help you explore your career options.',cards:[
      {title:'Student Technology Career Fair',meta:'Jan 21, 2027 · 10:00 AM · Virtual',description:'Meet fictional technology teams and learn about sample internship opportunities.',action:'RSVP (demo)',done:'Demo RSVP confirmed'},
      {title:'Technical Interview Prep',meta:'Jan 29, 2027 · 3:00 PM · Virtual',description:'Practice explaining a project and walking through common coding interview questions.',action:'RSVP (demo)',done:'Demo RSVP confirmed'},
      {title:'Explore Data Analytics',meta:'Feb 4, 2027 · 1:00 PM · Virtual',description:'Join a mock employer information session about analytics and business intelligence.',action:'RSVP (demo)',done:'Demo RSVP confirmed'}]},
    people:{title:'People',intro:'Explore fictional students and career connections.',cards:[
      {title:'Avery Morgan',meta:'Computer science student · Fictional profile',description:'Interested in backend systems, open source, and early-career engineering roles.',action:'Connect (demo)',done:'Demo request sent'},
      {title:'Sam Rivera',meta:'Information systems student · Fictional profile',description:'Interested in product analytics and building accessible web experiences.',action:'Connect (demo)',done:'Demo request sent'}]},
    employers:{title:'Employers',intro:'Explore the organizations in this fictional job dataset.',cards:[
      {title:'Northwind Labs',meta:'Technology · Fictional employer',description:'Builds dependable internal tools and offers a mock software engineering internship.',action:'Follow (demo)',done:'Following'},
      {title:'Juniper Metrics',meta:'Data analytics · Fictional employer',description:'Helps teams understand metrics and publishes a mock data analytics internship.',action:'Follow (demo)',done:'Following'},
      {title:'View available roles',meta:'Job opportunities',description:'Search the fictional job dataset by employer, skill, or title.',destination:'jobs',action:'Explore jobs'}]},
    feed:{title:'Feed',intro:'Updates from the fictional student community.',cards:[
      {title:'Avery Morgan',meta:'Student post · Demo',description:'I just finished my first responsive web project. Testing different screen sizes helped me discover a layout problem I had missed!',action:'Like',done:'Liked'},
      {title:'Northwind Labs',meta:'Employer update · Demo',description:'We are showcasing a fictional internship program for students interested in software engineering.',destination:'jobs',action:'Explore internships'}]},
    'ai-skills-studio':{title:'AI Skills Studio',intro:'Sample activities for practicing AI and software skills.',cards:[
      {title:'Prompt evaluation',meta:'Practice module · 15 minutes',description:'Compare example prompts, identify ambiguous requirements, and review their suggested outputs.',action:'Start demo module',done:'Demo module started'},
      {title:'Verify generated code',meta:'Practice module · 20 minutes',description:'Review a sample code change and identify what needs testing before it is released.',action:'Start demo module',done:'Demo module started'}]},
    showcase:{title:'Showcase',intro:'View fictional student projects and portfolios.',cards:[
      {title:'Campus Opportunity Finder',meta:'Avery Morgan · Web development',description:'A fictional responsive dashboard that helps students browse campus opportunities.',action:'Save showcase (demo)',done:'Showcase saved'},
      {title:'Study Progress Dashboard',meta:'Sam Rivera · Data visualization',description:'A fictional dashboard that tracks study sessions and visualizes weekly learning progress.',action:'Save showcase (demo)',done:'Showcase saved'}]},
    'ai-work':{title:'AI work',intro:'Explore sample project, payment, and referral information.',cards:[
      {title:'Projects',meta:'Demo opportunities',description:'Explore a sample AI-related project.',destination:'projects',action:'View projects'},
      {title:'Payments',meta:'Demo payment history',description:'Review illustrative payment statuses. There are no actual transactions.',destination:'payments',action:'View payments'},
      {title:'Referrals',meta:'Demo referrals',description:'See fictional referral information.',destination:'referrals',action:'View referrals'}]},
    projects:{title:'Projects',intro:'Sample AI work opportunities.',cards:[
      {title:'Evaluate AI responses',meta:'Fictional project · Available',description:'Practice identifying clarity, relevance, and accuracy in example AI-generated text.',action:'Express interest (demo)',done:'Interest recorded'},
      {title:'Data quality review',meta:'Fictional project · Available',description:'Review sample data annotations and check for consistency.',action:'Express interest (demo)',done:'Interest recorded'}]},
    payments:{title:'Payments',intro:'Sample payment history; no actual funds are involved.',cards:[
      {title:'AI response review',meta:'Demo payment · Completed',description:'Fictional amount: $45.00. This is an example record, not a real payment.'},
      {title:'Data quality review',meta:'Demo payment · Pending',description:'Fictional amount: $25.00. No banking or financial details are collected.'}]},
    referrals:{title:'Referrals',intro:'Illustrative referral status.',cards:[
      {title:'Demo referral program',meta:'Fictional program',description:'A sample referral record shows how a student might track a referral. No real invitations are sent.'},
      {title:'Referral activity',meta:'0 real invitations',description:'This prototype does not generate live referral links or contact other people.'}]}
  };
  const navigationIds=['home','jobs','career-center','inbox','events','people','employers','feed','ai-skills-studio','showcase','ai-work','projects','payments','referrals'];
  const accountIds=['profile','my-jobs','meetings','documents','career-interests','notification-preferences','school-connections','settings','support','help-center','terms-of-service','log-out'];
  Object.assign(pages,{
    profile:{title:'Profile',intro:'Your fictional student profile.',cards:[
      {title:'Jordan Ellis',meta:'Computer science student',description:'Class of 2028 · Lakeside State University (fictional). Interested in software engineering, accessibility and data analytics.'},
      {title:'Project experience',meta:'Student portfolio · Demo',description:'Built a sample campus event finder and a small study planning dashboard.',destination:'showcase',action:'Explore showcase'},
      {title:'Career interests',meta:'Your preferences',description:'Explore career interests and adjust your fictional preferences.',destination:'career-interests',action:'Manage interests'}]},
    'my-jobs':{title:'My jobs',intro:'Track your saved roles and demo applications.',cards:[]},
    meetings:{title:'Meetings',intro:'Explore a sample career-center meeting.',cards:[
      {title:'Resume review',meta:'Jan 19, 2027 · 2:00 PM · Virtual (fictional)',description:'Meet a fictional career advisor to review your resume and practice introducing your projects.',action:'RSVP (demo)',done:'Demo meeting confirmed'},
      {title:'Career advising',meta:'Career center',description:'Browse sample career-center resources and appointment options.',destination:'career-center',action:'View career center'}]},
    documents:{title:'Documents',intro:'Illustrative document records. No files are uploaded or stored.',cards:[
      {title:'Jordan Ellis – Sample resume',meta:'Fictional resume · PDF example',description:'A mock resume record showing student projects and technical skills. There is no actual document attached.'},
      {title:'Sample cover letter',meta:'Fictional cover letter · PDF example',description:'An example record for a student internship application. No personal data or files are collected.'}]},
    'career-interests':{title:'Career interests',intro:'Select the interests you want to explore in this demo.',cards:[
      {title:'Software engineering',meta:'Career area',description:'Build, test and maintain software systems.',action:'Add interest',done:'Interest selected'},
      {title:'Data and analytics',meta:'Career area',description:'Investigate data, create dashboards and communicate insights.',action:'Add interest',done:'Interest selected'},
      {title:'Product and design',meta:'Career area',description:'Improve user experiences through research and prototyping.',action:'Add interest',done:'Interest selected'}]},
    'notification-preferences':{title:'Notification preferences',intro:'Toggle these sample preferences. No notifications are sent.',cards:[
      {title:'Job recommendations',meta:'Demo preference',description:'Simulate receiving updates about new roles.',action:'Enable recommendations',done:'Recommendations enabled'},
      {title:'Event reminders',meta:'Demo preference',description:'Simulate reminders for upcoming career events.',action:'Enable reminders',done:'Reminders enabled'},
      {title:'Recruiter messages',meta:'Demo preference',description:'Simulate inbox notifications for messages.',action:'Enable message alerts',done:'Message alerts enabled'}]},
    'school-connections':{title:'School connections',intro:'Your fictional university connection.',cards:[
      {title:'Lakeside State University',meta:'Fictional institution · Connected',description:'Explore the career-center resources available to the demo student.',destination:'career-center',action:'Visit career center'}]},
    settings:{title:'Settings',intro:'Demo controls for the prototype. No real account settings are changed.',cards:[
      {title:'Profile preferences',meta:'Demo account',description:'See the fictional student information.',destination:'profile',action:'View profile'},
      {title:'Notifications',meta:'Demo account',description:'Choose which sample updates to enable.',destination:'notification-preferences',action:'Manage notifications'},
      {title:'Responsive display',meta:'Landscape feature',description:'The application follows your device orientation. Desktop users can also switch the preview orientation above.',destination:'jobs',action:'Try job discovery'}]},
    support:{title:'Support',intro:'Get help with the prototype, not a real Handshake account.',cards:[
      {title:'Using the prototype',meta:'Demo assistance',description:'Learn how to rotate the screen, find jobs, save roles and make a mock application.',destination:'help-center',action:'Open help center'}]},
    'help-center':{title:'Help center',intro:'Answers about this independent feature prototype.',cards:[
      {title:'How do I test landscape?',meta:'Orientation',description:'Rotate a phone or tablet with orientation lock disabled. On a desktop-sized screen, choose Portrait or Landscape from the preview controls.',destination:'jobs',action:'Try the landscape flow'},
      {title:'What happens when I apply?',meta:'Demo data',description:'The application is recorded only in this browser session. No information is sent to an employer.',destination:'my-jobs',action:'View my jobs'}]},
    'terms-of-service':{title:'Terms of Service',intro:'Prototype notice — not Handshake’s official terms.',cards:[
      {title:'Independent challenge project',meta:'Informational only',description:'This prototype is a student feature demonstration. It uses made-up data, does not connect to Handshake, and is not an official service. No agreement is required.'}]},
    'log-out':{title:'Log out',intro:'You have opened the demo sign-out screen.',cards:[
      {title:'Demo session',meta:'No real account is signed in',description:'You can return to the prototype. This screen does not sign you out of any real service or delete your demo activity.',destination:'home',action:'Return to demo'}]}
  });
  const mobileAccountIds=['notifications','saved','resume-optimizer'];
  Object.assign(pages,{
    notifications:{title:'Notifications',intro:'Updates and reminders from your fictional career activity.',cards:[]},
    saved:{title:'Saved',intro:'Find the jobs, events and posts you have bookmarked.',cards:[]},
    'resume-optimizer':{title:'Resume optimizer',intro:'Practice reviewing a fictional resume without uploading personal information.',cards:[
      {title:'Sample resume review',meta:'Demo career resource',description:'Check a fictional resume for clear project descriptions, relevant skills and measurable outcomes.',action:'Review sample resume',done:'Sample review completed'},
      {title:'Manage sample documents',meta:'Documents',description:'View the demo resume record and its fictional visibility settings.',destination:'documents',action:'Open documents'}]}
  });
  const sectionIds=[...navigationIds,...accountIds,...mobileAccountIds];
  const api={pages,navigationIds,accountIds,sectionIds};if(typeof module==='object'&&module.exports)module.exports=api;else root.CareerSections=api;
})(typeof globalThis==='object'?globalThis:this);
