// Wait for page load
document.addEventListener("DOMContentLoaded", () => {

  // Fade-in effect
  const elements = document.querySelectorAll(".fade-in");

  const showOnLoad = () => {
    elements.forEach(el => {
      el.classList.add("show");
    });
  };

  showOnLoad();

  // Login form handling
  const form = document.getElementById("loginForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Simple validation
    if (email === "" || password === "") {
      alert("Please fill in all fields");
      return;
    }

    // Fake login success (for now)
    alert("Login successful!\nEmail: " + email);

    // You can replace this with real backend later
  });

});