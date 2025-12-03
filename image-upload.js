// image-upload.js - Sistem Upload Gambar untuk Resep

const imageUploadSystem = {
    // Inisialisasi
    init: function() {
        this.setupRecipeImageUpload();
        this.setupImagePreview();
    },

    // Setup upload gambar resep
    setupRecipeImageUpload: function() {
        const recipeImageInput = document.getElementById('recipeImage');
        const recipeNameInput = document.getElementById('recipeName');
        
        if (recipeImageInput && recipeNameInput) {
            recipeImageInput.addEventListener('change', (e) => {
                this.handleImageUpload(e, recipeNameInput.value);
            });
        }
    },

    // Setup preview gambar
    setupImagePreview: function() {
        // Buat container preview jika belum ada
        if (!document.getElementById('imagePreviewContainer')) {
            const container = document.createElement('div');
            container.id = 'imagePreviewContainer';
            container.className = 'image-preview-container hidden';
            container.innerHTML = `
                <div class="image-preview">
                    <img id="imagePreview" alt="Preview Gambar">
                    <button type="button" class="btn btn-outline btn-small" onclick="window.imageUploadSystem.removeImage()">
                        Hapus Gambar
                    </button>
                </div>
            `;
            
            const recipeImageInput = document.getElementById('recipeImage');
            if (recipeImageInput) {
                recipeImageInput.parentNode.insertBefore(container, recipeImageInput.nextSibling);
            }
        }
    },

    // Handle upload gambar
    handleImageUpload: function(event, recipeName) {
        const file = event.target.files[0];
        if (!file) return;

        // Validasi tipe file
        if (!file.type.startsWith('image/')) {
            alert('Harap pilih file gambar (JPG, PNG, GIF)');
            event.target.value = '';
            return;
        }

        // Validasi ukuran file (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Ukuran file maksimal 5MB');
            event.target.value = '';
            return;
        }

        // Baca file sebagai Data URL
        const reader = new FileReader();
        reader.onload = (e) => {
            this.showImagePreview(e.target.result, recipeName);
        };
        reader.readAsDataURL(file);
    },

    // Tampilkan preview gambar
    showImagePreview: function(imageData, recipeName) {
        const container = document.getElementById('imagePreviewContainer');
        const previewImg = document.getElementById('imagePreview');
        
        if (container && previewImg) {
            previewImg.src = imageData;
            previewImg.alt = `Preview ${recipeName}`;
            container.classList.remove('hidden');
            
            // Simpan gambar ke localStorage sementara
            this.saveTempImage(imageData);
        }
    },

    // Hapus gambar
    removeImage: function() {
        const container = document.getElementById('imagePreviewContainer');
        const recipeImageInput = document.getElementById('recipeImage');
        
        if (container) {
            container.classList.add('hidden');
        }
        
        if (recipeImageInput) {
            recipeImageInput.value = '';
        }
        
        // Hapus gambar sementara
        localStorage.removeItem('tempRecipeImage');
    },

    // Simpan gambar sementara
    saveTempImage: function(imageData) {
        localStorage.setItem('tempRecipeImage', imageData);
    },

    // Dapatkan gambar sementara
    getTempImage: function() {
        return localStorage.getItem('tempRecipeImage');
    },

    // Hapus gambar sementara setelah submit
    clearTempImage: function() {
        localStorage.removeItem('tempRecipeImage');
    },

    // Update form untuk menyertakan gambar
    updateAddRecipeForm: function() {
        const addRecipeForm = document.getElementById('addRecipeForm');
        
        if (addRecipeForm) {
            // Simpan event listener asli
            const originalSubmit = addRecipeForm.onsubmit;
            
            addRecipeForm.onsubmit = (e) => {
                e.preventDefault();
                
                // Dapatkan gambar dari temp storage
                const tempImage = this.getTempImage();
                
                // Panggil fungsi submit asli dari recipes.js
                if (typeof handleAddRecipeFormSubmit === 'function') {
                    handleAddRecipeFormSubmit(tempImage);
                } else {
                    // Fallback ke fungsi default
                    this.handleFormSubmit(tempImage);
                }
                
                // Hapus gambar sementara
                this.clearTempImage();
            };
        }
    },

    // Handle form submit (fallback)
    handleFormSubmit: function(imageData) {
        // Fungsi ini akan diganti dengan logika dari recipes.js
        console.log('Form submitted with image:', imageData ? 'Yes' : 'No');
    }
};

// Ekspos ke global scope
window.imageUploadSystem = imageUploadSystem;

// Inisialisasi saat DOM siap
document.addEventListener('DOMContentLoaded', function() {
    if (window.imageUploadSystem && window.imageUploadSystem.init) {
        window.imageUploadSystem.init();
    }
});