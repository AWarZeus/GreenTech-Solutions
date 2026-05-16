// Mobile menu
let menuButton = document.getElementById("menuButton");
let navLinks = document.getElementById("navLinks");

if (menuButton) {
  menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("show");
  });
}

// High contrast button
let contrastButton = document.getElementById("contrastButton");

if (contrastButton) {
  contrastButton.addEventListener("click", function () {
    document.body.classList.toggle("high-contrast");
  });
}

// Product search and category filter
let productSearch = document.getElementById("productSearch");
let categoryFilter = document.getElementById("categoryFilter");
let searchMessage = document.getElementById("searchMessage");

function filterProducts() {
  let products = document.getElementsByClassName("product");
  let searchText = productSearch.value.toLowerCase();
  let selectedCategory = categoryFilter.value;
  let count = 0;

  for (let i = 0; i < products.length; i++) {
    let productText = products[i].textContent.toLowerCase();
    let productCategory = products[i].getAttribute("data-category");

    let matchesSearch = productText.includes(searchText);
    let matchesCategory = selectedCategory === "all" || selectedCategory === productCategory;

    if (matchesSearch && matchesCategory) {
      products[i].style.display = "block";
      count++;
    } else {
      products[i].style.display = "none";
    }
  }

  searchMessage.textContent = count + " product(s) found.";
}

if (productSearch && categoryFilter) {
  productSearch.addEventListener("keyup", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);
  filterProducts();
}

// Show and hide product details
let detailButtons = document.getElementsByClassName("details-button");

for (let i = 0; i < detailButtons.length; i++) {
  detailButtons[i].addEventListener("click", function () {
    let details = this.nextElementSibling;

    if (details.style.display === "block") {
      details.style.display = "none";
      this.textContent = "Show Details";
    } else {
      details.style.display = "block";
      this.textContent = "Hide Details";
    }
  });
}

// Contact form validation
let contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
      formMessage.textContent = "Please fill out all required fields.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formMessage.textContent = "Please enter a valid email address.";
      return;
    }

    formMessage.textContent = "Thank you, " + name + ". Your message has been submitted.";
    contactForm.reset();
  });
}

// Newsletter signup
let newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("newsletterEmail").value.trim();
    let newsletterMessage = document.getElementById("newsletterMessage");

    if (email === "") {
      newsletterMessage.textContent = "Please enter your email address.";
      return;
    }

    newsletterMessage.textContent = "Thank you for signing up!";
    newsletterForm.reset();
  });
}

// Save resource buttons
let saveButtons = document.getElementsByClassName("save-button");

for (let i = 0; i < saveButtons.length; i++) {
  saveButtons[i].addEventListener("click", function () {
    this.textContent = "Saved!";
  });
}
