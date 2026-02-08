document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please signup first");
    return;
  }

  if (user.email === email && user.password === password) {
    // ✅ login session save
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    // dashboard redirect
    window.location.href = "../dashboard/index.html";
  } else {
    alert("Invalid email or password");
  }
});
