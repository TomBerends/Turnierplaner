function hide(element) {
  element.style.display = 'none';
}

function toggle(elementSelector) {
  document.querySelector(elementSelector).classList.toggle('hidden');
}

function highlightActiveNavItemLink() {
  const links = document.querySelectorAll('.nav-item-link');
  const currentPath = window.location.pathname.replace(/\/$/, '');
  const bestMatch = Array.from(links).reduce((best, link) => {
    const linkPath = new URL(
      link.href,
      window.location.origin,
    ).pathname.replace(/\/$/, '');
    return currentPath.startsWith(linkPath) &&
      linkPath.length > (best?.length || 0)
      ? { link, length: linkPath.length }
      : best;
  }, null);

  if (bestMatch) {
    bestMatch.link.parentElement.classList.toggle('nav-item--active');
    bestMatch.link.parentElement.setAttribute('aria-current', 'page');
  }
}

document.addEventListener('DOMContentLoaded', highlightActiveNavItemLink, {
  once: true,
});
