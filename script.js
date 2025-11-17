let contadorMatricula = 1;

const gradoSelect = document.getElementById("grado");
const seccionSelect = document.getElementById("seccion");

// Cuando cambia el grado, actualiza las secciones
gradoSelect.addEventListener("change", () => {
  const grado = gradoSelect.value;
  seccionSelect.innerHTML = "";

  if (!grado) {
    seccionSelect.innerHTML = `<option value="">Seleccione un grado primero</option>`;
    return;
  }

  // Agregar título descriptivo
  const grupo = document.createElement("optgroup");
  grupo.label = `Secciones de ${grado}° grado`;

  // Generar secciones (x-1 a x-5)
  for (let i = 1; i <= 5; i++) {
    const opcion = document.createElement("option");
    opcion.value = `${grado}-${i}`;
    opcion.textContent = `${grado}-${i}`;
    grupo.appendChild(opcion);
  }

  seccionSelect.appendChild(grupo);
});

document.getElementById("formMatricula").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const cedula = document.getElementById("cedula").value.trim();
  const fecha = document.getElementById("fecha").value;
  const grado = document.getElementById("grado").value;
  const encargado = document.getElementById("encargado").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const seccion = document.getElementById("seccion").value;

  const mensajeError = document.getElementById("mensajeError");
  mensajeError.textContent = "";

  if (!nombre || !cedula || !encargado || !telefono || !grado || !seccion) {
    mensajeError.textContent = "Por favor complete todos los campos obligatorios (*) y seleccione un grado y sección.";
    return;
  }

  // Agregar estudiante a la tabla
  const tabla = document.getElementById("tablaMatriculados").querySelector("tbody");
  const fila = tabla.insertRow();

  fila.innerHTML = `
    <td>${contadorMatricula++}</td>
    <td>${nombre}</td>
    <td>${cedula}</td>
    <td>${fecha || "-"}</td>
    <td>${grado}°</td>
    <td>${encargado}</td>
    <td>${telefono}</td>
    <td>${correo || "-"}</td>
    <td>${seccion}</td>
  `;

  document.getElementById("formMatricula").reset();
  seccionSelect.innerHTML = `<option value="">Seleccione un grado primero</option>`;
});

document.getElementById("btnLimpiar").addEventListener("click", () => {
  document.getElementById("mensajeError").textContent = "";
  seccionSelect.innerHTML = `<option value="">Seleccione un grado primero</option>`;
});
