// Set of valid scavenger hunt destinations.
const orderedRoutes = ['a3s6dzv', 'b6bhklj', 'cl31q91', 'dx7frzc', 'e15hs8p'];
const routes = new Set(orderedRoutes);

const params = new URLSearchParams(window.location.search);
const slug = (params.get('slug') || '').trim().toLowerCase();
const destination = routes.has(slug) ? `pages/${slug}.html` : null;

if (destination) {
  window.location.replace(destination);
} else {
  const status = document.querySelector('#status');
  if (status) {
    status.textContent = slug
      ? "Sorry, that scavenger hunt destination wasn't found."
      : 'No destination was specified.';
  }
}

// Navigate between pages using Cmd + Left/Right arrow keys.
const orderedPages = ['index', ...orderedRoutes];
const path = window.location.pathname;
const match = path.match(/\/pages\/([^/]+)\.html$/);
const root = match ? '..' : '.';
const currentPage = match
  ? match[1].toLowerCase()
  : path === '/' || path.endsWith('/index.html') || path.endsWith('/')
    ? 'index'
    : null;
const currentIndex = currentPage ? orderedPages.indexOf(currentPage) : -1;

if (currentIndex !== -1) {
  document.addEventListener('keydown', (event) => {
    if (!event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
      return;
    }

    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }

    event.preventDefault();

    let nextIndex = -1;
    if (event.key === 'ArrowRight' && currentIndex < orderedPages.length - 1) {
      nextIndex = currentIndex + 1;
    } else if (event.key === 'ArrowLeft' && currentIndex > 0) {
      nextIndex = currentIndex - 1;
    }

    if (nextIndex !== -1) {
      const target = orderedPages[nextIndex];
      window.location.href =
        target === 'index'
          ? `${root}/index.html`
          : `${root}/pages/${target}.html`;
    }
  });
}
