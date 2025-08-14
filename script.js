// ======== LOGIN Y REGISTRO ========

async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  let res = await fetch("api.php", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({action: "login", username, password})
  });
  let data = await res.json();

  if (data.success) {
    document.getElementById("loginForm").classList.remove("active");
    document.getElementById("registerForm").classList.remove("active");
    document.getElementById("mainContent").classList.add("active");
    if (data.isAdmin) {
      document.getElementById("adminLinks").style.display = "block";
    }
  } else {
    alert("Usuario o contraseña incorrectos");
  }
}

async function registrarUsuario() {
  const username = document.getElementById("newUsername").value;
  const password = document.getElementById("newPassword").value;

  if (!username || !password) {
    alert("Debes llenar usuario y contraseña");
    return;
  }

  let res = await fetch("api.php", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({action: "register", username, password})
  });
  let data = await res.json();

  alert(data.message);
  if (data.success) {
    mostrarLogin();
  }
}

function mostrarLogin() {
  document.getElementById("registerForm").classList.remove("active");
  document.getElementById("loginForm").classList.add("active");
}

function mostrarRegistro() {
  document.getElementById("loginForm").classList.remove("active");
  document.getElementById("registerForm").classList.add("active");
}

function logout() {
  location.reload();
}

// ======== FUNCIONES ADMIN ========

async function verUsuarios() {
  let res = await fetch("api.php?action=listUsers");
  let data = await res.json();
  alert("Usuarios registrados:\n" + data.users.join("\n"));
}

async function verRegistros() {
  let res = await fetch("api.php?action=listRecords");
  let data = await res.json();
  alert(JSON.stringify(data.records, null, 2));
}

// ======== FUNCIONES DE REGISTRO DE DÍA ========

async function guardarDia() {
  const registro = {
    fecha: document.getElementById("fechaRegistro").value,
    horaEntrada: document.getElementById("horaEntrada").value,
    horaSalida: document.getElementById("horaSalida").value,
    direccion: document.getElementById("direccion").value,
    tipoVehiculo: document.getElementById("tipoVehiculo").value,
    numeroVehiculo: document.getElementById("numeroVehiculo").value,
    orden: document.getElementById("orden").value,
    personal: document.getElementById("personal").value
  };

  if (!registro.fecha || !registro.horaEntrada || !registro.horaSalida) {
    alert("Por favor completa fecha, hora de entrada y salida.");
    return;
  }

  let res = await fetch("api.php", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({action: "saveRecord", registro})
  });
  let data = await res.json();
  document.getElementById("resultado").innerText = data.message;
}

// ======== UTILIDADES ========

function cargarNumerosVehiculo() {
  const tipo = document.getElementById("tipoVehiculo").value;
  const selectNum = document.getElementById("numeroVehiculo");
  selectNum.innerHTML = "";

  let opciones = [];
  if (tipo === "PK") {
    opciones = ["PK-01", "PK-02", "PK-03"];
  } else if (tipo === "Vactor") {
    opciones = ["VACTOR-01", "VACTOR-02"];
  } else if (tipo === "TV") {
    opciones = ["TV-01", "TV-02"];
  }

  if (opciones.length === 0) {
    selectNum.innerHTML = `<option value="">Seleccione un tipo primero</option>`;
  } else {
    opciones.forEach(o => {
      let opt = document.createElement("option");
      opt.value = o;
      opt.textContent = o;
      selectNum.appendChild(opt);
    });
  }
}

function mostrarHistorial() {
  // Aquí puedes pedir registros al backend si quieres mostrarlos filtrados por fecha
  console.log("Mostrar historial del día: ", document.getElementById("fechaRegistro").value);
}

function mostrarOpcionesCompartir() {
  alert("Aquí iría la lógica para compartir el reporte (PDF, WhatsApp, correo, etc).");
}
