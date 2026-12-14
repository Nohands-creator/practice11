const $ = id => document.getElementById(id);
const gallery = $("gallery"), search = $("search-input"), modal = $("modal");
const categories = new Set();
let onlyFavorites = false;
function filterCards() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  gallery.querySelectorAll(".card").forEach(card => {
    const matches = card.dataset.category.toLowerCase().includes(query);
    card.hidden = !(matches && (!onlyFavorites || card.classList.contains("favorite")));
    if (!card.hidden) visible++;
  });
  $("empty").hidden = visible !== 0;
  $("counter").textContent = gallery.children.length;
}
function addCategory(category) {
  const key = category.toLowerCase();
  if (categories.has(key)) return;
  categories.add(key);
  const tab = document.createElement("button");
  tab.textContent = category;
  tab.addEventListener("click", () => { search.value = category; filterCards(); });
  $("category-tabs").append(tab);
}
function addCard(title, category, image) {
  const card = document.createElement("article");
  card.classList.add("card");
  card.dataset.category = category;
  const img = document.createElement("img");
  img.src = image; img.alt = title; img.loading = "lazy"; img.width = 800; img.height = 480;
  const heading = document.createElement("h2"); heading.textContent = title;
  const text = document.createElement("p"); text.textContent = category;
  const actions = document.createElement("div"); actions.className = "actions";
  const favorite = document.createElement("button"); favorite.textContent = "☆ В избранное"; favorite.setAttribute("aria-pressed", "false");
  favorite.addEventListener("click", () => {
    const active = card.classList.toggle("favorite");
    favorite.textContent = active ? "★ В избранном" : "☆ В избранное";
    favorite.setAttribute("aria-pressed", String(active)); filterCards();
  });
  const remove = document.createElement("button"); remove.textContent = "Удалить";
  remove.addEventListener("click", () => { card.remove(); filterCards(); });
  const details = document.createElement("button"); details.textContent = "Подробнее";
  function openDetails() { $("modal-image").src = image; $("modal-image").alt = title; $("modal-title").textContent = title; $("modal-category").textContent = category; modal.showModal(); }
  details.addEventListener("click", openDetails); img.addEventListener("click", openDetails);
  card.addEventListener("mouseenter", () => card.classList.add("highlight"));
  card.addEventListener("mouseleave", () => card.classList.remove("highlight"));
  actions.append(favorite, details, remove); card.append(img, heading, text, actions); gallery.append(card);
  addCategory(category); filterCards();
}
$("add-form").addEventListener("submit", event => {
  event.preventDefault();
  const title = $("artifact-title").value.trim(), category = $("artifact-category").value.trim(), image = $("artifact-image").value.trim();
  $("banner").hidden = Boolean(title && category && image);
  if (!$("banner").hidden) return;
  addCard(title, category, image); event.target.reset();
});
search.addEventListener("input", filterCards);
$("all-btn").addEventListener("click", () => { search.value = ""; filterCards(); });
$("favorites-btn").addEventListener("click", event => { onlyFavorites = !onlyFavorites; event.target.textContent = onlyFavorites ? "★ Только избранные" : "☆ Только избранные"; event.target.setAttribute("aria-pressed", String(onlyFavorites)); filterCards(); });
$("theme-btn").addEventListener("click", event => { const dark = document.body.classList.toggle("dark-theme"); event.target.textContent = dark ? "Светлая тема" : "Тёмная тема"; });
$("close-modal").addEventListener("click", () => modal.close());
addCard("Замок", "Архитектура", "./images/castle.webp");
addCard("Горы", "Природа", "./images/mountains.webp");
addCard("Лес", "Природа", "./images/forest.webp");
