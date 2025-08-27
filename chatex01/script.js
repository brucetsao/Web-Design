function toggleSubmenu(id) {
    const submenu = document.getElementById(id);
    const allSubmenus = document.querySelectorAll('.submenu');
    allSubmenus.forEach(sm => {
        if (sm !== submenu) {
            sm.style.display = 'none';
        }
    });
    submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
}