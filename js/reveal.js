/**
 * Wires up a #reveal button to show the #reveal-content container.
 */
function setupReveal() {
  const init = () => {
    const button = document.querySelector('#reveal');
    const content = document.querySelector('#reveal-content');

    if (!button || !content) {
      return;
    }

    button.addEventListener('click', () => {
      content.hidden = false;
      button.setAttribute('aria-expanded', 'true');
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
