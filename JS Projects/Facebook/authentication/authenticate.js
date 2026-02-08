// authenticate.js
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

// agar user already login hai to login / register page skip
if (
  loggedInUser &&
  (window.location.pathname.includes("login") ||
   window.location.pathname.includes("register"))
) {
  window.location.href = "../dashborad/index.html";
}
