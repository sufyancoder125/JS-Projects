document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const user = {
    firstname: firstname.value,
    lastname: lastname.value,
    email: email.value,
    password: password.value,
    day: day.value,
    month: month.value,
    year: year.value,
    gender: document.querySelector('input[name="gender"]:checked')?.value
  };

  // basic validation
  if (
    !user.firstname ||
    !user.lastname ||
    !user.email ||
    !user.password ||
    !user.day ||
    !user.month ||
    !user.year ||
    !user.gender
  ) {
    alert("All fields are required");
    return;
  }

  const existingUser = JSON.parse(localStorage.getItem("user"));

  if (existingUser && existingUser.email === user.email) {
    alert("Account already exists. Please login.");
    window.location.href = "../login/login.html";
    return;
  }

  // ✅ register user
  localStorage.setItem("user", JSON.stringify(user));

  // ❌ auto login nahi — login page pe bhejo
  window.location.href = "../login/login.html";
});
