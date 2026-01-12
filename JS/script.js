// Check If There Is Local Storage Color Option
let mainColors = localStorage.getItem("color-option");

if (mainColors !== null) {
  document.documentElement.style.setProperty("--main-color", mainColors);
  // Remove Active Class From All Colors List Items
  document.querySelectorAll(".colors-list li").forEach((ele) => {
    ele.classList.remove("active");
    // Add Active Class On Element With Data-Color === Local Storage Item
    if (ele.dataset.color === mainColors) {
      // Add Active Class
      ele.classList.add("active");
    }
  });
}

// Random Background Option
let backgroundOption = true;
// Variable To Control The Background Interval
let backgroundInterval;
// Check If Threre's Loacal Storage Random Background Item
let backgroundLoacalItem = localStorage.getItem("background-option");

// Check If Random Background Local Storage Is Not Empty
if (backgroundLoacalItem !== null) {
  if (backgroundLoacalItem === "true") {
    backgroundOption = true;
    // Remove Active Class From All Spans
    document.querySelectorAll(".random-backgrounds span").forEach((ele) => {
      ele.classList.remove("active");
    });
    document.querySelector(".random-backgrounds .yes").classList.add("active");
  } else {
    backgroundOption = false;
    // Remove Active Class From All Spans
    document.querySelectorAll(".random-backgrounds span").forEach((ele) => {
      ele.classList.remove("active");
    });
    document.querySelector(".random-backgrounds .no").classList.add("active");
  }
}

// Toggle spin Class On Icon
let toggleIcon = document.querySelector(".toggle-settings i");
toggleIcon.onclick = function () {
  // Toggle class fa-spin Rotation On Self
  this.classList.toggle("fa-spin");
  // Toogle Class Open On Main Settings Box
  document.querySelector(".settings-box").classList.toggle("open");
};

// Switch Colors
let colorsLi = document.querySelectorAll(".colors-list li");

// Loop On List Items
colorsLi.forEach((li) => {
  // Click On Every List Items
  li.addEventListener("click", (e) => {
    // Set Color On Root
    document.documentElement.style.setProperty(
      "--main-color",
      e.target.dataset.color
    );
    // Set Color On Local Storage
    localStorage.setItem("color-option", e.target.dataset.color);
    handleActive(e);
  });
});

// Switch Random Background Option
let randomBackEl = document.querySelectorAll(".random-backgrounds span");

// Loop On All Spans
randomBackEl.forEach((span) => {
  // Click On Every Span
  span.addEventListener("click", (e) => {
    handleActive(e);
    if (e.target.dataset.background === "yes") {
      backgroundOption = true;
      randomizeImages();
      localStorage.setItem("background-option", true);
    } else {
      backgroundOption = false;
      clearInterval(backgroundInterval);
      localStorage.setItem("background-option", false);
    }
  });
});

// Select Landing Page Element
let landingPage = document.querySelector(".landing-page");
// Get Array Of Images
let imagesArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];

// Function To Randomize Images
function randomizeImages() {
  if (backgroundOption === true) {
    backgroundInterval = setInterval(() => {
      //Get Random Number
      let randomNumber = Math.floor(Math.random() * imagesArray.length);

      // Change Background Image Url
      landingPage.style.backgroundImage =
        'url("Images/Gallery/' + imagesArray[randomNumber] + '")';
    }, 5000);
  }
}
randomizeImages();

// Select Our Skills Selestor
let ourSkills = document.querySelector(".our-skills");

window.onscroll = function () {
  // Our Skills Offset Top
  let skillsOffsetTop = ourSkills.offsetTop;

  // Our Skills Outer Height
  let skillsOuterHeight = ourSkills.offsetHeight;

  // Window Height
  let windowHeight = this.innerHeight;

  // Window Scroll Top
  let windowScrollTop = this.pageYOffset;

  if (windowScrollTop > skillsOffsetTop + skillsOuterHeight - windowHeight) {
    let allSkills = document.querySelectorAll(
      ".skill-box .skill-progress span"
    );

    allSkills.forEach((skill) => {
      skill.style.width = skill.dataset.progress;
    });
  }

  let i = document.querySelector(".scroll-to-top i");

  // Scroll To Top Button
  if (scrollY >= 600) {
    i.style.cssText = `
    right: 20px; opacity: 1;
    `;
  } else {
    i.style.cssText = `
    right: -40px;
    opacity: 0;
    `;
  }
  i.onclick = function () {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };
};

// Create Popup With The Image
let gallery = document.querySelectorAll(".gallery img");

gallery.forEach((img) => {
  img.addEventListener("click", () => {
    // Create Overlay Element
    let overlay = document.createElement("div");

    // Add Class To Overlay
    overlay.className = "popup-overlay";

    // Appen Overlay To The Body
    document.body.appendChild(overlay);

    // منع السكرول عند فتح البوب أب
    document.body.style.overflow = "hidden";

    // Create The Popup Box
    let popupBox = document.createElement("div");

    // Add Class To The Popup Box
    popupBox.className = "popup-box";

    if (img.alt !== null) {
      // Create Heading
      let imgHeading = document.createElement("h3");

      // Create Text For Heading
      let imgText = document.createTextNode(img.alt);

      // Append The Text To The Headng
      imgHeading.appendChild(imgText);

      // Append The Heading To The popup Box
      popupBox.appendChild(imgHeading);
    }

    // Create The Image
    let popupImage = document.createElement("img");

    // Set Image Source
    popupImage.src = img.src;

    // Add Image To The Popup Box
    popupBox.appendChild(popupImage);

    // Append The Popup Box To The Body
    document.body.appendChild(popupBox);

    // Create The Close Span
    let closeButton = document.createElement("span");

    // Create The Text For Span
    let closeButtonText = document.createTextNode("X");

    // Append The Text To Close Button
    closeButton.appendChild(closeButtonText);

    // Add Class To Close Button
    closeButton.className = "close-button";

    // Add The Close Button To The Popup Box
    popupBox.appendChild(closeButton);

    // Close Popup
    closeButton.addEventListener("click", () => {
      // Remove The Popup
      closeButton.parentElement.remove();
      // Remove The Overlay
      document.querySelector(".popup-overlay").remove();

      // إرجاع السكرول عند غلق البوب أب
      document.body.style.overflow = "auto";
    });
  });
});

// Select All Bullets
let allBullets = document.querySelectorAll(".nav-bullets .bullet");
// Select All Links
let allLinks = document.querySelectorAll(".header-area a");

function scrollToSomeWhere(element) {
  element.forEach((ele) => {
    ele.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector(e.target.dataset.section).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
}
scrollToSomeWhere(allLinks);
scrollToSomeWhere(allBullets);

// Handle Active State
function handleActive(ev) {
  ev.target.parentElement.querySelectorAll(".active").forEach((ele) => {
    ele.classList.remove("active");
  });
  ev.target.classList.add("active");
}

let bulletsSpan = document.querySelectorAll(".bullets-option span");
let bulletsContainer = document.querySelector(".nav-bullets");
let bulletLocalItem = localStorage.getItem("bullets-option");

if (bulletLocalItem !== null) {
  bulletsSpan.forEach((span) => {
    span.classList.remove("active");
  });
  if (bulletLocalItem === "block") {
    bulletsContainer.style.display = "block";
    document.querySelector(".bullets-option .yes").classList.add("active");
  } else {
    bulletsContainer.style.display = "none";
    document.querySelector(".bullets-option .no").classList.add("active");
  }
}

bulletsSpan.forEach((span) => {
  span.addEventListener("click", (e) => {
    if (span.dataset.display === "show") {
      bulletsContainer.style.display = "block";
      localStorage.setItem("bullets-option", "block");
    } else {
      bulletsContainer.style.display = "none";
      localStorage.setItem("bullets-option", "none");
    }
    handleActive(e);
  });
});

// Reset Button
document.querySelector(".reset-option").onclick = () => {
  localStorage.removeItem("color-option");
  localStorage.removeItem("background-option");
  localStorage.removeItem("bullets-option");

  // Reload Window
  window.location.reload();
};

// Toggle Menu
let toggleBtn = document.querySelector(".toggle-menu");
let tLinks = document.querySelector(".header-area nav ul");

toggleBtn.onclick = function (e) {
  // Stop Propagation
  e.stopPropagation();
  // Toggle Class "menu-active" On Button
  this.classList.toggle("menu-active");
  // Toggle Class "open" On Links
  tLinks.classList.toggle("open");
};

// Click Anywhere Outside And Toggle Button
document.addEventListener("click", (e) => {
  if (e.target !== toggleBtn && e.target !== tLinks) {
    // Ckeck If Menu Is Menu
    if (tLinks.classList.contains("open")) {
      // Toggle Class "menu-active" On Button
      toggleBtn.classList.toggle("menu-active");
      // Toggle Class "open" On Links
      tLinks.classList.toggle("open");
    }
  }
});

tLinks.onclick = (e) => {
  e.stopPropagation();
};

// Make Dynamism Year For Footer
let currentYear = new Date().getFullYear();
// Select Span
let spans = document.querySelectorAll("span.time");

spans.forEach((span) => {
  span.textContent = currentYear;
});
