// ===============================
// 1. Console Usage
// ===============================
console.log("Website loaded successfully");

// ===============================
// 2. Dynamic Text Update
// ===============================
const mainHeading = document.querySelector("h1");

window.addEventListener("load", () => {
  mainHeading.textContent = "Welcome to Sunny Side Bistro 🍽️";
  console.log("Heading updated on page load");
});

// ===============================
// 3. Button Interaction
// ===============================
const changeTextBtn = document.querySelector("#changeTextBtn");

if (changeTextBtn) {
  changeTextBtn.addEventListener("click", () => {
    const paragraph = document.querySelector("p");
    paragraph.textContent = "GREAT FLAVORS ,BETTER TASTE 🎉";
    console.log("Button clicked and text changed");
  });
}

// ===============================
// 4. Dark/Light Mode Toggle
// ===============================
const themeToggle = document.querySelector("#themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Save preference (BONUS)
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }

    console.log("Theme toggled");
  });
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

// ===============================
// 5. Interactive Navigation (Dropdown)
// ===============================
const menuItem = document.querySelector("nav ul li:nth-child(2)");

if (menuItem) {
  const dropdown = document.createElement("ul");
  dropdown.innerHTML = `
    <li><a href="#">Breakfast</a></li>
    <li><a href="#">Lunch</a></li>
    <li><a href="#">Dinner</a></li>
  `;
  dropdown.classList.add("dropdown");
  menuItem.appendChild(dropdown);

  menuItem.addEventListener("mouseover", () => {
    dropdown.style.display = "block";
  });

  menuItem.addEventListener("mouseout", () => {
    dropdown.style.display = "none";
  });
}

// ===============================
// 6. Form Handling (VERY IMPORTANT)
// ===============================
const form = document.querySelector("#contactForm");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#formMessage");

    if (name === "" || email === "") {
      message.textContent = "Please fill in all fields ❗";
      console.log("Form validation failed");
    } else {
      message.textContent = "Message sent successfully ✅";
      console.log("Form submitted:", name, email);
      form.reset();
    }
  });
}