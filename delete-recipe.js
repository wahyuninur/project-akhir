// delete-recipe.js - Sistem Hapus Resep

const deleteRecipeSystem = {
    // Inisialisasi sistem
    init: function() {
        this.setupDeleteButton();
        this.setupModal();
        this.loadDeleteButtons();
    },

    // Setup tombol hapus di detail resep
    setupDeleteButton: function() {
        const deleteButton = document.getElementById('deleteRecipeBtn');
        if (deleteButton) {
            deleteButton.addEventListener('click', () => {
                const urlParams = new URLSearchParams(window.location.search);
                const recipeId = parseInt(urlParams.get('id'));
                this.showDeleteModal(recipeId);
            });
        }
    },

    // Setup modal konfirmasi
    setupModal: function() {
        // Buat modal jika belum ada
        if (!document.getElementById('deleteRecipeModal')) {
            const modalHTML = `
                <div id="deleteRecipeModal" class="modal hidden">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>Konfirmasi Hapus Resep</h3>
                            <button class="modal-close" onclick="window.deleteRecipeSystem.hideModal()">×</button>
                        </div>
                        <div class="modal-body">
                            <p>Apakah Anda yakin ingin menghapus resep ini? Tindakan ini tidak dapat dibatalkan.</p>
                        </div>
                        <div class="modal-footer">
                            <button class="btn btn-outline" onclick="window.deleteRecipeSystem.hideModal()">Batal</button>
                            <button id="confirmDeleteBtn" class="btn btn-danger">Hapus Resep</button>
                        </div>
                    </div>
                </div>
                <div class="modal-overlay hidden" id="modalOverlay" onclick="window.deleteRecipeSystem.hideModal()"></div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHTML);
        }
    },

    // Tampilkan modal
    showModal: function() {
        document.getElementById('deleteRecipeModal').classList.remove('hidden');
        document.getElementById('modalOverlay').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    },

    // Sembunyikan modal
    hideModal: function() {
        document.getElementById('deleteRecipeModal').classList.add('hidden');
        document.getElementById('modalOverlay').classList.add('hidden');
        document.body.style.overflow = 'auto';
    },

    // Tampilkan modal untuk resep tertentu
    showDeleteModal: function(recipeId) {
        this.showModal();
        
        // Setup tombol konfirmasi
        const confirmBtn = document.getElementById('confirmDeleteBtn');
        confirmBtn.onclick = () => {
            this.deleteRecipe(recipeId);
            this.hideModal();
        };
    },

    // Hapus resep
    deleteRecipe: function(recipeId) {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (!user) {
            alert('Silakan masuk terlebih dahulu!');
            return;
        }

        const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
        if (!userRecipes[user.id]) {
            alert('Resep tidak ditemukan!');
            return;
        }

        // Filter resep yang akan dihapus
        const originalLength = userRecipes[user.id].length;
        userRecipes[user.id] = userRecipes[user.id].filter(recipe => recipe.id !== recipeId);
        
        if (userRecipes[user.id].length === originalLength) {
            alert('Resep tidak ditemukan!');
            return;
        }

        // Simpan perubahan
        localStorage.setItem('userRecipes', JSON.stringify(userRecipes));

        // Hapus dari saved recipes semua user
        this.removeFromAllSavedRecipes(recipeId);

        alert('Resep berhasil dihapus!');
        
        // Redirect ke halaman profil
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 1000);
    },

    // Hapus resep dari semua saved recipes
    removeFromAllSavedRecipes: function(recipeId) {
        const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || {};
        
        Object.keys(savedRecipes).forEach(userId => {
            if (savedRecipes[userId]) {
                savedRecipes[userId] = savedRecipes[userId].filter(id => id !== recipeId);
            }
        });
        
        localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    },

    // Cek dan tampilkan tombol hapus jika user adalah pemilik resep
    checkAndShowDeleteButton: function(recipeId, authorId) {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        
        if (user && user.id === authorId) {
            // Tambahkan tombol hapus jika belum ada
            const recipeActions = document.querySelector('.recipe-actions');
            if (recipeActions && !document.getElementById('deleteRecipeBtn')) {
                const deleteBtn = document.createElement('button');
                deleteBtn.id = 'deleteRecipeBtn';
                deleteBtn.className = 'btn btn-danger';
                deleteBtn.innerHTML = '🗑️ Hapus Resep';
                recipeActions.appendChild(deleteBtn);
                
                // Setup event listener
                deleteBtn.addEventListener('click', () => {
                    this.showDeleteModal(recipeId);
                });
            }
        }
    },

    // Load tombol hapus di halaman profil
    loadDeleteButtons: function() {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (!user) return;

        const userRecipesGrid = document.getElementById('userRecipesGrid');
        if (userRecipesGrid) {
            // Tambahkan tombol hapus di setiap kartu resep
            setTimeout(() => {
                const recipeCards = userRecipesGrid.querySelectorAll('.recipe-card');
                recipeCards.forEach(card => {
                    const recipeId = parseInt(card.getAttribute('data-recipe-id'));
                    if (recipeId) {
                        this.addDeleteButtonToCard(card, recipeId);
                    }
                });
            }, 500);
        }
    },

    // Tambahkan tombol hapus ke kartu resep
    addDeleteButtonToCard: function(card, recipeId) {
        // Cari tombol "Lihat Resep"
        const viewButton = card.querySelector('.btn-primary');
        if (viewButton) {
            // Buat container untuk tombol
            const buttonContainer = document.createElement('div');
            buttonContainer.className = 'recipe-actions-card';
            buttonContainer.style.marginTop = '10px';
            buttonContainer.style.display = 'flex';
            buttonContainer.style.gap = '5px';
            
            // Buat tombol hapus
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-danger btn-small';
            deleteBtn.innerHTML = 'Hapus';
            deleteBtn.style.flex = '1';
            deleteBtn.onclick = (e) => {
                e.stopPropagation(); // Mencegah event click pada kartu
                this.showDeleteModal(recipeId);
            };
            
            // Ganti tombol tunggal dengan container
            viewButton.parentNode.insertBefore(buttonContainer, viewButton);
            buttonContainer.appendChild(viewButton.cloneNode(true));
            buttonContainer.appendChild(deleteBtn);
            
            // Hapus tombol lama
            viewButton.remove();
            
            // Update event listener pada tombol lihat resep yang baru
            const newViewBtn = buttonContainer.querySelector('.btn-primary');
            if (newViewBtn) {
                newViewBtn.onclick = (e) => {
                    e.stopPropagation();
                    window.location.href = `recipe-detail.html?id=${recipeId}`;
                };
            }
        }
    }
};

// Ekspos ke global scope
window.deleteRecipeSystem = deleteRecipeSystem;

// Inisialisasi saat DOM siap
document.addEventListener('DOMContentLoaded', function() {
    if (window.deleteRecipeSystem && window.deleteRecipeSystem.init) {
        window.deleteRecipeSystem.init();
    }
});