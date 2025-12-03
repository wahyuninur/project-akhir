// Profile Management JavaScript

// Fungsi untuk melihat resep
function viewRecipe(recipeId) {
    window.location.href = `recipe-detail.html?id=${recipeId}`;
}

// Display recipes in grid
function displayRecipes(container, recipes) {
    if (!container) return;

    container.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="viewRecipe(${recipe.id})">
            <img src="${recipe.image || 'images/default-recipe.jpg'}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span class="rating">⭐ ${recipe.rating || '4.5'}</span>
                    <span>${recipe.time}</span>
                    <span>${recipe.difficulty}</span>
                </div>
                <button class="btn btn-primary btn-full">Lihat Resep</button>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Profile.js loaded!');
    checkProfileAuth();
    loadProfileData();
    loadUserRecipes();
    loadProfileSavedRecipes();
    setupDarkMode();
    setupProfileImageUpload();
});

// Load delete system
    if (window.deleteRecipeSystem && window.deleteRecipeSystem.init) {
        window.deleteRecipeSystem.init();
    }

// Setup dark mode
function setupDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    if (darkModeToggle) {
        const isDarkMode = localStorage.getItem('darkMode') === 'true';

        if (isDarkMode) {
            body.classList.add('dark-mode');
            darkModeToggle.textContent = '☀️';
        }

        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDark);
            darkModeToggle.textContent = isDark ? '☀️' : '🌙';
        });
    }
}

// Setup profile image upload
function setupProfileImageUpload() {
    const uploadInput = document.getElementById('profileImageUpload');
    const profileImage = document.getElementById('profileImage');
    const avatarImages = document.querySelectorAll('.avatar');
    
    if (uploadInput && profileImage) {
        uploadInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    
                    reader.onload = function(e) {
                        const imageUrl = e.target.result;
                        
                        // Update profile image
                        profileImage.src = imageUrl;
                        
                        // Update all avatar images in navigation
                        avatarImages.forEach(avatar => {
                            avatar.src = imageUrl;
                        });
                        
                        // Save to localStorage
                        const user = JSON.parse(localStorage.getItem('currentUser'));
                        if (user) {
                            user.profileImage = imageUrl;
                            localStorage.setItem('currentUser', JSON.stringify(user));
                            
                            // Update users array
                            const users = JSON.parse(localStorage.getItem('users')) || [];
                            const userIndex = users.findIndex(u => u.id === user.id);
                            if (userIndex > -1) {
                                users[userIndex].profileImage = imageUrl;
                                localStorage.setItem('users', JSON.stringify(users));
                            }
                        }
                        
                        // Show success message
                        showSuccessMessage('Foto profil berhasil diubah!');
                    };
                    
                    reader.readAsDataURL(file);
                } else {
                    alert('Harap pilih file gambar yang valid (JPG, PNG, GIF)');
                }
            }
        });
    }
}

// Show success message
function showSuccessMessage(message) {
    // Remove existing success message
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = message;
    
    const profileHeader = document.querySelector('.profile-header');
    if (profileHeader) {
        profileHeader.parentNode.insertBefore(successMessage, profileHeader.nextSibling);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 3000);
    }
}

// Check if user is authenticated for profile
function checkProfileAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const loginRequired = document.getElementById('loginRequired');
    const profileContent = document.getElementById('profileContent');
    const authButtons = document.querySelector('.auth-buttons');
    const userMenu = document.querySelector('.user-menu');
    const userName = document.querySelector('.user-name');

    console.log('Checking auth for profile...', user);

    if (!user) {
        console.log('No user found, showing login required');
        if (loginRequired) loginRequired.classList.remove('hidden');
        if (profileContent) profileContent.classList.add('hidden');
        if (authButtons) authButtons.classList.remove('hidden');
        if (userMenu) userMenu.classList.add('hidden');
    } else {
        console.log('User found:', user.name);
        if (loginRequired) loginRequired.classList.add('hidden');
        if (profileContent) profileContent.classList.remove('hidden');
        if (authButtons) authButtons.classList.add('hidden');
        if (userMenu) {
            userMenu.classList.remove('hidden');
            if (userName) userName.textContent = user.name;
            
            // Load profile image if exists
            const avatarImages = userMenu.querySelectorAll('.avatar');
            if (user.profileImage) {
                avatarImages.forEach(avatar => {
                    avatar.src = user.profileImage;
                });
            }
        }
    }
}

// Load profile data
function loadProfileData() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        console.log('No user data to load');
        return;
    }

    console.log('Loading profile data for:', user.name);

    // Update profile information
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    const joinDate = document.getElementById('joinDate');
    const profileImage = document.getElementById('profileImage');
    const avatarImages = document.querySelectorAll('.avatar');

    if (profileName) profileName.textContent = user.name;
    if (profileEmail) profileEmail.textContent = user.email;
    
    // Load profile image if exists
    if (user.profileImage) {
        if (profileImage) profileImage.src = user.profileImage;
        avatarImages.forEach(avatar => {
            avatar.src = user.profileImage;
        });
    }
    
    const joinDateFormatted = new Date(user.joinDate || new Date().toISOString()).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long'
    });
    
    if (joinDate) joinDate.textContent = joinDateFormatted;

    // Calculate stats -> DISABLE
    // calculateProfileStats(user.id);
}

// Calculate user statistics
function calculateProfileStats(userId) {
    console.log('Calculating stats for user:', userId);
    
    // Recipes count
    const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
    const recipes = userRecipes[userId] || [];
    const recipesCount = document.getElementById('recipesCount');
    if (recipesCount) recipesCount.textContent = recipes.length;

    // Saved recipes count
    const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || {};
    const saved = savedRecipes[userId] || [];
    const savedCount = document.getElementById('savedCount');
    if (savedCount) savedCount.textContent = saved.length;

    // Likes count
    const totalLikes = recipes.reduce((sum, recipe) => sum + (recipe.likes || 0), 0);
    const likesCount = document.getElementById('likesCount');
    if (likesCount) likesCount.textContent = totalLikes;

    console.log('Stats - Recipes:', recipes.length, 'Saved:', saved.length, 'Likes:', totalLikes);
}

// Load user's recipes
function loadUserRecipes() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        console.log('No user, skipping user recipes');
        return;
    }

    const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
    const recipes = userRecipes[user.id] || [];
    const grid = document.getElementById('userRecipesGrid');
    const noRecipes = document.getElementById('noUserRecipes');

    console.log('Loading user recipes:', recipes);

    if (!grid || !noRecipes) {
        console.log('Grid elements not found');
        return;
    }

    if (recipes.length === 0) {
        console.log('No user recipes, showing empty state');
        grid.classList.add('hidden');
        noRecipes.classList.remove('hidden');
    } else {
        console.log('Displaying user recipes');
        grid.classList.remove('hidden');
        noRecipes.classList.add('hidden');
        displayRecipes(grid, recipes);
    }
}

// Load user's saved recipes for profile
function loadProfileSavedRecipes() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        console.log('No user, skipping saved recipes');
        return;
    }

    const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || {};
    const savedIds = savedRecipes[user.id] || [];
    
    // Sample recipes data
    const sampleRecipes = {
        1: { id: 1, title: "Nasi Goreng", image: "recipes/nasgor.jpeg", rating: 4.9, time: "15 menit", difficulty: "Mudah" },
        2: { id: 2, title: "Rendang", image: "recipes/rendang.jpeg", rating: 4.8, time: "240 menit", difficulty: "Sulit" },
        3: { id: 3, title: "Soto Ayam", image: "recipes/sotoayam.jpeg", rating: 4.9, time: "45 menit", difficulty: "Sedang" },
        4: { id: 4, title: "Martabak Mini", image: "recipes/martabakmini.jpeg", rating: 4.7, time: "20 menit", difficulty: "Mudah" },
        5: { id: 5, title: "Cheesekace Strawberry", image: "recipes/strawberrymilk.jpeg", rating: 4.9, time: "240 menit", difficulty: "Sedang" },
        6: { id: 6, title: "Seblak Kuah Pedas", image: "recipes/seblakkuahpedas.jpeg", rating: 4.6, time: "45 menit", difficulty: "Sedang" },
        7: { id: 7, title: "Pudding Coklat", image: "recipes/pudingcoklate.jpeg", rating: 4.9, time: "20 menit", difficulty: "Mudah"},
        8: { id: 8, title: "Mango Creamy", image: "recipes/mangocreamy.jpeg", rating: 4.8, time: "12 menit", difficulty: "Mudah"},
        9: { id: 9, title: "Brown Sugar Jelly Milk", image: "recipes/brownsugarjellymilk.jpeg", rating: 4.9, time: "12 menit", difficulty: "Mudah"},
        10: { id: 10, title: "Brownies Panggang", image: "recipes/brownies.jpg", rating: 4.8, time: "45 menit", difficulty: "Mudah"},
        11: { id: 11, title: "Sate Taichan", image: "recipes/satetaichan.jpg", rating: 4.7, time: "30 menit", difficulty: "Mudah"},
        12: { id: 12, title: "Kentang Spiral Crispy", image: "recipes/kentangspiral.jpg", rating: 4.8, time: "25 menit", difficulty: "Mudah"},
        13: { id: 13, title: "Kebab Mini", image: "recipes/kebabmini.jpg", rating: 4.7, time: "20 menit", difficulty: "Mudah"},
        14: { id: 14, title: "Milk Tea Brown Sugar", image: "recipes/milkteasugar.jpg", rating: 4.8, time: "15 menit", difficulty: "Mudah"},
        15: { id: 15, title: "Jus Alpukat Coklat", image: "recipes/avocado.jpg", rating: 4.7, time: "10 menit", difficulty: "Mudah"},
        16: { id: 16, title: "Lemon Tea Honey", image: "recipes/lemontea.jpg", rating: 4.8, time: "10 menit", difficulty: "Mudah"},
        17: { id: 17, title: "Chicken Teriyaki", image: "recipes/ayamteriyaki.jpg", rating: 4.8, time: "35 menit", difficulty: "Mudah"},
        18: { id: 18, title: "Kimchi Fried Rich", image: "recipes/kimchifried.jpg", rating: 4.7, time: "20 menit", difficulty: "Sedang"},
        19: { id: 19, title: "Ayam Geprek", image: "recipes/ayamgeprek.jpg", rating: 4.8, time: "30 menit", difficulty: "Mudah"},
        20: { id: 20, title: "Sayur Lodeh", image: "recipes/sayurlodeh.jpg", rating: 4.7, time: "40 menit", difficulty: "Sedang"},
        21: { id: 21, title: "Soto Betawi", image: "recipes/sotobetawi.jpg", rating: 4.8, time: "90 menit", difficulty: "Sedang"}
    };

    // Get user recipes too
    const userRecipesData = JSON.parse(localStorage.getItem('userRecipes')) || {};
    const userRecipes = userRecipesData[user.id] || [];

    // Combine all recipes
    const allRecipes = { ...sampleRecipes };
    userRecipes.forEach(recipe => {
        allRecipes[recipe.id] = recipe;
    });

    const savedRecipeData = savedIds.map(id => allRecipes[id]).filter(recipe => recipe);
    
    const grid = document.getElementById('profileSavedRecipesGrid');
    const noSaved = document.getElementById('noProfileSavedRecipes');

    console.log('Loading saved recipes:', savedRecipeData);

    if (!grid || !noSaved) {
        console.log('Saved recipes grid elements not found');
        return;
    }

    if (savedRecipeData.length === 0) {
        console.log('No saved recipes, showing empty state');
        grid.classList.add('hidden');
        noSaved.classList.remove('hidden');
    } else {
        console.log('Displaying saved recipes');
        grid.classList.remove('hidden');
        noSaved.classList.add('hidden');
        displayRecipes(grid, savedRecipeData);
    }
}

// Profile image change
function changeProfileImage() {
    const uploadInput = document.getElementById('profileImageUpload');
    if (uploadInput) {
        uploadInput.click();
    }
}

// Edit profile
function editProfile() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Silakan masuk terlebih dahulu!');
        return;
    }

    const newName = prompt('Masukkan nama baru:', user.name);
    
    if (newName && newName.trim() !== '') {
        // Update user data
        user.name = newName.trim();
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Update users array
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex > -1) {
            users[userIndex].name = newName.trim();
            localStorage.setItem('users', JSON.stringify(users));
        }
        
        // Update UI
        document.getElementById('profileName').textContent = newName.trim();
        const userNameElements = document.querySelectorAll('.user-name');
        userNameElements.forEach(element => {
            element.textContent = newName.trim();
        });
        
        showSuccessMessage('Profil berhasil diperbarui!');
        loadUserRecipes(); // Reload to reflect changes
    }
}

// Change password
function changePassword() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Silakan masuk terlebih dahulu!');
        return;
    }

    const currentPassword = prompt('Masukkan password saat ini:');
    if (!currentPassword) return;

    if (currentPassword !== user.password) {
        alert('Password saat ini salah!');
        return;
    }

    const newPassword = prompt('Masukkan password baru:');
    if (!newPassword) return;

    const confirmPassword = prompt('Konfirmasi password baru:');
    if (newPassword !== confirmPassword) {
        alert('Password baru tidak cocok!');
        return;
    }

    if (newPassword.length < 6) {
        alert('Password harus minimal 6 karakter!');
        return;
    }

    // Update password
    user.password = newPassword;
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    // Update users array
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex > -1) {
        users[userIndex].password = newPassword;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    showSuccessMessage('Password berhasil diubah!');
}

// Logout function
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        localStorage.removeItem('currentUser');
        alert('Anda telah berhasil keluar.');
        window.location.href = 'index.html';
    }
}





// Tambahkan kode berikut pada bagian akhir file profile.js (sebelum penutup)

// Setup delete system
if (window.deleteRecipeSystem && window.deleteRecipeSystem.init) {
    window.deleteRecipeSystem.init();
}

// Update displayRecipes untuk menambahkan data attribute
function displayRecipes(container, recipes) {
    if (!container) return;

    container.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="viewRecipe(${recipe.id})" data-recipe-id="${recipe.id}">
            <img src="${recipe.image || 'images/default-recipe.jpg'}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span class="rating">⭐ ${recipe.rating || '4.5'}</span>
                    <span>${recipe.time}</span>
                    <span>${recipe.difficulty}</span>
                </div>
                <button class="btn btn-primary btn-full">Lihat Resep</button>
            </div>
        </div>
    `).join('');

    // Load tombol hapus setelah rendering
    setTimeout(() => {
        if (window.deleteRecipeSystem && window.deleteRecipeSystem.loadDeleteButtons) {
            window.deleteRecipeSystem.loadDeleteButtons();
        }
    }, 100);
}