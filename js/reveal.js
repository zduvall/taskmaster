/**
 * Wires up a #reveal button to show the #reveal-images container.
 */
function setupReveal() {
  const init = () => {
    const button = document.querySelector('#reveal');
    const images = document.querySelector('#reveal-images');

    if (!button || !images) {
      return;
    }

    button.addEventListener('click', () => {
      images.hidden = false;
      button.setAttribute('aria-expanded', 'true');
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
