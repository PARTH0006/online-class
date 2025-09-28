
function loginUser(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;

  localStorage.setItem("username", username);
  localStorage.setItem("email", email);
  localStorage.setItem("rewards", 3);
  localStorage.setItem("certificates", 2);

  alert("Login successful!");
  window.location.href = "profile.html";
}

function loadProfile() {
  const username = localStorage.getItem("username") || "Guest";
  const email = localStorage.getItem("email") || "Not logged in";
  const rewards = localStorage.getItem("rewards") || 0;
  const certificates = localStorage.getItem("certificates") || 0;

  document.getElementById("profileName").innerText = username;
  document.getElementById("profileEmail").innerText = email;
  document.getElementById("rewardCount").innerText = rewards;
  document.getElementById("certificateCount").innerText = certificates;
}

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, i) => {
    card.style.opacity = "0";
    setTimeout(() => {
      card.style.transition = "opacity 1s";
      card.style.opacity = "1";
    }, i * 200);
  });
});
