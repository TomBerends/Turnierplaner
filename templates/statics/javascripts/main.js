function hide(element) {
  element.style.display = 'none';
}

function toggle(elementSelector) {
  document.querySelector(elementSelector).classList.toggle('hidden');
}

function highlightActiveNavItemLink() {
  const navItemLinks = document.querySelectorAll('.nav-item-link');
  navItemLinks.forEach((element) => {
    if (element.getAttribute('href') === window.location.pathname) {
      element.parentElement.classList.toggle('nav-item--active');
      element.parentElement.setAttribute('aria-current', 'page');
    }
  });
}

document.addEventListener('DOMContentLoaded', highlightActiveNavItemLink, {
  once: true,
});
