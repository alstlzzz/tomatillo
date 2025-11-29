async function cargarEquipo() {

    // Obtener ID desde la URL /equipo/1
    const id = window.location.pathname.split("/").pop();

    // 1) Datos del equipo
    const resEquipo = await fetch(`/api/equipo/${id}`);
    const equipo = await resEquipo.json();

    if (!equipo || equipo.error) {
        document.getElementById("nombre").textContent = "Equipo no encontrado";
        return;
    }

    // Mostrar datos principales
    document.getElementById("nombre").textContent = equipo.nombre;
    document.getElementById("pos").textContent = equipo.pos;
    document.getElementById("jj").textContent = equipo.jj;
    document.getElementById("jg").textContent = equipo.jg;
    document.getElementById("je").textContent = equipo.je;
    document.getElementById("jp").textContent = equipo.jp;
    document.getElementById("gf").textContent = equipo.gf;
    document.getElementById("gc").textContent = equipo.gc;

    // 2) Obtener alineación
    const resAli = await fetch(`/api/alineacion/${id}`);
    const alineacion = await resAli.json();

    const contenedorLista = document.getElementById("alineacion-lista");
    const jugadoresContainer = document.getElementById("jugadores"); // <-- contenedor específico

    // limpia SOLO los jugadores, no toda la cancha
    jugadoresContainer.innerHTML = "";

    if (!alineacion || alineacion.length === 0) {
        contenedorLista.innerHTML = "<p>No hay alineación disponible</p>";
        return;
    }

    // LISTA ABAJO
    contenedorLista.innerHTML = `
        <h2>Alineación Inicial</h2>
        <ul>
            ${alineacion
                .map(j => `<li><strong>${j.posicion}</strong>: ${j.jugador}</li>`)
                .join("")}
        </ul>
    `;

    // AGREGAR jugadores en el contenedor específico
    alineacion.forEach(j => {
        const nodo = document.createElement("div");
        nodo.classList.add("jugador");
        nodo.style.left = (Number.isFinite(+j.x) ? j.x : 50) + "%";
        nodo.style.top  = (Number.isFinite(+j.y) ? j.y : 50) + "%";
        nodo.textContent = j.jugador;
        jugadoresContainer.appendChild(nodo);
    });

}

cargarEquipo();
