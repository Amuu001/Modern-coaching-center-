
/* =========================================
   MODERN COACHING CENTRE
   Supabase Authentication
========================================= */

/* SUPABASE CONFIGURATION */

const SUPABASE_URL =
  "https://irvejzwvfieuazephota.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_PDIvp5eKO95byJ6wJLT4Mw_brE5DTNz";

let supabaseClient = null;
let currentUser = null;
let currentProfile = null;

const app = document.getElementById("app");

const classList = ["6", "7", "8", "9", "10", "11", "12"];

const subjectsByClass = {
  "6": ["Mathematics", "Science", "English", "Hindi", "Social Science"],
  "7": ["Mathematics", "Science", "English", "Hindi", "Social Science"],
  "8": ["Mathematics", "Science", "English", "Hindi", "Social Science"],
  "9": ["Mathematics", "Science", "English", "Hindi", "Social Science"],
  "10": ["Mathematics", "Science", "English", "Hindi", "Social Science"],
  "11": ["Physics", "Chemistry", "Mathematics", "Biology", "English"],
  "12": ["Physics", "Chemistry", "Mathematics", "Biology", "English"]
};

let authMode = "login";

/* INITIALIZATION */

function initializeSupabase() {
  if (!window.supabase) {
    app.innerHTML = `
      <div class="card form-card">
        <h2>Connection Error</h2>
        <p>Supabase library could not load. Please check your internet connection.</p>
      </div>`;
    return false;
  }

  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

  return true;
}

/* COMMON HELPERS */

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function showMessage(message, type = "error") {
  const box = document.getElementById("messageBox");
  if (!box) return;

  box.className = type;
  box.textContent = message;
}

function loadingButton(button, loading, originalText) {
  if (!button) return;

  button.disabled = loading;
  button.textContent = loading ? "Please wait..." : originalText;
}

/* NAVIGATION */

function bindNavigation() {
  document.querySelectorAll("[data-page]").forEach(element => {
    element.onclick = event => {
      event.preventDefault();

      const page = element.dataset.page;

      if (page === "login") authMode = "login";

      navigate(page);
    };
  });

  const menu = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  if (menu && nav) {
    menu.onclick = () => nav.classList.toggle("open");
  }
}

function navigate(page) {
  if (page === "dashboard") {
    dashboardPage();
  } else {
    render(page);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function render(page = "home") {
  if (!app) return;

  switch (page) {
    case "home":
      homePage();
      break;
    case "classes":
      classesPage();
      break;
    case "batches":
      batchesPage();
      break;
    case "about":
      aboutPage();
      break;
    case "contact":
      contactPage();
      break;
    case "login":
      loginPage();
      break;
    default:
      homePage();
  }

  bindNavigation();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* HOME PAGE */

function homePage() {
  app.innerHTML = `
    <section class="hero">
      <div>
        <span class="eyebrow">WELCOME TO MODERN COACHING CENTRE</span>

        <h1>Learn Today,<br>Shine Tomorrow!</h1>

        <p>
          Quality education, expert guidance and smart learning
          for students from Class 6 to 12.
        </p>

        <div class="actions">
          <button class="btn" data-page="classes">Explore Classes</button>
          <button class="btn btn-secondary" id="homeLogin">Student Login</button>
        </div>
      </div>

      <div class="hero-art">📚🎓</div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>Our Classes</h2>
          <p>Choose your learning journey.</p>
        </div>
      </div>

      <div class="grid four">
        ${classList.map(c => `
          <div class="card class-card">
            <div class="class-number">Class ${c}</div>
            <p>Learn and grow with expert guidance.</p>
            <button class="btn btn-small" data-page="classes">Explore</button>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="section">
      <h2>Why Choose Us?</h2>

      <div class="grid">
        <div class="card">
          <div class="icon-card">👨‍🏫</div>
          <h3>Expert Teachers</h3>
          <p>Learn from dedicated teaching professionals.</p>
        </div>

        <div class="card">
          <div class="icon-card">📖</div>
          <h3>Study Materials</h3>
          <p>Access learning resources and notes.</p>
        </div>

        <div class="card">
          <div class="icon-card">📝</div>
          <h3>Online Tests</h3>
          <p>Practice and improve your learning.</p>
        </div>
      </div>
    </section>

    <section class="section card">
      <h2>Start Your Learning Journey</h2>
      <p>Create your student account to get started.</p>
      <button class="btn" id="registerHome">Register Now</button>
    </section>
  `;

  document.getElementById("homeLogin").onclick = () => {
    authMode = "login";
    loginPage();
  };

  document.getElementById("registerHome").onclick = () => {
    authMode = "register";
    loginPage();
  };

  bindNavigation();
}

/* CLASSES */

function classesPage() {
  app.innerHTML = `
    <div class="page-title">
      <h2>Our Classes</h2>
      <p>Learning support from Class 6 to Class 12.</p>
    </div>

    <div class="grid four">
      ${classList.map(c => `
        <div class="card class-card">
          <div class="class-number">Class ${c}</div>
          <div>
            ${subjectsByClass[c].map(s =>
              `<span class="tag">${escapeHtml(s)}</span>`
            ).join("")}
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

/* BATCHES */

function batchesPage() {
  app.innerHTML = `
    <div class="page-title">
      <h2>Our Batches</h2>
      <p>Batch information will be updated by the coaching administration.</p>
    </div>

    <div class="card">
      <h3>Classes 6–12</h3>
      <p>Contact the institute for batch timing and admission details.</p>
      <button class="btn" data-page="contact">Contact Us</button>
    </div>
  `;
}

/* ABOUT */

function aboutPage() {
  app.innerHTML = `
    <div class="page-title">
      <h2>About Modern Coaching Centre</h2>
      <p>Learn Today, Shine Tomorrow!</p>
    </div>

    <div class="card">
      <h3>Our Mission</h3>
      <p>
        Our aim is to provide quality education, supportive learning
        resources and a positive environment for students.
      </p>
    </div>
  `;
}

/* CONTACT */

function contactPage() {
  app.innerHTML = `
    <div class="page-title">
      <h2>Contact Us</h2>
      <p>For admission and batch enquiries, contact our institute.</p>
    </div>

    <div class="card">
      <h3>Modern Coaching Centre</h3>
      <p>Classes 6 to 12</p>
      <p>Learn Today, Shine Tomorrow!</p>
    </div>
  `;
}

/* LOGIN AND REGISTRATION */

function loginPage() {
  app.innerHTML = `
    <section class="auth-section">
      <div class="auth-card">

        <div class="auth-logo">M</div>

        <h2>Welcome Back!</h2>
        <p>Modern Coaching Centre</p>

        <div class="auth-tabs">
          <button id="loginTab"
            class="${authMode === "login" ? "active" : ""}">
            Login
          </button>

          <button id="registerTab"
            class="${authMode === "register" ? "active" : ""}">
            Register
          </button>
        </div>

        <div id="messageBox"></div>

        <form id="loginForm"
          style="display:${authMode === "login" ? "block" : "none"}">

          <div class="field">
            <label>Email Address</label>
            <input type="email" id="loginEmail" required
              autocomplete="email" placeholder="Enter your email">
          </div>

          <div class="field">
            <label>Password</label>
            <input type="password" id="loginPassword" required
              autocomplete="current-password" placeholder="Enter password">
          </div>

          <button class="btn" id="loginButton" type="submit">
            Login to Account
          </button>
        </form>

        <form id="registerForm"
          style="display:${authMode === "register" ? "block" : "none"}">

          <div class="field">
            <label>Full Name</label>
            <input type="text" id="regName" required maxlength="100"
              placeholder="Enter full name">
          </div>

          <div class="field">
            <label>Email Address</label>
            <input type="email" id="regEmail" required
              autocomplete="email" placeholder="Enter email">
          </div>

          <div class="field">
            <label>Mobile Number (Optional)</label>
            <input type="tel" id="regMobile" maxlength="20"
              placeholder="Enter mobile number">
          </div>

          <div class="field">
            <label>Select Class</label>
            <select id="regClass" required>
              <option value="">Choose Class</option>
              ${classList.map(c =>
                `<option value="${c}">Class ${c}</option>`
              ).join("")}
            </select>
          </div>

          <div class="field">
            <label>Password</label>
            <input type="password" id="regPassword" required minlength="8"
              autocomplete="new-password" placeholder="Minimum 8 characters">
          </div>

          <div class="field">
            <label>Confirm Password</label>
            <input type="password" id="regConfirm" required minlength="8"
              autocomplete="new-password" placeholder="Confirm password">
          </div>

          <button class="btn" id="registerButton" type="submit">
            Create Student Account
          </button>

          <p class="auth-note">
            New accounts require Admin approval before dashboard access.
          </p>
        </form>

        <p class="auth-note">
          Teacher and Admin accounts are created by the institute.
        </p>

      </div>
    </section>
  `;

  document.getElementById("loginTab").onclick = () => {
    authMode = "login";
    loginPage();
  };

  document.getElementById("registerTab").onclick = () => {
    authMode = "register";
    loginPage();
  };

  document.getElementById("loginForm").onsubmit = loginHandler;
  document.getElementById("registerForm").onsubmit = registerHandler;
}

/* STUDENT REGISTRATION */

async function registerHandler(event) {
  event.preventDefault();

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const mobile = document.getElementById("regMobile").value.trim();
  const classLevel = document.getElementById("regClass").value;
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;

  const button = document.getElementById("registerButton");

  if (password.length < 8) {
    showMessage("Password must contain at least 8 characters.");
    return;
  }

  if (password !== confirm) {
    showMessage("Passwords do not match.");
    return;
  }

  loadingButton(button, true, "Create Student Account");

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name,
        mobile,
        class_level: classLevel
      }
    }
  });

  loadingButton(button, false, "Create Student Account");

  if (error) {
    showMessage(error.message);
    return;
  }

  if (data.session) {
    await supabaseClient.auth.signOut();
  }

  document.getElementById("registerForm").reset();

  showMessage(
    "Registration submitted! Your account is pending Admin approval. If email confirmation is enabled, verify your email first.",
    "success"
  );
}

/* LOGIN */

async function loginHandler(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const button = document.getElementById("loginButton");

  loadingButton(button, true, "Login to Account");

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  loadingButton(button, false, "Login to Account");

  if (error) {
    showMessage(error.message);
    return;
  }

  await loadUserProfile(data.user);
}

/* LOAD PROFILE */

async function loadUserProfile(user) {
  const { data: profile, error } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error || !profile) {
    await supabaseClient.auth.signOut();

    currentUser = null;
    currentProfile = null;

    authMode = "login";
    loginPage();

    showMessage("Profile not found. Please contact the administrator.");
    return;
  }

  if (profile.status !== "approved") {
    await supabaseClient.auth.signOut();

    currentUser = null;
    currentProfile = null;

    authMode = "login";
    loginPage();

    showMessage(
      profile.status === "rejected"
        ? "Your account has been rejected. Please contact the institute."
        : "Your account is pending Admin approval."
    );

    return;
  }

  currentUser = user;
  currentProfile = profile;

  dashboardPage();
}

/* DASHBOARD ROUTER */

function dashboardPage() {
  if (!currentUser || !currentProfile) {
    loginPage();
    return;
  }

  if (currentProfile.role === "admin") {
    adminDashboard();
  } else if (currentProfile.role === "teacher") {
    teacherDashboard();
  } else {
    studentDashboard();
  }
}

/* STUDENT DASHBOARD */

function studentDashboard() {
  app.innerHTML = `
    <div class="dashboard-head">
      <h2>Welcome, ${escapeHtml(currentProfile.full_name)}</h2>
      <p>Student Dashboard</p>
      <span class="tag">Class ${escapeHtml(currentProfile.class_level || "Not set")}</span>
      <span class="tag">Approved Account</span>
    </div>

    <div class="grid">
      <div class="card">
        <div class="icon-card">📚</div>
        <h3>My Subjects</h3>
        <p>Your class learning subjects.</p>
      </div>

      <div class="card">
        <div class="icon-card">📝</div>
        <h3>Online Tests</h3>
        <p>Test resources will appear here.</p>
      </div>

      <div class="card">
        <div class="icon-card">📖</div>
        <h3>Study Materials</h3>
        <p>Study notes and resources will appear here.</p>
      </div>
    </div>

    <section class="section card">
      <h3>My Profile</h3>
      <p>Name: ${escapeHtml(currentProfile.full_name)}</p>
      <p>Email: ${escapeHtml(currentUser.email)}</p>
      <p>Class: ${escapeHtml(currentProfile.class_level || "Not set")}</p>
    </section>

    <button class="btn" id="logoutButton">Logout</button>
  `;

  document.getElementById("logoutButton").onclick = logout;
}

/* TEACHER DASHBOARD */

function teacherDashboard() {
  app.innerHTML = `
    <div class="dashboard-head">
      <h2>Welcome, ${escapeHtml(currentProfile.full_name)}</h2>
      <p>Teacher Dashboard</p>
      <span class="tag">Approved Teacher</span>
    </div>

    <div class="grid">
      <div class="card">
        <div class="icon-card">📚</div>
        <h3>Study Materials</h3>
        <p>Teacher resources section.</p>
      </div>

      <div class="card">
        <div class="icon-card">🎥</div>
        <h3>Video Lectures</h3>
        <p>Video management will be connected next.</p>
      </div>

      <div class="card">
        <div class="icon-card">📝</div>
        <h3>Online Tests</h3>
        <p>Test management will be connected next.</p>
      </div>
    </div>

    <section class="section card">
      <h3>Teacher Information</h3>
      <p>Name: ${escapeHtml(currentProfile.full_name)}</p>
      <p>Email: ${escapeHtml(currentUser.email)}</p>
    </section>

    <button class="btn" id="logoutButton">Logout</button>
  `;

  document.getElementById("logoutButton").onclick = logout;
}

/* ADMIN DASHBOARD */

async function adminDashboard() {
  app.innerHTML = `
    <div class="dashboard-head">
      <h2>Welcome, ${escapeHtml(currentProfile.full_name)}</h2>
      <p>Administrator Dashboard</p>
      <span class="tag">Approved Admin</span>
    </div>

    <div class="card section">
      <h3>Student Account Requests</h3>
      <p>Review registration requests and approve or reject students.</p>
      <div id="adminUsers">Loading student requests...</div>
    </div>

    <button class="btn" id="logoutButton">Logout</button>
  `;

  document.getElementById("logoutButton").onclick = logout;

  await loadAdminUsers();
}

/* ADMIN: LOAD STUDENTS */

async function loadAdminUsers() {
  const target = document.getElementById("adminUsers");
  if (!target) return;

  const { data, error } = await supabaseClient
    .from("profiles")
    .select("id, full_name, mobile, class_level, role, status, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    target.innerHTML = `
      <div class="error">
        Unable to load accounts: ${escapeHtml(error.message)}
      </div>`;
    return;
  }

  const students = (data || []).filter(user => user.role === "student");

  if (!students.length) {
    target.innerHTML = `<div class="empty">No student accounts found.</div>`;
    return;
  }

  target.innerHTML = students.map(user => `
    <div class="resource">
      <h3>${escapeHtml(user.full_name)}</h3>
      <p>Class: ${escapeHtml(user.class_level || "Not set")}</p>
      <p>Mobile: ${escapeHtml(user.mobile || "Not provided")}</p>
      <p>Status: <b>${escapeHtml(user.status)}</b></p>

      ${user.status === "pending" ? `
        <div class="actions">
          <button class="btn btn-small approveUser"
            data-id="${escapeHtml(user.id)}"
            data-status="approved">
            Approve
          </button>

          <button class="btn btn-small btn-yellow approveUser"
            data-id="${escapeHtml(user.id)}"
            data-status="rejected">
            Reject
          </button>
        </div>
      ` : ""}
    </div>
  `).join("");

  target.querySelectorAll(".approveUser").forEach(button => {
    button.onclick = async () => {
      const userId = button.dataset.id;
      const status = button.dataset.status;

      if (!confirm(`Are you sure you want to ${status} this student?`)) {
        return;
      }

      button.disabled = true;

      const { data, error } = await supabaseClient.rpc(
        "admin_set_student_status",
        {
          target_user_id: userId,
          new_status: status
        }
      );

      if (error) {
        alert("Could not update account: " + error.message);
        button.disabled = false;
        return;
      }

      if (!data) {
        alert("No student account was updated.");
        button.disabled = false;
        return;
      }

      alert("Student account " + status + " successfully.");
      await loadAdminUsers();
    };
  });
}

/* LOGOUT */

async function logout() {
  const { error } = await supabaseClient.auth.signOut();

  currentUser = null;
  currentProfile = null;

  if (error) {
    alert("Logout error: " + error.message);
    return;
  }

  authMode = "login";
  loginPage();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* START APPLICATION */

async function startApp() {
  if (!initializeSupabase()) return;

  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    app.innerHTML = `
      <div class="error">Unable to check login session. Please refresh.</div>`;
    return;
  }

  if (data.session) {
    await loadUserProfile(data.session.user);
  } else {
    render("home");
  }

  supabaseClient.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
      currentUser = null;
      currentProfile = null;
    }
  });
}

startApp();
