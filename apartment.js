let apartmentData = [];

async function cargarApartamentos() {
  const response = await fetch("apartment.json");
  apartmentData = await response.json();
  mostrarApartamentos(apartmentData);
}

function mostrarApartamentos(apartamentos) {
  const apartmentGrid = document.querySelector(".apartment-grid");
  apartmentGrid.innerHTML = "";
  apartamentos.forEach((apartamento) => {
    const apartmentItem = document.createElement("div");
    apartmentItem.className = "apartment-item";

    apartmentItem.style.cursor = "pointer";
    apartmentItem.setAttribute("data-apartment-id", apartamento.id);

    apartmentItem.innerHTML = `
      <img src="${apartamento.imagen}" alt="${apartamento.nombre}" />
      <div class="apartment-info">
        <h3>${apartamento.nombre}</h3>
        <p><strong>Ciudad:</strong> ${apartamento.ciudad}</p>
        <p><strong>Categoría:</strong> ${apartamento.categoria}</p>
        <p><strong>Área:</strong> ${apartamento.area}</p>
        <p><strong>Precio:</strong> $${apartamento.precio_actual.toLocaleString()}</p>
        <button>Alquilar</button>
      </div>
    `;

    apartmentItem.addEventListener("click", () => {
      mostrarDetallesApartamento(apartamento.id);
    });

    apartmentGrid.appendChild(apartmentItem);
  });
}

function mostrarDetallesApartamento(apartmentId) {
  const apartamento = apartmentData.find((a) => a.id === apartmentId);

  document.getElementById("modalImage").src = apartamento.imagen;
  document.getElementById("modalImage").alt = apartamento.nombre;
  document.getElementById("modalTitle").textContent = apartamento.nombre;
  document.getElementById("modalYear").textContent = apartamento.ciudad;
  document.getElementById("modalDuration").textContent = apartamento.area;
  document.getElementById("modalGenre").textContent = apartamento.categoria;
  document.getElementById(
    "modalDirector"
  ).textContent = `${apartamento.habitaciones} habitaciones, ${apartamento.baños} baños`;
  document.getElementById(
    "modalRating"
  ).textContent = `$${apartamento.precio_actual.toLocaleString()}`;
  document.getElementById(
    "modalSynopsis"
  ).textContent = `Precio anterior: $${apartamento.precio_anterior.toLocaleString()}`;

  document.getElementById("apartmentModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function cerrarModal() {
  document.getElementById("apartmentModal").classList.add("hidden");
  document.body.style.overflow = "auto";
}

document.addEventListener("DOMContentLoaded", function () {
  cargarApartamentos();

  document.querySelector(".close-btn").addEventListener("click", cerrarModal);

  document
    .getElementById("apartmentModal")
    .addEventListener("click", function (e) {
      if (e.target === this) {
        cerrarModal();
      }
    });
});
