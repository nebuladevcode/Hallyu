document.addEventListener("DOMContentLoaded", () => {
    cargarNoticias();
    cargarComebacks();
    cargarConciertos();
    cargarArtistas();
  });
  
  // Función genérica para leer JSONs
  async function fetchJSON(url) {
    try {
      const response = await fetch(url);
      return await response.json();
    } catch (error) {
      console.error(`Error cargando ${url}:`, error);
      return [];
    }
  }
  
  async function cargarNoticias() {
    const data = await fetchJSON("data/noticias.json");
    const container = document.getElementById("grid-noticias");
    container.innerHTML = data.map(item => `
      <article class="card">
        <img src="${item.imagen}" alt="${item.titulo}">
        <h3>${item.titulo}</h3>
        <p style="color: var(--text-dim); font-size: 0.9rem;">${item.resumen}</p>
        <small>${item.fecha} • <span class="badge">${item.categoria}</span></small>
      </article>
    `).join("");
  }
  
  async function cargarComebacks() {
    const data = await fetchJSON("data/comebacks.json");
    const container = document.getElementById("lista-comebacks");
    container.innerHTML = data.map(item => `
      <div class="list-item">
        <div>
          <strong>${item.artista}</strong> — <i>${item.tituloAlbum}</i> (${item.formato})
        </div>
        <div>
          <span class="badge">${item.tipo}</span>
          <small style="margin-left: 10px;">${item.fecha}</small>
        </div>
      </div>
    `).join("");
  }
  
  async function cargarConciertos() {
    const data = await fetchJSON("data/conciertos.json");
    const container = document.getElementById("lista-conciertos");
    container.innerHTML = data.map(item => `
      <div class="list-item">
        <div>
          <strong>${item.artista}</strong> (${item.gira})<br>
          <small style="color: var(--text-dim);">${item.lugar}</small>
        </div>
        <div>
          <span>${item.fecha}</span>
        </div>
      </div>
    `).join("");
  }
  
  async function cargarArtistas() {
    const data = await fetchJSON("data/artistas.json");
    const container = document.getElementById("grid-artistas");
    container.innerHTML = data.map(item => `
      <div class="card">
        <img src="${item.imagen}" alt="${item.nombre}">
        <h3>${item.nombre} <small style="font-size: 0.8rem; color: var(--text-dim);">(${item.tipo})</small></h3>
        <p><strong>Empresa:</strong> ${item.empresa}</p>
        <p><strong>Fandom:</strong> ${item.fandom}</p>
        <p><strong>Integrantes:</strong> ${item.integrantes.join(", ")}</p>
      </div>
    `).join("");
  }