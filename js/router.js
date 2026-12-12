// Set of valid scavenger hunt destinations.
const routes2 = new Set([
  'a3s6dzv',
  'b6bhklj',
  'cl31q91',
  'dx7frzc',
  'e15hs8p',
]);

const params = new URLSearchParams(window.location.search);
const slug = (params.get('slug') || '').trim().toLowerCase();
const destination = routes2.has(slug) ? `pages/${slug}.html` : null;

if (destination) {
  window.location.replace(destination);
} else {
  const status = document.querySelector('#status');
  status.textContent = slug
    ? "Sorry, that scavenger hunt destination wasn't found."
    : 'No destination was specified.';
}
