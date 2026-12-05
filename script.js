// ---------- 1. Passport photo ----------
var photo = document.getElementById("profilePhoto");
var placeholder = document.getElementById("photoPlaceholder");
var photoInput = document.getElementById("photoInput");

// When a picture loads, show it and hide the placeholder
photo.addEventListener("load", function () {
  photo.style.display = "block";
  placeholder.style.display = "none";
});

// If there is no picture, show the placeholder
photo.addEventListener("error", function () {
  photo.style.display = "none";
  placeholder.style.display = "block";
});

// Use a photo saved earlier in this browser, otherwise use photo.jpg
var savedPhoto = localStorage.getItem("portfolioPhoto");
if (savedPhoto) {
  photo.src = savedPhoto;
} else {
  photo.src = "photo.jpg";
}

// When a file is chosen, show it right away and save it in this browser
photoInput.addEventListener("change", function () {
  var file = photoInput.files[0];
  if (!file) {
    return;
  }

  var reader = new FileReader();
  reader.onload = function () {
    photo.src = reader.result;
    try {
      localStorage.setItem("portfolioPhoto", reader.result);
    } catch (error) {
      alert("The photo is too big to save. Try a smaller picture.");
    }
  };
  reader.readAsDataURL(file);
});


// ---------- 2. Eye buttons (show and hide images) ----------
var eyeButtons = document.querySelectorAll(".eye-btn");

eyeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // The image box is inside the same item as the button
    var item = button.closest(".item");
    var imageBox = item.querySelector(".item-image");
    var icon = button.querySelector("i");

    imageBox.classList.toggle("show");
    button.classList.toggle("open");

    if (imageBox.classList.contains("show")) {
      icon.className = "fa-solid fa-eye-slash";
      button.setAttribute("aria-expanded", "true");
    } else {
      icon.className = "fa-solid fa-eye";
      button.setAttribute("aria-expanded", "false");
    }
  });
});


// ---------- 3. Dark mode ----------
var themeToggle = document.getElementById("themeToggle");
var themeText = document.getElementById("themeText");

function setTheme(isDark) {
  if (isDark) {
    document.body.classList.add("dark");
    themeToggle.querySelector("i").className = "fa-solid fa-sun";
    themeText.textContent = "Light mode";
  } else {
    document.body.classList.remove("dark");
    themeToggle.querySelector("i").className = "fa-solid fa-moon";
    themeText.textContent = "Dark mode";
  }
}

// Start with the saved choice, or the device setting
var savedTheme = localStorage.getItem("portfolioTheme");
if (savedTheme) {
  setTheme(savedTheme === "dark");
} else {
  setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches);
}

themeToggle.addEventListener("click", function () {
  var goingDark = !document.body.classList.contains("dark");
  setTheme(goingDark);
  localStorage.setItem("portfolioTheme", goingDark ? "dark" : "light");
});


// ---------- 4. Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();


// ---------- 5. Page switching (one section visible at a time) ----------
var pages = document.querySelectorAll(".page");
var menuLinks = document.querySelectorAll(".menu a[data-page]");

function showPage(id) {
  // Hide every page, then show the chosen one
  pages.forEach(function (page) {
    page.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");

  // Highlight the matching menu link
  menuLinks.forEach(function (link) {
    if (link.getAttribute("data-page") === id) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

menuLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    var id = link.getAttribute("data-page");
    showPage(id);
    history.replaceState(null, "", "#" + id);
    window.scrollTo(0, 0);
  });
});

// On load, open the page named in the address (for example #projects), or About
var startPage = location.hash.replace("#", "");
if (!document.querySelector('.page[id="' + startPage + '"]')) {
  startPage = "about";
}
showPage(startPage);
