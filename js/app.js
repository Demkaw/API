const url = "https://rickandmortyapi.com/api";

// Caché en memoria para respuestas ya consultadas
const apiCache = new Map();

// Estado de la aplicación
const state = {
  currentPage: 1,
  totalPages: 1,
  searchQuery: ""
};


const dom = {
  searchForm: document.getElementById("search-form"),
  searchInput: document.getElementById("search-input"),
  clearBtn: document.getElementById("clear-btn"),
  prevPageBtn: document.getElementById("prev-page-btn"),
  nextPageBtn: document.getElementById("next-page-btn"),
  pageInfo: document.getElementById("page-info"),
  loadingState: document.getElementById("loading-state"),
  errorState: document.getElementById("error-state"),
  errorMessage: document.getElementById("error-message"),
  closeErrorBtn: document.getElementById("close-error-btn"),
  emptyState: document.getElementById("empty-state"),
  grid: document.getElementById("characters-grid"),
  modal: document.getElementById("detail-modal"),
  modalBackdrop: document.getElementById("modal-backdrop"),
  modalTitle: document.getElementById("modal-title"),
  modalBody: document.getElementById("modal-body"),
  closeModalBtn: document.getElementById("close-modal-btn"),
  modalOkBtn: document.getElementById("modal-ok-btn")
};

/**
 */
function setUiState({ loading = false, error = "", empty = false }) {
  dom.loadingState.classList.toggle("is-hidden", !loading);
  dom.emptyState.classList.toggle("is-hidden", !empty);

  if (error) {
    dom.errorMessage.textContent = error;
    dom.errorState.classList.remove("is-hidden");
  } else {
    dom.errorState.classList.add("is-hidden");
  }
}

/**
 */
async function fetchCharactersList(page = 1, name = "") {
  const params = new URLSearchParams({ page: String(page) });
  if (name.trim()) {
    params.set("name", name.trim());
  }

  const endpointUrl = `${url}/character?${params.toString()}`;

  if (apiCache.has(endpointUrl)) {
    return apiCache.get(endpointUrl);
  }

  const response = await fetch(endpointUrl);

  
  if (response.status === 404) {
    const emptyPayload = {
      info: { count: 0, pages: 1, next: null, prev: null },
      results: []
    };
    apiCache.set(endpointUrl, emptyPayload);
    return emptyPayload;
  }

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status} al consultar la API.`);
  }

  const data = await response.json();
  apiCache.set(endpointUrl, data);
  return data;
}

/**
 */
async function fetchCharacterDetail(id) {
  const detailUrl = `${url}/character/${id}`;

  if (apiCache.has(detailUrl)) {
    return apiCache.get(detailUrl);
  }

  const response = await fetch(detailUrl);
  if (!response.ok) {
    throw new Error(`No se pudo cargar el detalle del personaje (HTTP ${response.status}).`);
  }

  const detailData = await response.json();
  apiCache.set(detailUrl, detailData);
  return detailData;
}

/**
 */
function createCharacterCard(character) {
  const card = document.createElement("article");
  card.className = "card character-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Ver detalle de ${character.name}`);

  const cardImage = document.createElement("div");
  cardImage.className = "card-image";

  const figure = document.createElement("figure");
  figure.className = "image is-1by1";

  const img = document.createElement("img");
  img.src = character.image;
  img.alt = character.name;
  img.loading = "lazy";

  figure.appendChild(img);
  cardImage.appendChild(figure);

  const cardContent = document.createElement("div");
  cardContent.className = "card-content";

  const title = document.createElement("p");
  title.className = "title is-5 mb-2";
  title.textContent = character.name;

  const statusLine = document.createElement("p");
  statusLine.className = "is-size-7 mb-1";
  statusLine.innerHTML = `<strong>Estado:</strong> ${character.status}`;

  const speciesLine = document.createElement("p");
  speciesLine.className = "is-size-7 mb-1";
  speciesLine.innerHTML = `<strong>Especie:</strong> ${character.species}`;

  const originLine = document.createElement("p");
  originLine.className = "is-size-7";
  originLine.innerHTML = `<strong>Origen:</strong> ${character.origin.name}`;

  cardContent.append(title, statusLine, speciesLine, originLine);
  card.append(cardImage, cardContent);

  const openDetail = () => openCharacterModal(character.id);
  card.addEventListener("click", openDetail);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openDetail();
    }
  });

  return card;
}

/**
 */
function renderCharactersGrid(characters) {
  dom.grid.innerHTML = "";
  const fragment = document.createDocumentFragment();

  for (const character of characters) {
    fragment.appendChild(createCharacterCard(character));
  }

  dom.grid.appendChild(fragment);
}

function updatePaginationControls() {
  dom.pageInfo.textContent = `Página ${state.currentPage} de ${state.totalPages}`;
  dom.prevPageBtn.disabled = state.currentPage <= 1;
  dom.nextPageBtn.disabled = state.currentPage >= state.totalPages;
}

/**
 */
async function openCharacterModal(id) {
  dom.modal.classList.add("is-active");
  dom.modalTitle.textContent = "Cargando detalle...";
  dom.modalBody.innerHTML = `<p>Consultando información del personaje...</p>`;

  try {
    const character = await fetchCharacterDetail(id);
    dom.modalTitle.textContent = character.name;
    dom.modalBody.innerHTML = `
      <img src="${character.image}" alt="${character.name}" class="modal-detail-img" />
      <p class="mb-2"><strong>Estado:</strong> ${character.status}</p>
      <p class="mb-2"><strong>Especie:</strong> ${character.species}</p>
      <p class="mb-2"><strong>Género:</strong> ${character.gender}</p>
      <p class="mb-2"><strong>Origen:</strong> ${character.origin.name}</p>
      <p class="mb-2"><strong>Ubicación actual:</strong> ${character.location.name}</p>
      <p><strong>Apariciones en episodios:</strong> ${character.episode.length}</p>
    `;
  } catch (err) {
    dom.modalTitle.textContent = "Error";
    dom.modalBody.innerHTML = `<div class="notification is-danger">${err.message}</div>`;
  }
}

function closeCharacterModal() {
  dom.modal.classList.remove("is-active");
}

/**
 */
async function loadCharacters() {
  dom.grid.innerHTML = "";
  setUiState({ loading: true, error: "", empty: false });

  try {
    const data = await fetchCharactersList(state.currentPage, state.searchQuery);
    state.totalPages = Math.max(1, data.info.pages || 1);
    updatePaginationControls();

    if (!data.results || data.results.length === 0) {
      setUiState({ loading: false, error: "", empty: true });
      return;
    }

    renderCharactersGrid(data.results);
    setUiState({ loading: false, error: "", empty: false });
  } catch (err) {
    const friendlyMessage =
      err.name === "TypeError"
        ? "No se pudo conectar con la API. Revisa tu conexión a internet o la pestaña Red."
        : err.message;
    setUiState({ loading: false, error: friendlyMessage, empty: false });
  } finally {
    dom.loadingState.classList.add("is-hidden");
  }
}

// Eventos
dom.searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.searchQuery = dom.searchInput.value;
  state.currentPage = 1;
  loadCharacters();
});

dom.clearBtn.addEventListener("click", () => {
  dom.searchInput.value = "";
  state.searchQuery = "";
  state.currentPage = 1;
  loadCharacters();
});

dom.prevPageBtn.addEventListener("click", () => {
  if (state.currentPage > 1) {
    state.currentPage -= 1;
    loadCharacters();
  }
});

dom.nextPageBtn.addEventListener("click", () => {
  if (state.currentPage < state.totalPages) {
    state.currentPage += 1;
    loadCharacters();
  }
});

dom.closeErrorBtn.addEventListener("click", () => {
  dom.errorState.classList.add("is-hidden");
});

dom.closeModalBtn.addEventListener("click", closeCharacterModal);
dom.modalOkBtn.addEventListener("click", closeCharacterModal);
dom.modalBackdrop.addEventListener("click", closeCharacterModal);

// Carga inicial
loadCharacters();

// no use promise, porque el endpoint /character de la API ya devuelve todos los datos necesarios para cada tarjeta dentro del mismo arreglo "results"