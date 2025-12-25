document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar-dinamico");
    if (!sidebar) return;

    const currentPath = window.location.pathname.toLowerCase().split("?")[0];
    const menuGuardado = localStorage.getItem("menuAbierto");

    const vistas = [
        {
            nombre: "Administración", icono: "ri-shield-user-line", hijos: [
                { nombre: "Socios", ruta: "/Socios" },
                { nombre: "Entrenadores", ruta: "/Administracion/Colaboradores" }
            ]
        },
        {
            nombre: "Usuarios", icono: "ri-user-3-line", hijos: [
                { nombre: "Lista de Usuarios", ruta: "/Usuarios/ListaUsuarios" },
                { nombre: "Roles y Permisos", ruta: "/Usuarios/Roles" },
            ]
        }
    ];

    vistas.forEach(vista => {
        const id = `submenu-${vista.nombre}`;
        let abrir = false;

        vista.hijos.forEach(h => {
            const r = h.ruta.toLowerCase();
            if (currentPath === r || currentPath.startsWith(r + "/") || currentPath.startsWith(r + "?")) abrir = true;
        });

        if (!abrir && menuGuardado === id) abrir = true;

        const div = document.createElement("div");
        div.className = "menu-padre";
        div.innerHTML = `
            <button class="menu-boton" data-bs-toggle="collapse" data-bs-target="#${id}" aria-expanded="${abrir}">
                <div class="d-flex align-items-center gap-2">
                    <i class="${vista.icono}"></i>
                    <span>${vista.nombre}</span>
                </div>
                <i class="ri-arrow-down-s-line flecha" style="transform:rotate(${abrir ? 180 : 0}deg)"></i>
            </button>
            <div id="${id}" class="collapse submenu ${abrir ? 'show' : ''}">
                ${vista.hijos.map(h => {
            const r = h.ruta.toLowerCase();
            const activo = currentPath === r || currentPath.startsWith(r + "/") || currentPath.startsWith(r + "?");
            return `<a href="${h.ruta}" class="submenu-item ${activo ? 'active' : ''}">${h.nombre}</a>`;
        }).join("")}
            </div>
        `;
        sidebar.appendChild(div);

        div.querySelector(".menu-boton").addEventListener("click", () => {
            setTimeout(() => {
                const abierto = div.querySelector(".menu-boton").getAttribute("aria-expanded") === "true";
                abierto ? localStorage.setItem("menuAbierto", id) : localStorage.getItem("menuAbierto") === id && localStorage.removeItem("menuAbierto");
            }, 10);
        });
    });

    document.querySelector(".sidebar").classList.add("initialized");

    sidebar.addEventListener("click", e => {
        const btn = e.target.closest(".menu-boton");
        if (!btn) return;
        const flecha = btn.querySelector(".flecha");
        const exp = btn.getAttribute("aria-expanded") === "true";
        flecha.style.transform = exp ? "rotate(180deg)" : "rotate(0deg)";
    });
});