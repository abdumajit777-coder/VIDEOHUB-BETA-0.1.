const cards = [...document.querySelectorAll('.video-card')];
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const count = document.getElementById('resultCount');
const empty = document.getElementById('emptyMessage');
let activeCategory = 'Все';

function filterCards() {
  const query = searchInput.value.trim().toLocaleLowerCase('ru');
  let shown = 0;
  cards.forEach(card => {
    const matchesCategory = activeCategory === 'Все' || card.dataset.category === activeCategory;
    const matchesQuery = card.dataset.title.toLocaleLowerCase('ru').includes(query);
    const visible = matchesCategory && matchesQuery;
    card.hidden = !visible;
    if (visible) shown++;
  });
  count.textContent = `${shown} видео`;
  empty.hidden = shown !== 0;
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  filterCards();
});
searchInput.addEventListener('input', filterCards);

document.querySelectorAll('.chip').forEach(button => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll('.chip').forEach(chip => chip.classList.toggle('selected', chip === button));
    filterCards();
  });
});

document.getElementById('menuButton').addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('open');
});
