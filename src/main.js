
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './style.css';

const espacios = [
  {
    id: 1,
    nombre: 'Sala de Cómputo',
    categoria: 'Laboratorio',
    capacidad: 30,
    tarifa: 5,
    equipo: '30 computadoras, proyector y WiFi',
    icono: '💻'
  },
  {
    id: 2,
    nombre: 'Auditorio Pequeño',
    categoria: 'Auditorio',
    capacidad: 50,
    tarifa: 12,
    equipo: 'Micrófono, parlantes y proyector',
    icono: '🎤'
  },
  {
    id: 3,
    nombre: 'Sala de Reuniones',
    categoria: 'Reunión',
    capacidad: 12,
    tarifa: 8,
    equipo: 'Mesa, sillas y pantalla',
    icono: '🤝'
  },
  {
    id: 4,
    nombre: 'Laboratorio de Redes',
    categoria: 'Laboratorio',
    capacidad: 20,
    tarifa: 10,
    equipo: 'Routers, switches y computadoras',
    icono: '🌐'
  },
  {
    id: 5,
    nombre: 'Cabina de Grabación',
    categoria: 'Multimedia',
    capacidad: 5,
    tarifa: 7,
    equipo: 'Micrófonos y aislamiento acústico',
    icono: '🎧'
  }
];

document.querySelector('#app').innerHTML = `
  <nav class="navbar navbar-dark">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#">🏫 AulaReserve</a>
      <span class="text-white">Sistema de reservas académicas</span>
    </div>
  </nav>

  <header class="hero text-center">
    <div class="container">
      <h1>Reserva tu espacio ideal</h1>
      <p>Encuentra y reserva salas y laboratorios fácilmente.</p>
    </div>
  </header>

  <main class="container py-5">
    <h2 class="section-title mb-4">Nuestros espacios</h2>

    <div class="row g-3 mb-4">
      <div class="col-md-5">
        <input type="text" id="buscar" class="form-control"
          placeholder="Buscar una sala...">
      </div>
      <div class="col-md-4">
        <select id="categoria" class="form-select">
          <option value="">Todas las categorías</option>
          <option value="Laboratorio">Laboratorio</option>
          <option value="Auditorio">Auditorio</option>
          <option value="Reunión">Reunión</option>
          <option value="Multimedia">Multimedia</option>
        </select>
      </div>
      <div class="col-md-3">
        <select id="capacidad" class="form-select">
          <option value="0">Cualquier capacidad</option>
          <option value="10">10 personas o más</option>
          <option value="20">20 personas o más</option>
          <option value="30">30 personas o más</option>
        </select>
      </div>
    </div>

    <div class="row g-4" id="catalogo"></div>

    <section class="mt-5">
      <h2 class="section-title">Realizar una reserva</h2>
      
<div class="card shadow-sm border-0 p-4">
  <form id="formReserva">
    <div id="alertaReserva"></div>

    <div class="row g-3">
      <div class="col-md-6">
        <label class="form-label fw-bold">Seleccionar espacio</label>
        <select id="espacio" class="form-select" required>
          <option value="">Seleccione una sala</option>
          ${espacios.map(e => `
            <option value="${e.id}">
              ${e.nombre} - $${e.tarifa}/hora
            </option>
          `).join('')}
        </select>
      </div>

      <div class="col-md-6">
        <label class="form-label fw-bold">Fecha de reserva</label>
        <input type="date" id="fecha" class="form-control" required>
      </div>

      <div class="col-md-6">
        <label class="form-label fw-bold">Hora de inicio</label>
        <input type="time" id="hora" class="form-control" required>
      </div>

      <div class="col-md-6">
        <label class="form-label fw-bold">Cantidad de horas</label>
        <input type="number" id="horas" class="form-control"
          min="1" max="12" value="1" required>
      </div>

      <div class="col-12">
        <div class="form-check">
          <input type="checkbox" id="extra" class="form-check-input">
          <label class="form-check-label" for="extra">
            Incluir equipamiento extra (+$3 por hora)
          </label>
        </div>
      </div>
    </div>

    <hr class="my-4">

    <h5 class="fw-bold">Resumen de cotización</h5>

    <div class="resumen-precio">
      <p>Subtotal: <strong id="subtotal">$0.00</strong></p>
      <p>Recargo equipamiento: <strong id="recargoExtra">$0.00</strong></p>
      <p>Recargo nocturno: <strong id="recargoNocturno">$0.00</strong></p>
      <p>Recargo fin de semana: <strong id="recargoFin">$0.00</strong></p>
      <hr>
      <h4>Total: <span id="total">$0.00</span></h4>
    </div>

    <button type="submit" class="btn btn-primary mt-3 w-100">
      Confirmar reserva
    </button>
  </form>
</div>

    </section>

    <section class="mt-5">
      <h2 class="section-title">Mis reservas</h2>
      <div id="listaReservas"></div>
    </section>
  </main>

  <footer class="text-center py-4">
    <p class="mb-0">AulaReserve © 2026 | Sistema de reservas académicas</p>
  </footer>
`;

function mostrarEspacios(lista) {
  const catalogo = document.querySelector('#catalogo');

  if (lista.length === 0) {
    catalogo.innerHTML = `
      <div class="col-12">
        <div class="alert alert-warning">
          No se encontraron espacios disponibles.
        </div>
      </div>`;
    return;
  }

  catalogo.innerHTML = lista.map(espacio => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm espacio-card">
        <div class="card-body">
          <div class="icono-espacio">${espacio.icono}</div>
          <h5 class="card-title mt-3">${espacio.nombre}</h5>
          <span class="badge text-bg-primary">${espacio.categoria}</span>
          <p class="mt-3 mb-1">👥 Capacidad: ${espacio.capacidad} personas</p>
          <p class="mb-1">🛠️ ${espacio.equipo}</p>
          <p class="precio mt-3">$${espacio.tarifa.toFixed(2)} por hora</p>
          <span class="badge text-bg-success">Disponible</span>
        </div>
      </div>
    </div>
  `).join('');
}

function filtrarEspacios() {
  const texto = document.querySelector('#buscar').value.toLowerCase();
  const categoria = document.querySelector('#categoria').value;
  const capacidad = Number(document.querySelector('#capacidad').value);

  const resultado = espacios.filter(espacio =>
    (
      espacio.nombre.toLowerCase().includes(texto) ||
      espacio.equipo.toLowerCase().includes(texto)
    ) &&
    (categoria === '' || espacio.categoria === categoria) &&
    espacio.capacidad >= capacidad
  );

  mostrarEspacios(resultado);
}

document.querySelector('#buscar').addEventListener('input', filtrarEspacios);
document.querySelector('#categoria').addEventListener('change', filtrarEspacios);
document.querySelector('#capacidad').addEventListener('change', filtrarEspacios);


// CÁLCULO AUTOMÁTICO DE RESERVAS

const campoEspacio = document.querySelector('#espacio');
const campoFecha = document.querySelector('#fecha');
const campoHora = document.querySelector('#hora');
const campoHoras = document.querySelector('#horas');
const campoExtra = document.querySelector('#extra');

function calcularReserva() {
  const espacio = espacios.find(
    e => e.id === Number(campoEspacio.value)
  );

  const horas = Number(campoHoras.value);
  const fecha = campoFecha.value;
  const hora = campoHora.value;

  if (!espacio || !fecha || !hora ||
      !Number.isInteger(horas) || horas < 1 || horas > 12) {
    document.querySelector('#subtotal').textContent = '$0.00';
    document.querySelector('#recargoExtra').textContent = '$0.00';
    document.querySelector('#recargoNocturno').textContent = '$0.00';
    document.querySelector('#recargoFin').textContent = '$0.00';
    document.querySelector('#total').textContent = '$0.00';
    return;
  }

  const subtotal = espacio.tarifa * horas;
  const extra = campoExtra.checked ? 3 * horas : 0;

  const horaInicio = Number(hora.split(':')[0]);
  const nocturno = (horaInicio >= 18 || horaInicio < 6)
    ? subtotal * 0.20 : 0;

  const fechaSeleccionada = new Date(`${fecha}T12:00:00`);
  const dia = fechaSeleccionada.getDay();

  const finSemana = (dia === 0 || dia === 6)
    ? subtotal * 0.15 : 0;

  const total = subtotal + extra + nocturno + finSemana;

  document.querySelector('#subtotal').textContent =
    `$${subtotal.toFixed(2)}`;

  document.querySelector('#recargoExtra').textContent =
    `$${extra.toFixed(2)}`;

  document.querySelector('#recargoNocturno').textContent =
    `$${nocturno.toFixed(2)}`;

  document.querySelector('#recargoFin').textContent =
    `$${finSemana.toFixed(2)}`;

  document.querySelector('#total').textContent =
    `$${total.toFixed(2)}`;
}

// Actualizar cálculos cuando cambien los campos

campoEspacio.addEventListener('change', calcularReserva);
campoFecha.addEventListener('change', calcularReserva);
campoHora.addEventListener('input', calcularReserva);
campoHoras.addEventListener('input', calcularReserva);
campoExtra.addEventListener('change', calcularReserva);

// Evitar que el formulario recargue la página

// GESTIÓN Y ALMACENAMIENTO DE RESERVAS

let reservas = JSON.parse(localStorage.getItem('reservasAula')) || [];

// Guardar las reservas en el navegador
function guardarReservas() {
  localStorage.setItem('reservasAula', JSON.stringify(reservas));
}

// Mostrar las reservas
function mostrarReservas() {
  const contenedor = document.querySelector('#listaReservas');

  if (reservas.length === 0) {
    contenedor.innerHTML = `
      <div class="alert alert-info text-center">
        Todavía no tienes reservas registradas.
      </div>
    `;
    return;
  }

  contenedor.innerHTML = `
    <div class="table-responsive">
      <table class="table table-striped table-hover align-middle">
        <thead class="table-dark">
          <tr>
            <th>Espacio</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Horas</th>
            <th>Total</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          ${reservas.map(reserva => `
            <tr>
              <td>${reserva.nombre}</td>
              <td>${reserva.fecha}</td>
              <td>${reserva.hora}</td>
              <td>${reserva.horas}</td>
              <td class="fw-bold text-success">
                $${reserva.total.toFixed(2)}
              </td>
              <td>
                <button class="btn btn-danger btn-sm"
                  data-id="${reserva.id}">
                  Cancelar
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// Registrar una nueva reserva
document.querySelector('#formReserva').addEventListener('submit', (e) => {
  e.preventDefault();

  const alerta = document.querySelector('#alertaReserva');
  const espacio = espacios.find(
    item => item.id === Number(campoEspacio.value)
  );

  const fecha = campoFecha.value;
  const hora = campoHora.value;
  const horas = Number(campoHoras.value);

  const hoy = new Date();
  const fechaHoy = [
    hoy.getFullYear(),
    String(hoy.getMonth() + 1).padStart(2, '0'),
    String(hoy.getDate()).padStart(2, '0')
  ].join('-');

  // Validaciones
  if (!espacio || !fecha || !hora || !Number.isInteger(horas) ||
      horas < 1 || horas > 12) {
    alerta.innerHTML = `
      <div class="alert alert-danger">
        Por favor, completa todos los campos correctamente.
      </div>
    `;
    return;
  }

  if (fecha < fechaHoy) {
    alerta.innerHTML = `
      <div class="alert alert-danger">
        No puedes reservar en una fecha pasada.
      </div>
    `;
    return;
  }

  const horaInicio = Number(hora.split(':')[0]);
  const horaFin = horaInicio + horas;

  if (horaFin > 24) {
    alerta.innerHTML = `
      <div class="alert alert-danger">
        La reserva no puede superar las 24:00 horas.
      </div>
    `;
    return;
  }

  // Calcular los valores de la reserva
  const subtotal = espacio.tarifa * horas;
  const extra = campoExtra.checked ? 3 * horas : 0;
  const nocturno = (horaInicio >= 18 || horaInicio < 6)
    ? subtotal * 0.20 : 0;

  const fechaSeleccionada = new Date(`${fecha}T12:00:00`);
  const dia = fechaSeleccionada.getDay();

  const finSemana = (dia === 0 || dia === 6)
    ? subtotal * 0.15 : 0;

  const total = subtotal + extra + nocturno + finSemana;

  const nuevaReserva = {
    id: Date.now(),
    nombre: espacio.nombre,
    fecha: fecha,
    hora: hora,
    horas: horas,
    total: total
  };

  reservas.push(nuevaReserva);
  guardarReservas();
  mostrarReservas();

  alerta.innerHTML = `
    <div class="alert alert-success">
      ¡Reserva registrada correctamente!
    </div>
  `;

  // Limpiar el formulario
  document.querySelector('#formReserva').reset();
  calcularReserva();
});

// Cancelar reservas
document.querySelector('#listaReservas').addEventListener('click', (e) => {
  if (e.target.matches('button[data-id]')) {
    const id = Number(e.target.dataset.id);

    reservas = reservas.filter(reserva => reserva.id !== id);

    guardarReservas();
    mostrarReservas();
  }
});

// Mostrar las reservas guardadas al abrir la página
mostrarReservas();


mostrarEspacios(espacios);
