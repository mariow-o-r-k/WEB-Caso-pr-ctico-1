document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const toggleMoreInfoButton = document.getElementById('toggleMoreInfo');
    const moreInfoCollapsible = document.querySelector('.more-info-collapsible');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    const themeToggle = document.getElementById('theme-toggle');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            // Obtener el ID del objetivo (ej: #inicio)
            const targetId = this.getAttribute('href').substring(1);

            // Quitar la clase 'active' de todos los enlaces y páginas
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));

            // Añadir la clase 'active' al enlace clickeado y a la página correspondiente
            this.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Funcionalidad para el botón "Ver más"
    if (toggleMoreInfoButton && moreInfoCollapsible) {
        toggleMoreInfoButton.addEventListener('click', function() {
            moreInfoCollapsible.classList.toggle('expanded');
            this.textContent = moreInfoCollapsible.classList.contains('expanded') ? 'Ver menos' : 'Ver más';
        });
    }

    // Funcionalidad para ocultar/mostrar el menú lateral
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            document.body.classList.toggle('sidebar-collapsed');

            const icon = this.querySelector('i');
            // Cambia el icono según el estado del menú
            if (document.body.classList.contains('sidebar-collapsed')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        });
    }

    // Funcionalidad para el cambio de tema (dark/light mode)
    const themeLabel = document.getElementById('theme-label');
    function setTheme(isDark) {
        if (isDark) {
            document.body.classList.add('dark-mode');
            themeLabel.textContent = 'Cambiar a modo light';
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            themeLabel.textContent = 'Cambiar a modo dark';
            localStorage.setItem('theme', 'light');
        }
        themeToggle.checked = isDark;
    }

    if (themeToggle && themeLabel) {
        themeToggle.addEventListener('change', function() {
            setTheme(this.checked);
        });

        // Cargar el tema guardado al iniciar la página
        const savedTheme = localStorage.getItem('theme') === 'dark';
        // Asegurarse de que el icono del menú sea el correcto al cargar la página
        if (sidebarToggle) {
            const icon = sidebarToggle.querySelector('i');
            if (document.body.classList.contains('sidebar-collapsed')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
        setTheme(savedTheme);
    }
});