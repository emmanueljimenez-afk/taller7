const URL_API = "https://rickandmortyapi.com/api/character";

const listaPersonajes = document.getElementById("listaPersonajes");
const inputBuscar = document.getElementById("inputBuscar");
const selectEstado = document.getElementById("selectEstado");
const btnBuscar = document.getElementById("btnBuscar");

function mostrarPersonajes(personajes) {
    listaPersonajes.innerHTML = "";

    if (personajes.length === 0) {
        listaPersonajes.innerHTML = "<p>No se encontraron personajes.</p>";
        return;
    }

    personajes.forEach(personaje => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-personaje");

        tarjeta.innerHTML = `
            <img src="${personaje.image}" alt="${personaje.name}">
            <div class="info">
                <h3>${personaje.name}</h3>
                <p><strong>Estado:</strong> ${personaje.status}</p>
                <p><strong>Especie:</strong> ${personaje.species}</p>
                <p><strong>Género:</strong> ${personaje.gender}</p>
                <p><strong>Origen:</strong> ${personaje.origin.name}</p>
                <a href="html/personaje.html?id=${personaje.id}" class="boton-detalle">Ver detalle</a>
            </div>
        `;

        listaPersonajes.appendChild(tarjeta);
    });
}

async function obtenerPersonajes(nombre = "", estado = "") {
    try {
        let url = `${URL_API}?name=${nombre}&status=${estado}`;

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            listaPersonajes.innerHTML = "<p>No se encontraron personajes.</p>";
            return;
        }

        const datos = await respuesta.json();
        mostrarPersonajes(datos.results);

    } catch (error) {
        console.error("Error al obtener los personajes:", error);
        listaPersonajes.innerHTML = "<p>Ocurrió un error al consultar la API.</p>";
    }
}

btnBuscar.addEventListener("click", () => {
    const nombre = inputBuscar.value.trim();
    const estado = selectEstado.value;
    obtenerPersonajes(nombre, estado);
});

inputBuscar.addEventListener("keypress", (evento) => {
    if (evento.key === "Enter") {
        btnBuscar.click();
    }
});

obtenerPersonajes();