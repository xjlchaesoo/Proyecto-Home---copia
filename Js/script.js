//visualizar dorpdown en sidebar colapsada
const toggleDropdown = (dropdown, menu, isOpen) => {
    dropdown.classList.toggle("open", isOpen);
    menu.style.height = isOpen ? `${menu.scrollHeight}px` : 0;
}

// Cerrar todos los dropdowns abiertos
const closeAllDropdowns = () => {
    document.querySelectorAll(".dropdown-container.open").forEach(openDropdown => {
        toggleDropdown(openDropdown, openDropdown.querySelector(".dropdown-menu"), false);
    });
}
// Inicializar el estado de los dropdowns
document.querySelectorAll(".dropdown-toggle").forEach(dropdownToggle => {
    dropdownToggle.addEventListener('click', e => {
        e.preventDefault();
        const dropdown = e.target.closest(".dropdown-container");
        const menu = dropdown.querySelector(".dropdown-menu");
        const isOpen = dropdown.classList.contains("open");
        closeAllDropdowns(); // Cerrar otros dropdowns abiertos
        toggleDropdown(dropdown, menu, !isOpen); // Alternar el estado
    });
});
// Colapsar sidebar en escritorio
document.querySelectorAll(".sidebar-toggler").forEach(button => {
    button.addEventListener("click", () => {
        closeAllDropdowns();
        document.querySelector(".sidebar").classList.toggle("collapsed");
    });
});

// Abrir sidebar en móviles
document.querySelectorAll(".sidebar-menu-button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".sidebar").classList.add("open");
        document.querySelector(".sidebar-backdrop").style.display = "block";
    });
});

// Cerrar sidebar al hacer clic en el backdrop
document.querySelector(".sidebar-backdrop")?.addEventListener("click", () => {
    document.querySelector(".sidebar").classList.remove("open");
    document.querySelector(".sidebar-backdrop").style.display = "none";
});

// Colapsar sidebar automáticamente en pantallas pequeñas
if(window.innerWidth <= 1024) {
    document.querySelector(".sidebar").classList.toggle("collapsed");
}

// --------------------------
//       MAIN PRINCIPAL     //
//-------------------------//

// Búsqueda en tabla
function searchWork() {
  const workName = document.getElementById("workName").value.toLowerCase();
  const course = document.getElementById("courseSelect").value;
  const rows = document.querySelectorAll("#workTable tr");

  rows.forEach(row => {
    const nameCell = row.cells[0].textContent.toLowerCase();
    const courseCell = row.cells[1].textContent;

    if ((workName === "" || nameCell.includes(workName)) &&
        (course === "" || courseCell === course)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}

//botones de filtro//

document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('activo'));
    this.classList.add('activo');
  });
});

// Dropdown de perfil de usuario
(function () {
  const profileBtn = document.getElementById('userProfileBtn');
  const profileMenu = document.getElementById('userProfileMenu');

  if (profileBtn && profileMenu) {
    profileBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      profileMenu.classList.toggle('show');
    });

    // Cerrar si se hace clic fuera
    document.addEventListener('click', function (e) {
      if (!profileMenu.contains(e.target) && !profileBtn.contains(e.target)) {
        profileMenu.classList.remove('show');
      }
    });
  }
})();

// seleccionar boton y redirigir a otra hoja//
document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', function() {
    // Activar el botón y opacar los demás
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('activo'));
    this.classList.add('activo');
    // Redirigir
    const url = this.getAttribute('data-url');
    if (url) window.location.href = url;
  });
});

// Activar el botón correspondiente a la página actual al cargar
document.querySelectorAll('.filters button').forEach(btn => {
  const url = btn.getAttribute('data-url');
  if (url && window.location.pathname.endsWith(url)) {
    btn.classList.add('activo');
  }
  // Evento para cambiar de página y activar el botón
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('activo'));
    this.classList.add('activo');
    if (url) window.location.href = url;
  });
});

   // Función para simular inicio de sesión
    function login() {
      showSection('home-section');
      return false;
    }
    
    // Función para cerrar sesión
    function logout() {
      showSection('login-section');
      return false;
    }
