// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', function() {
    const darkModeBtn = document.querySelector('.dark-mode-btn');
    const html = document.documentElement;
    
    // Cek preferensi user dari localStorage
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    // Set initial mode
    if (isDarkMode) {
        html.setAttribute('data-theme', 'dark');
    }
    
    // Toggle dark mode
    darkModeBtn.addEventListener('click', function() {
        if (html.getAttribute('data-theme') === 'dark') {
            html.removeAttribute('data-theme');
            localStorage.setItem('darkMode', 'false');
        } else {
            html.setAttribute('data-theme', 'dark');
            localStorage.setItem('darkMode', 'true');
        }
    });
});


// Smooth scroll untuk footer links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll untuk semua link yang mengarah ke #id
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});