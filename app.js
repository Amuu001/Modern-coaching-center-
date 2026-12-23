
const SUPABASE_URL = "https://irvejzwvfieuazephota.supabase.co";
const SUPABASE_KEY = "sb_publishable_PDIvp5eKO95byJ6wJLT4Mw_brE5DTNz";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const app = document.getElementById("app");

let currentTab = "login";
let currentProfile = null;

function showMessage(message) {
  const box = document.getElementById("message");
  if (box) box.textContent = message;
}

function renderAuth(tab = "login") {
  currentTab = tab;

  app.innerHTML = `
    <section class="auth-screen">
      <div class="decor decor-one">📚</div>
      <div class="decor decor-two">🎓</div>

      <div class="auth-card">
        <div class="brand">
          <div class="brand-logo">M</div>
          <h1>Modern Coaching Centre</h1>
          <p>Learn Today, Shine Tomorrow!</p>
        </div>

        <div class="tabs">
          <button class="${tab === "login" ? "active" : ""}"
            onclick="renderAuth('login')">Login</button>
          <button class="${tab === "register" ? "active" : ""}"
            onclick="renderAuth('register')">Register</button>
        </div>

        <div id="message" class="message" hidden></div>

        ${tab === "login" ? `
          <div class="form-title">
            <h2>Welcome Back!</h2>
            <p>Login to your account</p>
          </div>

          <form id="loginForm">
            <div class="field">
              <label>Email Address</label>
              <input type="email" id="loginEmail"
                placeholder="Enter your email" required>
            </div>

            <div class="field">
              <label>Password</label>
              <input type="password" id="loginPassword"
                placeholder="Enter your password" required>
            </div>

            <button class="primary-btn" type="submit">
              Login to Account
            </button>
          </form>

          <p class="switch-text">
            Don't have an account?
            <button onclick="renderAuth('register')">Register Now</button>
          </p>
        ` : `
          <div class="form-title">
            <h2>Create Student Account</h2>
            <p>Register to join our coaching centre</p>
          </div>

          <form id="registerForm">
            <div class="field">
              <label>Full Name</label>
              <input id="fullName" placeholder="Enter full name" required>
            </div>

            <div class="field">
              <label>Email Address</label>
              <input type="email" id="registerEmail"
                placeholder="Enter email" required>
            </div>

            <div class="field">
              <label>Mobile Number</label>
              <input type="tel" id="mobile"
                placeholder="Enter mobile number">
            </div>

            <div class="field">
              <label>Class</label>
              <select id="classLevel" required>
                <option value="">Select Class</option>
                ${[6,7,8,9,10,11,12].map(n =>
                  `<option value="${n}">Class ${n}</option>`
                ).join("")}
              </select>
            </div>

            <div class="field">
              <label>Password</label>
              <input type="password" id="registerPassword"
                placeholder="Create password" required minlength="6">
            </div>

            <button class="primary-btn" type="submit">
              Create Student Account
            </button>
          </form>

          <p class="switch-text">
            Already registered?
            <button onclick="renderAuth('login')">Login</button>
          </p>
        `}

        <p class="switch-text">
          Teacher and Admin accounts are created by the institute.
        </p>
      </div>
    </section>
  `;

  const loginForm = document.getElementById("loginForm");
  if (loginForm) loginForm.addEventListener("submit", loginUser);

  const registerForm = document.getElementById("registerForm");
  if (registerForm) registerForm.addEventListener("submit", registerUser);
}

async function registerUser(event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const classLevel = document.getElementById("classLevel").value;
  const password = document.getElementById("registerPassword").value;

  const { error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        mobile,
        class_level: classLevel
      }
    }
  });

  if (error) {
    showMessage(error.message);
    return;
  }

  showMessage("Registration submitted! Please wait for Admin approval. Check your email if verification is enabled.");
}

async function loginUser(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    showMessage(error.message);
    return;
  }

  const { data: profile, error: profileError } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("id", data.user.id)
    .single();

  if (profileError || !profile) {
    await supabaseClient.auth.signOut();
    showMessage("Profile not found. Please contact Admin.");
    return;
  }

  if (profile.status !== "approved") {
    await supabaseClient.auth.signOut();
    showMessage("Your account is waiting for Admin approval.");
    return;
  }

  currentProfile = profile;
  renderDashboard(profile);
}

function renderDashboard(profile) {
  if (profile.role === "admin") {
    renderAdminDashboard();
    return;
  }

  app.innerHTML = `
    <section class="dashboard">
      <div class="dashboard-header">
        <div>
          <h1>Welcome, ${escapeHTML(profile.full_name)}</h1>
          <p>${profile.role.toUpperCase()} Dashboard</p>
        </div>
        <button class="secondary" onclick="logoutUser()">Logout</button>
      </div>

      <div class="dashboard-card">
        <h2>Modern Coaching Centre</h2>
        <p>Your account is active.</p>
        <p>Name: ${escapeHTML(profile.full_name)}</p>
        <p>Class: ${escapeHTML(profile.class_level || "Not specified")}</p>
        <p>Role: ${escapeHTML(profile.role)}</p>
      </div>

      <div class="dashboard-card">
        <h3>Study Materials</h3>
        <p>Study materials and learning resources will appear here.</p>
      </div>

      <div class="dashboard-card">
        <h3>Video Lectures</h3>
        <p>Video lectures will appear here.</p>
      </div>

      <div class="dashboard-card">
        <h3>Online Tests</h3>
        <p>Online tests will appear here.</p>
      </div>
    </section>
  `;
}

async function renderAdminDashboard() {
  app.innerHTML = `
    <section class="dashboard">
      <div class="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Modern Coaching Centre</p>
        </div>
        <button class="secondary" onclick="logoutUser()">Logout</button>
      </div>
      <div class="dashboard-card">
        <h2>Student Account Requests</h2>
        <div id="studentList">Loading students...</div>
      </div>
    </section>
  `;

  const { data, error } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("role", "student")
    .order("created_at", { ascending: false });

  const list = document.getElementById("studentList");

  if (error) {
    list.textContent = "Unable to load student list: " + error.message;
    return;
  }

  if (!data || data.length === 0) {
    list.textContent = "No student registrations found.";
    return;
  }

  list.innerHTML = data.map(student => `
    <div class="student-row">
      <div>
        <b>${escapeHTML(student.full_name)}</b>
        <p>${escapeHTML(student.status)} | Class ${escapeHTML(student.class_level || "-")}</p>
      </div>
      <div>
        ${student.status !== "approved" ? `
          <button onclick="changeStatus('${student.id}','approved')">Approve</button>
        ` : ""}
        ${student.status !== "rejected" ? `
          <button class="reject" onclick="changeStatus('${student.id}','rejected')">Reject</button>
        ` : ""}
      </div>
    </div>
  `).join("");
}

async function changeStatus(userId, status) {
  const { error } = await supabaseClient.rpc(
    "admin_set_student_status",
    {
      target_user_id: userId,
      new_status: status
    }
  );

  if (error) {
    alert("Unable to update status: " + error.message);
    return;
  }

  renderAdminDashboard();
}

async function logoutUser() {
  await supabaseClient.auth.signOut();
  currentProfile = null;
  renderAuth("login");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

async function startApp() {
  const { data } = await supabaseClient.auth.getSession();

  if (data.session) {
    const { data: profile } = await supabaseClient
      .from("profiles")
      .select("*")
      .eq("id", data.session.user.id)
      .single();

    if (profile && profile.status === "approved") {
      currentProfile = profile;
      renderDashboard(profile);
      return;
    }

    await supabaseClient.auth.signOut();
  }

  renderAuth("login");
}

startApp();
