async function cargarTabla() {
  const res = await fetch("/api/equipos");
  const equipos = await res.json();

  const cuerpo = document.getElementById("tablaCuerpo");
  cuerpo.innerHTML = "";

  equipos.forEach(eq => {
    const dg = eq.gf - eq.gc;
    const pts = (eq.jg * 3) + eq.je;

    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${eq.pos}</td>
      <td><a href="/equipo/${eq.id}">${eq.nombre}</a></td>

      <td>${eq.jj}</td>
      <td>${eq.jg}</td>
      <td>${eq.je}</td>
      <td>${eq.jp}</td>
      <td>${eq.gf}</td>
      <td>${eq.gc}</td>
      <td>${dg}</td>
      <td>${pts}</td>
    `;

    cuerpo.appendChild(fila);
  });
}

cargarTabla();
