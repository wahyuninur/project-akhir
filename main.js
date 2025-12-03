// main.js - Global Scripts

// Dark Mode Toggle
function setupDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    // Check for saved dark mode preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    // Apply dark mode if enabled
    if (isDarkMode) {
        body.classList.add('dark-mode');
        if (darkModeToggle) darkModeToggle.textContent = '☀️';
    }
    
    // Toggle dark mode
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDark);
            darkModeToggle.textContent = isDark ? '☀️' : '🌙';
        });
    }
}

// Check user authentication status
function checkAuthStatus() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const authButtons = document.querySelector('.auth-buttons');
    const userMenu = document.querySelector('.user-menu');
    const userName = document.querySelector('.user-name');
    const userAvatar = document.querySelector('.user-menu .avatar');

    if (user) {
        if (authButtons) authButtons.classList.add('hidden');
        if (userMenu) {
            userMenu.classList.remove('hidden');
            if (userName) userName.textContent = user.name;
            if (userAvatar && user.profileImage) {
                userAvatar.src = user.profileImage;
            }
        }
    } else {
        if (authButtons) authButtons.classList.remove('hidden');
        if (userMenu) userMenu.classList.add('hidden');
    }
}

// Global Logout function (accessible everywhere)
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        localStorage.removeItem('currentUser');
        alert('Anda telah berhasil keluar.');
        window.location.href = 'index.html';
    }
}

// Quick search functionality
function initQuickSearch() {
    const quickSearch = document.getElementById('quickSearch');
    const searchBtn = document.querySelector('.search-btn');

    if (quickSearch && searchBtn) {
        const performSearch = () => {
            const query = quickSearch.value.trim();
            if (query) {
                window.location.href = `recipes.html?search=${encodeURIComponent(query)}`;
            }
        };

        searchBtn.addEventListener('click', performSearch);
        quickSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Load recommended recipes for homepage
function loadRecommendedRecipes() {
    const grid = document.getElementById('recommendedRecipes');
    if (!grid) return;

    // Sample recipes data
    const sampleRecipes = [
        {
            id: 1,
            title: "Nasi Goreng",
            image: "recipes/nasgor.jpeg",
            rating: 4.9,
            time: "15 menit",
            difficulty: "Mudah"
        },
        {
            id: 2,
            title: "Rendang",
            image: "recipes/rendang.jpeg",
            rating: 4.8,
            time: "240 menit",
            difficulty: "Sulit"
        },
        {
            id: 3,
            title: "Soto Ayam",
            image: "recipes/sotoayam.jpeg",
            rating: 4.9,
            time: "45 menit",
            difficulty: "Sedang"
        },
        {
            id: 4,
            title: "Martabak Mini",
            image: "recipes/martabakmini.jpeg",
            rating: 4.7,
            time: "20 menit",
            difficulty: "Mudah"
        },
        {
            id: 5,
            title: "Cheesecake Strawberry",
            image: "recipes/strawberrymilk.jpeg",
            rating: 4.9,
            time: "240 menit",
            difficulty: "Sedang"
        },
        {
            id: 6,
            title: "Seblak Kuah Pedas",
            image: "recipes/seblakkuahpedas.jpeg",
            rating: 4.6,
            time: "45 menit",
            difficulty: "Sedang"
        }
    ];

    const recipesToShow = sampleRecipes.slice(0, 6);
    
    grid.innerHTML = recipesToShow.map(recipe => `
        <div class="recipe-card" onclick="viewRecipe(${recipe.id})">
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span class="rating">⭐ ${recipe.rating}</span>
                    <span>${recipe.time}</span>
                    <span>${recipe.difficulty}</span>
                </div>
                <button class="btn btn-primary btn-full">Lihat Resep</button>
            </div>
        </div>
    `).join('');
}

// View recipe function
function viewRecipe(recipeId) {
    window.location.href = `recipe-detail.html?id=${recipeId}`;
}

// Share recipe function
function shareRecipe() {
    const currentUrl = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: document.title,
            url: currentUrl
        }).then(() => {
            console.log('Recipe shared successfully');
        }).catch(console.error);
    } else {
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(currentUrl).then(() => {
            alert('Link resep berhasil disalin ke clipboard!');
        }).catch(() => {
            // Fallback if clipboard API is not available
            const tempInput = document.createElement('input');
            tempInput.value = currentUrl;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            alert('Link resep berhasil disalin ke clipboard!');
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupDarkMode();
    checkAuthStatus();
    initQuickSearch();
    
    // Load recommended recipes only on homepage
    if (document.getElementById('recommendedRecipes')) {
        loadRecommendedRecipes();
    }

    // Setup share button if exists
    const shareButton = document.getElementById('shareRecipe');
    if (shareButton) {
        shareButton.addEventListener('click', shareRecipe);
    }
});