(function () {
  const app = document.querySelector('#app');
  const pageContent = document.querySelector('#page-content');
  const script = document.querySelector('script[src$="layout.js"]');
  const root = script?.dataset.root || '.';
  const title = document.body.dataset.title || 'Taskmaster 2026';

  if (!app || !pageContent) {
    return;
  }

  const template = document.createElement('template');
  template.innerHTML = `
    <header class="site-header">
      <p class="site-title">Taskmaster 2026</p>
    </header>

    <main class="container">
      <section class="panel">
        <h1 data-page-title></h1>
        <div data-page-content></div>
      </section>
    </main>
  `;

  const page = template.content.cloneNode(true);
  page.querySelector('.site-title').setAttribute('href', `${root}/index.html`);
  page.querySelector('[data-page-title]').textContent = title;
  page
    .querySelector('[data-page-content]')
    .append(pageContent.content.cloneNode(true));

  app.replaceChildren(page);
  document.title = title;
})();
