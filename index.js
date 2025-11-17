document.addEventListener("DOMContentLoaded", () => {
  const loginBox = document.getElementById("loginBox");
  const signupBox = document.getElementById("signupBox");
  const goSignup = document.getElementById("goSignup");
  const goLogin = document.getElementById("goLogin");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  // Switch to Signup
  goSignup.addEventListener("click", (e) => {
    e.preventDefault();
    loginBox.classList.add("hidden");
    signupBox.classList.remove("hidden");
  });

  // Switch to Login
  goLogin.addEventListener("click", (e) => {
    e.preventDefault();
    signupBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
  });

  // Handle login
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
      alert("Please enter both username and password!");
      return;
    }

    // Check stored users
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser.username === username && storedUser.password === password) {
      alert(`Welcome back, ${username}!`);
      window.location.href = "home.html";
    } else {
      alert("Invalid username or password!");
    }
  });

  // Handle signup
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newUsername = document.getElementById("newUsername").value.trim();
    const email = document.getElementById("email").value.trim();
    const newPassword = document.getElementById("newPassword").value.trim();

    if (!newUsername || !email || !newPassword) {
      alert("Please fill all fields!");
      return;
    }

    const user = { username: newUsername, email, password: newPassword };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully! Please login.");
    signupBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
  });
});
