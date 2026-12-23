/*
 * Modern Coaching Centre - front-end demonstration.
 * Demo credentials:
 *   Student: student@modern.com / Student123
 *   Teacher: teacher@modern.com / Teacher123
 *
 * IMPORTANT: This is a GitHub Pages demo only. Roles and data in this file/browser
 * are NOT secure. Do not use real student records or real passwords here.
 * Production authentication must be enforced by a trusted backend (e.g. Firebase
 * Authentication + Firestore security rules or Supabase Auth + Row Level Security).
 */
const app = document.getElementById("app");
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const accounts = [
  {email:"student@modern.com", password:"Student123", role:"student", name:"Demo Student", className:"10"},
  {email:"teacher@modern.com", password:"Teacher123", role:"teacher", name:"Demo Teacher"}
];
const classList = ["6","7","8","9","10","11","12"];
const subjectsByClass = {
  "6":["Mathematics","Science","English","Hindi","Social Science"],
  "7":["Mathematics","Science","English","Hindi","Social Science"],
  "8":["Mathematics","Science","English","Hindi","Social Science"],
  "9":["Mathematics","Science","English","Hindi","Social Science"],
  "10":["Mathematics","Science","English","Hindi","Social Science"],
  "11":["Physics","Chemistry","Mathematics","Biology","Accountancy","Business Studies","Economics","History","Political Science"],
  "12":["Physics","Chemistry","Mathematics","Biology","Accountancy","Business Studies","Economics","History","Political Science"]
};
const demoResources = [
  {type:"Notes",title:"Class 10 Science - Revision Notes",className:"10",subject:"Science",url:"https://example.com/"},
  {type:"Video",title:"Class 10 Mathematics - Introduction",className:"10",subject:"Mathematics",url:"https://www.youtube.com/"},
  {type:"Test",title:"Class 10 Science Practice Test",className:"10",subject:"Science",url:"#"}
];
let currentUser = null;
let selectedClass = "10";
let message = "";

function go(page){ render(page); document.getElementById("mainNav").classList.remove("open"); window.scrollTo(0,0); }
document.addEventListener("click",e=>{
  const link=e.target.closest("[data-page]");
  if(link){e.preventDefault();go(link.dataset.page);}
  const action=e.target.closest("[data-action]");
  if(action){e.preventDefault();handleAction(action.dataset.action,action.dataset.value||"");}
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));

function render(page="home"){
  if(page==="student-dashboard" && currentUser?.role!=="student") return go("login");
  if(page==="teacher-dashboard" && currentUser?.role!=="teacher") return go("login");
  const pages={home:homePage,classes:classesPage,batches:batchesPage,about:aboutPage,contact:contactPage,login:loginPage,
    "student-dashboard":studentDashboard,"teacher-dashboard":teacherDashboard};
  app.innerHTML=(pages[page]||homePage)();
}
function homePage(){return `
<section class="hero">
 <div><span class="eyebrow">ADMISSIONS OPEN · CLASSES 6–12</span>
 <h1>Learn Today,<br>Shine Tomorrow!</h1>
 <p>Build strong concepts with structured classes, study notes, video lectures and practice tests at Modern Coaching Centre.</p>
 <div class="actions"><button class="btn" data-page="classes">Explore Classes</button><button class="btn btn-secondary" data-page="login">Student / Teacher Login</button></div>
 </div><div class="hero-art" aria-label="Books and learning illustration">📚✏️</div>
</section>
<section class="section"><div class="section-head"><div><h2>Choose Your Class</h2><p>Learning support from Class 6 to Class 12.</p></div><a class="tag" href="#" data-page="classes">View all classes →</a></div>
 <div class="grid four">${classList.map(c=>`<a class="card class-card" href="#" data-action="open-class" data-value="${c}"><span class="class-number">Class ${c}</span><span class="small">Explore subjects and resources →</span></a>`).join("")}</div>
</section>
<section class="section"><div class="section-head"><div><h2>Everything You Need to Learn</h2><p>One place for your everyday study needs.</p></div></div>
 <div class="grid four">${[["📖","Study Notes","Chapter-wise learning material"],["🎬","Video Lectures","Learn at your own pace"],["📝","Online Tests","Practice and check understanding"],["🏆","Results","Track your learning progress"]].map(x=>`<div class="card"><div class="icon-card">${x[0]}</div><h3>${x[1]}</h3><p class="small">${x[2]}</p></div>`).join("")}</div>
</section>
<section class="card" style="background:#e0f1d8"><h2>Start your learning journey</h2><p>Choose your class, explore subjects and access learning resources.</p><button class="btn btn-secondary" data-page="login">Go to Login</button></section>`}
function classesPage(){return `<div class="page-title"><h2>Our Classes</h2><p>Select your class to see the available subjects. Classes 11 and 12 can include different streams; subjects shown here are configurable.</p></div><div class="grid four">${classList.map(c=>`<div class="card class-card"><span class="class-number">Class ${c}</span><span class="small">${Number(c)<=8?"Foundation":Number(c)<=10?"Secondary":"Senior Secondary"}</span><button class="btn btn-small" data-action="open-class" data-value="${c}">View Subjects</button></div>`).join("")}</div><div id="classDetails" class="section"></div>`}
function showClass(c){selectedClass=c;const target=document.getElementById("classDetails");if(!target){go("classes");return setTimeout(()=>showClass(c),0)}target.innerHTML=`<h2>Class ${c} Subjects</h2><div class="grid">${subjectsByClass[c].map(s=>`<div class="card"><h3>${s}</h3><p class="small">Notes · Lectures · Practice</p><button class="btn btn-small" data-action="subject" data-value="${c}|${s}">Open Subject</button></div>`).join("")}</div>`;target.scrollIntoView({behavior:"smooth"});}
function batchesPage(){return `<div class="page-title"><h2>Our Batches</h2><p>Example batch categories. Actual timings, fees and teachers can be added by the institute.</p></div><div class="grid">${[["Foundation Batch","Classes 6–8","Core concepts and regular practice"],["Secondary Batch","Classes 9–10","School syllabus and board preparation"],["Senior Secondary","Classes 11–12","Stream-based subject learning"]].map((b,i)=>`<div class="card"><span class="tag">Batch ${i+1}</span><h3>${b[0]}</h3><b>${b[1]}</b><p>${b[2]}</p><button class="btn btn-small" data-page="contact">Enquire Now</button></div>`).join("")}</div>`}
function aboutPage(){return `<div class="page-title"><h2>About Modern Coaching Centre</h2><p>Our goal is to make learning organised, understandable and accessible for students.</p></div><div class="grid two"><div class="card"><h3>Our Mission</h3><p>Support students with clear explanations, consistent practice and helpful learning resources.</p></div><div class="card"><h3>Our Learning Approach</h3><p>Class-wise subjects, chapter-wise resources, video learning and regular assessment.</p></div></div>`}
function contactPage(){return `<div class="page-title"><h2>Contact & Admission Enquiry</h2><p>Send an enquiry to the institute. Connect your own backend or form service to receive submissions.</p></div><form class="card form-card" id="enquiryForm"><div class="field"><label>Student name</label><input required name="name" placeholder="Enter student name"></div><div class="field"><label>Parent / Guardian name</label><input name="parent" placeholder="Enter parent name"></div><div class="field"><label>Mobile number</label><input required name="phone" inputmode="tel" pattern="[0-9+ -]{8,15}" placeholder="Enter mobile number"></div><div class="field"><label>Select class</label><select name="className">${classList.map(c=>`<option value="${c}">Class ${c}</option>`).join("")}</select></div><div class="field"><label>Message</label><textarea name="message" rows="3" placeholder="Your question"></textarea></div><button class="btn">Submit Enquiry</button><div id="formMessage"></div><p class="small">Demo only: this form does not send data to the institute.</p></form>`}
function loginPage(){return `<div class="page-title" style="text-align:center"><h2>Welcome Back!</h2><p>Choose the correct login type for your account.</p></div><div class="grid two"><form class="card form-card" id="studentLogin"><h3>🎓 Student Login</h3><div class="field"><label>Email ID</label><input type="email" name="email" required placeholder="student@example.com"></div><div class="field"><label>Password</label><input type="password" name="password" required placeholder="Password"></div><button class="btn" style="width:100%">Login as Student</button><div class="form-msg"></div></form><form class="card form-card" id="teacherLogin"><h3>👩‍🏫 Teacher Login</h3><div class="field"><label>Teacher Email ID</label><input type="email" name="email" required placeholder="teacher@example.com"></div><div class="field"><label>Password</label><input type="password" name="password" required placeholder="Password"></div><button class="btn btn-secondary" style="width:100%">Login as Teacher</button><div class="form-msg"></div><p class="small">Teacher accounts must be created by the institute administrator in a real system.</p></form></div><div class="notice"><b>Demo accounts:</b><br>Student: student@modern.com / Student123<br>Teacher: teacher@modern.com / Teacher123</div><p class="small">These sample credentials are for preview only. Do not use them for a live institute website.</p>`}
function studentDashboard(){const saved=JSON.parse(localStorage.getItem("mccResources")||"[]");return `<div class="dashboard-head"><span class="eyebrow">STUDENT DASHBOARD</span><h2>Hello, ${escapeHtml(currentUser.name)}! 👋</h2><p>Class ${currentUser.className||"10"} · Your learning space</p></div><div class="grid four"><div class="stat"><strong>07</strong><span class="small">Classes</span></div><div class="stat"><strong>${demoResources.length+saved.length}</strong><span class="small">Resources</span></div><div class="stat"><strong>00</strong><span class="small">Tests attempted</span></div><div class="stat"><strong>—</strong><span class="small">Progress</span></div></div><section class="section"><h2>My Learning</h2><div class="grid four"><div class="card"><h3>📚 Classes</h3><button class="btn btn-small" data-page="classes">Explore</button></div><div class="card"><h3>📖 Notes</h3><button class="btn btn-small" data-action="show-resources" data-value="Notes">Open</button></div><div class="card"><h3>🎬 Lectures</h3><button class="btn btn-small" data-action="show-resources" data-value="Video">Open</button></div><div class="card"><h3>📝 Tests</h3><button class="btn btn-small" data-action="show-resources" data-value="Test">Open</button></div></div><div id="resourceList" class="section"></div></section><button class="btn btn-yellow" data-action="logout">Logout</button>`}
function teacherDashboard(){const saved=JSON.parse(localStorage.getItem("mccResources")||"[]");return `<div class="dashboard-head"><span class="eyebrow">TEACHER DASHBOARD</span><h2>Welcome, ${escapeHtml(currentUser.name)}!</h2><p>Manage learning resources for your students.</p></div><div class="grid three"><div class="card"><div class="icon-card">📄</div><h3>Add Notes / PDF Link</h3><p class="small">Publish a PDF or document link.</p></div><div class="card"><div class="icon-card">🎥</div><h3>Add Video Lecture</h3><p class="small">Add a YouTube or hosted video URL.</p></div><div class="card"><div class="icon-card">📝</div><h3>Add Test</h3><p class="small">Publish a test information link.</p></div></div><form id="resourceForm" class="card section"><h3>Add Learning Resource</h3><div class="grid two"><div class="field"><label>Resource type</label><select name="type"><option>Notes</option><option>Video</option><option>Test</option></select></div><div class="field"><label>Class</label><select name="className">${classList.map(c=>`<option value="${c}">Class ${c}</option>`).join("")}</select></div><div class="field"><label>Subject</label><input name="subject" required placeholder="e.g. Mathematics"></div><div class="field"><label>Title</label><input name="title" required placeholder="Resource title"></div></div><div class="field"><label>Resource URL</label><input name="url" type="url" required placeholder="https://..."></div><button class="btn btn-secondary">Publish Resource</button><p class="small">Demo resources are saved only in this browser on this device.</p></form><section class="section"><h2>Published Resources (${saved.length})</h2><div id="teacherResources">${resourceMarkup(saved)}</div></section><button class="btn btn-yellow" data-action="logout">Logout</button>`}
function resourceMarkup(items){if(!items.length)return `<div class="empty">No resources added yet.</div>`;return items.map((r,i)=>`<div class="resource"><div class="list-row"><div><span class="tag">${escapeHtml(r.type)}</span><b>${escapeHtml(r.title)}</b><p class="small">Class ${escapeHtml(r.className)} · ${escapeHtml(r.subject)}</p><a href="${safeUrl(r.url)}" target="_blank" rel="noopener">Open resource ↗</a></div>${currentUser?.role==="teacher"?`<button class="btn btn-small" data-action="delete-resource" data-value="${i}">Delete</button>`:""}</div></div>`).join("")}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeUrl(url){try{const u=new URL(url);return ["http:","https:"].includes(u.protocol)?u.href:"#"}catch{return "#"}}

function handleAction(action,value){
 if(action==="open-class"){go("classes");setTimeout(()=>showClass(value),20);}
 if(action==="subject"){const [c,s]=value.split("|");app.querySelector("#classDetails").innerHTML=`<div class="card"><h2>Class ${escapeHtml(c)} · ${escapeHtml(s)}</h2><p>Choose a learning resource category.</p><div class="grid three"><div class="card"><h3>📖 Notes</h3><p>Chapter-wise notes and PDFs.</p></div><div class="card"><h3>🎬 Lectures</h3><p>Recorded video lessons.</p></div><div class="card"><h3>📝 Practice</h3><p>Questions and tests.</p></div></div><button class="btn btn-yellow" data-page="login">Login to access learning area</button></div>`;}
 if(action==="logout"){currentUser=null;go("home");}
 if(action==="show-resources"){const saved=JSON.parse(localStorage.getItem("mccResources")||"[]");const all=[...demoResources,...saved].filter(r=>r.type===value);const target=document.getElementById("resourceList");target.innerHTML=`<h3>${value}</h3>${resourceMarkup(all)}`;}
 if(action==="delete-resource"){if(currentUser?.role!=="teacher")return;const arr=JSON.parse(localStorage.getItem("mccResources")||"[]");arr.splice(Number(value),1);localStorage.setItem("mccResources",JSON.stringify(arr));go("teacher-dashboard");}
}
document.addEventListener("submit",e=>{
 if(e.target.id==="studentLogin"||e.target.id==="teacherLogin"){
  e.preventDefault();const data=new FormData(e.target);const email=String(data.get("email")).toLowerCase().trim();const password=data.get("password");const requiredRole=e.target.id==="studentLogin"?"student":"teacher";
  const user=accounts.find(a=>a.email===email&&a.password===password);
  const msg=e.target.querySelector(".form-msg");
  if(!user){msg.innerHTML='<div class="error">Email or password is incorrect.</div>';return;}
  if(user.role!==requiredRole){msg.innerHTML=`<div class="error">Access denied. This account is registered as ${user.role}. Please use the correct login page.</div>`;return;}
  currentUser=user;go(user.role==="teacher"?"teacher-dashboard":"student-dashboard");
 }
 if(e.target.id==="resourceForm"){
  e.preventDefault();if(currentUser?.role!=="teacher")return;
  const d=Object.fromEntries(new FormData(e.target).entries());if(!safeUrl(d.url)||safeUrl(d.url)==="#"){alert("Please enter a valid http/https URL.");return;}
  const arr=JSON.parse(localStorage.getItem("mccResources")||"[]");arr.push(d);localStorage.setItem("mccResources",JSON.stringify(arr));go("teacher-dashboard");
 }
 if(e.target.id==="enquiryForm"){e.preventDefault();document.getElementById("formMessage").innerHTML='<div class="success">Thank you! This demo form is ready to be connected to a backend.</div>';e.target.reset();}
});
render("home");
