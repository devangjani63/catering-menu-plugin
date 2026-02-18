document.addEventListener('DOMContentLoaded', () => {

  if (!window.CM_DATA) return;

  const cats = document.querySelectorAll('.cm-cat');
  const title = document.querySelector('.cm-title');
  const list = document.querySelector('.cm-items');
  const content = document.querySelector('.cm-content');

  function render(catId) {
    const data = window.CM_DATA[catId];
    if (!data) return;

    if (!data.items.length) {
      content.innerHTML =
        '<div class="cm-empty">Items coming soon. Please check back later.</div>';
      return;
    }

    title.textContent = data.name;
    list.innerHTML = '';

    data.items.forEach(item => {
      const li = document.createElement('li');
      li.className = 'cm-item';
      li.innerHTML =
        '<span class="dashicons dashicons-food"></span>' + item;
      list.appendChild(li);
    });
  }

  cats.forEach(cat => {
    cat.addEventListener('click', e => {
      e.preventDefault();
      cats.forEach(c => c.classList.remove('active'));
      cat.classList.add('active');
      render(cat.dataset.cat);
    });
  });

});
