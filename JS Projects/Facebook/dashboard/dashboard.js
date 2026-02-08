// 🔐 DASHBOARD GUARD
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!loggedInUser) {
  window.location.href = "../authentication/login.html";
}

// 🔓 LOGOUT
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "../authentication/login.html";
}

// ================= STORIES =================

const stories = [
  {
    fullName: "Emma Johnson",
    profilePic: "https://i.pravatar.cc/150?img=1",
    storyFile: "https://picsum.photos/400/700?random=1",
  },
  {
    fullName: "Liam Carter",
    profilePic: "https://i.pravatar.cc/150?img=2",
    storyFile: "https://picsum.photos/400/700?random=2",
  },
  {
    fullName: "Sophia Martinez",
    profilePic: "https://i.pravatar.cc/150?img=3",
    storyFile: "https://picsum.photos/400/700?random=3",
  },
  {
    fullName: "Noah Williams",
    profilePic: "https://i.pravatar.cc/150?img=4",
    storyFile: "https://picsum.photos/400/700?random=4",
  },
  {
    fullName: "Ava Brown",
    profilePic: "https://i.pravatar.cc/150?img=5",
    storyFile: "https://picsum.photos/400/700?random=5",
  },
];

const storyContainer = document.getElementById("story-container");

function createStoryHTML() {
  storyContainer.innerHTML = "";

  stories.forEach(story => {
    storyContainer.innerHTML += `
      <div class="story" style="background-image: url(${story.storyFile});">
        <div class="profile-pic">
          <img src="${story.profilePic}" alt="">
        </div>
        <div class="story-content">
          <p>${story.fullName}</p>
        </div>
      </div>
    `;
  });
}

createStoryHTML();
