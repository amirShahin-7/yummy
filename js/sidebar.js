const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const mobileToggle = document.getElementById("toggleMenu");
const desktopToggle = document.getElementById("toggleMenuDesktop");
const menuLinks = document.querySelectorAll(".menu-link");

function toggleSidebar() {
  const isOpen = sidebar.classList.toggle("open");
  updateToggleIcons(isOpen);
  toggleOverlay(isOpen);
}

function updateToggleIcons(isOpen) {
  const iconClass = isOpen ? "fa-x" : "fa-bars";
  mobileToggle.innerHTML = `<i class="fa-solid ${iconClass} fa-2xl"></i>`;
  desktopToggle.innerHTML = `<i class="fa-solid ${iconClass} fa-2xl text-dark"></i>`;
}

function toggleOverlay(isOpen) {
  overlay.classList.toggle("d-none", !isOpen);
}

mobileToggle.addEventListener("click", toggleSidebar);
desktopToggle.addEventListener("click", toggleSidebar);
menuLinks.forEach((link) => link.addEventListener("click", toggleSidebar));
overlay.addEventListener("click", toggleSidebar);
