/* ==========================================================================
   main.js
   I keep the small bits of JavaScript that every page needs in this file.
   At this prototype stage it only handles navigation. Later I plan to add
   the chart code (January) and the optional URL checker (March).
   ========================================================================== */

// I wait until the page has loaded before I run any code, so all the
// elements I need are guaranteed to exist.
document.addEventListener("DOMContentLoaded", function () {
  setUpMobileMenu();
  highlightCurrentPage();
  showCurrentYear();
});

/**
 * I made the menu collapse on small screens. When the user presses the
 * "Menu" button, I show or hide the navigation and update aria-expanded
 * so screen readers know whether the menu is open.
 */
function setUpMobileMenu() {
  const toggleButton = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  // I check both elements exist so the script doesn't crash on a page without them
  if (!toggleButton || !nav) {
    return;
  }

  toggleButton.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");
    toggleButton.setAttribute("aria-expanded", isOpen);
  });
}

/**
 * I highlight the menu link for the page the user is currently on.
 * I compare each link's file name with the file name in the address bar.
 */
function highlightCurrentPage() {
  // If the address ends in "/", I treat it as the home page (index.html)
  let currentPage = window.location.pathname.split("/").pop();
  if (currentPage === "") {
    currentPage = "index.html";
  }

  const links = document.querySelectorAll(".site-nav a");
  links.forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page"); // I add this for accessibility
    }
  });
}

/**
 * I fill in the footer year automatically so I never have to update it by hand.
 */
function showCurrentYear() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}
