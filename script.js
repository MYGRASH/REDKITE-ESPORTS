// Functionality to toggle mobile navigation menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// Event listener for the menu icon click
menuToggle.addEventListener('click', () => {
    // Toggles the 'active' class on the navigation links list
    navLinks.classList.toggle('active');

    // Optionally change the menu icon (e.g., from bars to times 'X' on open)
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close mobile menu when a link is clicked
navLinks.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});