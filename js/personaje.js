const URL_API = "https://rickandmortyapi.com/api/character";

const detallePersonaje = document.getElementById("detallePersonaje");
const listaEpisodios = document.getElementById("listaEpisodios");

const parametros = new URLSearchParams(window.location.search);
const idPersonaje = parametros.get("id");

function mostrarDetalle(personaje) {
    detallePersonaje.innerHTML = `
        <img src="${personaje.image}" alt="${personaje.name}">
        <div class="info-personaje">
            <h2>${personaje.name}</h2>
            <div class="grid-datos">
                <div class="dato">
                    <span class="etiqueta">Estado</span>
                    <span class="valor">${personaje.status}</span>
                </div>
                <div class="dato">
                    <span class="etiqueta">Especie</span>
                    <span class="valor">${personaje.species}</span>
                </div>
                <div class="dato">
                    <span class="etiqueta">Género</span>
                    <span class="valor">${personaje.gender}</span>
                </div>
                <div class="dato">
                    <span class="etiqueta">Origen</span>
                    <span class="valor">${personaje.origin.name}</span>
                </div>
                <div class="dato">
                    <span class="etiqueta">Ubicación actual</span>
                    <span class="valor">${personaje.location.name}</span>
                </div>
                <div class="dato">
                    <span class="etiqueta">Cantidad de episodios</span>
                    <span class="valor">${personaje.episode.length}</span>
                </div>
            </div>
        </div>
    `;
}

function mostrarEpisodios(episodios) {
    listaEpisodios.innerHTML = "";

    episodios.forEach(episodio => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-episodio");

        tarjeta.innerHTML = `
            <h4>${episodio.name}</h4>
            <p><strong>Código:</strong> ${episodio.episode}</p>
            <p><strong>Fecha:</strong> ${episodio.air_date}</p>
        `;

        listaEpisodios.appendChild(tarjeta);
    });
}

async function obtenerDetallePersonaje() {
    try {
        const respuesta = await fetch(`${URL_API}/${idPersonaje}`);

        if (!respuesta.ok) {
            detallePersonaje.innerHTML = "<p>No se pudo cargar la información del personaje.</p>";
            return;
        }

        const personaje = await respuesta.json();
        mostrarDetalle(personaje);

        const respuestasEpisodios = await Promise.all(
            personaje.episode.map(url => fetch(url).then(res => res.json()))
        );

        mostrarEpisodios(respuestasEpisodios);

    } catch (error) {
        console.error("Error al obtener el detalle del personaje:", error);
        detallePersonaje.innerHTML = "<p>Ocurrió un error al consultar la API.</p>";
    }
}

obtenerDetallePersonaje();