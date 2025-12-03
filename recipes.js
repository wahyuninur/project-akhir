// Recipes Management JavaScript

// Sample detailed recipes data
const detailedRecipes = {
    1: {
        id: 1,
        title: "Nasi Goreng",
        image: "recipes/nasgor.jpeg",
        rating: 4.9,
        time: "15 menit",
        servings: "2 orang",
        difficulty: "Mudah",
        category: "indonesian",
        ingredients: [
            "2 piring nasi putih",
            "2 butir telur",
            "100g ayam suwir",
            "5 siung bawang merah, iris tipis",
            "3 siung bawang putih, cincang",
            "2 sdm kecap manis",
            "1 sdm kecap asin",
            "1 sdt garam",
            "1/2 sdt merica",
            "2 batang daun bawang, iris",
            "Minyak untuk menumis"
        ],
        steps: [
            "Panaskan minyak dalam wajan, tumis bawang merah dan bawang putih hingga harum.",
            "Masukkan ayam suwir, masak hingga berubah warna.",
            "Kocok telur dan buat orak-arik di pinggir wajan.",
            "Masukkan nasi putih, aduk rata dengan semua bahan.",
            "Tambahkan kecap manis, kecap asin, garam, dan merica. Aduk hingga rata.",
            "Masukkan daun bawang, aduk sebentar lalu angkat.",
            "Sajikan nasi goreng dengan telur mata sapi dan kerupuk."
        ],
        author: "Chef Andi",
        likes: 1245
    },
    2: {
        id: 2,
        title: "Rendang",
        image: "recipes/rendang.jpeg",
        rating: 4.8,
        time: "240 menit",
        servings: "6 orang",
        difficulty: "Sulit",
        category: "indonesian",
        ingredients: [
            "1 kg daging sapi",
            "2000 ml santan kental",
            "3 batang serai, memarkan",
            "5 lembar daun jeruk",
            "3 lembar daun salam",
            "2 cm lengkuas, memarkan",
            "2 sdm garam",
            "1 sdm gula merah",
            "Bumbu halus:",
            "15 buah cabai merah",
            "10 butir bawang merah",
            "5 siung bawang putih",
            "3 butir kemiri",
            "2 cm jahe",
            "2 cm kunyit"
        ],
        steps: [
            "Tumis bumbu halus dengan serai, daun jeruk, daun salam, dan lengkuas hingga harum.",
            "Masukkan daging sapi, aduk hingga berubah warna.",
            "Tuangkan santan, masak dengan api kecil sambil sesekali diaduk.",
            "Tambahkan garam dan gula merah, aduk rata.",
            "Masak hingga santan menyusut dan bumbu meresap, sekitar 2 jam.",
            "Masak hingga daging empuk dan kuah mengental.",
            "Angkat dan sajikan rendang dengan nasi hangat."
        ],
        author: "Chef Sari",
        likes: 2890
    },
    3: {
        id: 3,
        title: "Soto Ayam",
        image: "recipes/sotoayam.jpeg",
        rating: 4.9,
        time: "45 menit",
        servings: "4 orang",
        difficulty: "Sedang",
        category: "indonesian",
        ingredients: [
            "1/2 ekor ayam",
            "2000 ml air",
            "2 batang serai",
            "3 lembar daun jeruk",
            "2 lembar daun salam",
            "Bumbu halus:",
            "8 butir bawang merah",
            "4 siung bawang putih",
            "3 butir kemiri",
            "2 cm kunyit",
            "2 cm jahe"
        ],
        steps: [
            "Rebus ayam hingga empuk, suwir-suwir dagingnya.",
            "Tumis bumbu halus dengan serai, daun jeruk, dan daun salam.",
            "Masukkan bumbu tumis ke dalam kaldu ayam.",
            "Tambahkan garam dan merica secukupnya.",
            "Masak hingga kuah mendidih dan bumbu meresap.",
            "Sajikan dengan nasi, tauge, dan pelengkap lainnya."
        ],
        author: "Chef Budi",
        likes: 1567
    },
    4: {
        id: 4,
        title: "Martabak Mini",
        image: "recipes/martabakmini.jpeg",
        rating: 4.7,
        time: "20 menit",
        servings: "4 orang",
        difficulty: "Sedang",
        category: "indonesian",
        ingredients: [
            "250g tepung terigu",
            "2 butir telur",
            "400ml air",
            "1/2 sdt ragi instan",
            "100g gula pasir",
            "1/4 sdt baking powder",
            "Margarin untuk olesan",
            "Gula pasir untuk taburan",
            "Meses coklat",
            "Keju parut",
            "Kacang tanah sangrai"
        ],
        steps: [
            "Campur tepung, air, telur, dan ragi. Diamkan 1 jam.",
            "Tambahkan baking powder, aduk rata.",
            "Panaskan cetakan martabak, tuang adonan.",
            "Taburi gula pasir saat muncul pori-pori.",
            "Setelah matang, olesi margarin dan beri topping.",
            "Lipat martabak, potong-potong dan sajikan."
        ],
        author: "Chef Diana",
        likes: 1890
    },
    5: {
        id: 5,
        title: "Cheesecake Strowberry",
        image: "recipes/strawberrymilk.jpeg",
        rating: 4.9,
        time: "240 menit",
        servings: "3 orang",
        difficulty: "Sedang",
        category: "dessert",
        ingredients: [
            "100g kolang-kaling",
            "100g nata de coco",
            "100g cincau hitam",
            "100g alpukat",
            "100g kelapa muda",
            "100g sirup cocopandan",
            "Es batu secukupnya",
            "Susu kental manis"
        ],
        steps: [
            "Potong-potong semua buah dan bahan.",
            "Siapkan mangkuk, taruh es batu.",
            "Tata semua bahan di atas es.",
            "Tuang sirup cocopandan.",
            "Tambahkan susu kental manis.",
            "Sajikan segera."
        ],
        author: "Chef Rina",
        likes: 967
    },
    6: {
        id: 6,
        title: "Seblak Kuah Pedas",
        image: "recipes/seblakkuahpedas.jpeg",
        rating: 4.6,
        time: "30 menit",
        servings: "2 orang",
        difficulty: "Sedang",
        category: "asian",
        ingredients: [
            "Bahan Utama:",
	        "1 genggam kerupuk bawang mentah (direndam air hangat 10 menit hingga agak lembek)",
	        "1 butir telur",
	        "5 bakso sapi, iris",
	        "1 sosis, iris tipis",
	        "Secukupnya sayur (sawi, kol)",
	        "Air (400~500 ml)",
	        "2 sdm minyak goreng",
            "bumbu Halus:",
        	"4 siung bawang merah",
        	"2 siung bawang putih",
        	"1 ruas kencur (2~3 cm, wajib agar wangi seblaknya khas)",
	        "7~10 cabai rawit merah (sesuaikan tingkat pedas)",
        	"2 cabai merah keriting",
	        "½ sdt garam",
	        "½ sdt gula",
	        "½ sdt kaldu bubuk",
	        "1 sdm kecap asin",
	        "1 sdm saus sambal",
	        "½ sdt lada bubuk"
        ],
        steps: [
            "Persiapan Bahan (5 menit)",
	        "Rendam kerupuk mentah dengan air panas hingga agak lembek.",
	        "Iris bakso, sosis, dan sayuran.",
	        "Haluskan semua bumbu (cabai, bawang, kencur).",
            "Tenumis Bumbu (3~4 menit)",
	        "Panaskan minyak di wajan.",
	        "Tumis bumbu halus hingga harum dan matang.",
	        "Masukkan bakso dan sosis, aduk rata.",
            "Membuat Kuah (5 menit)",
	        "Tambahkan air 400~500 ml.",
	        "Masukkan garam, gula, kaldu bubuk, kecap asin, saus sambal, dan lada.",
	        "Aduk rata sambil menunggu kuah mendidih.",
            "Masukkan Kerupuk & Telur (5 menit)",
	        "Masukkan kerupuk yang sudah direndam.",
	        "Aduk perlahan agar tidak menempel.",
	        "Kocok telur sedikit, lalu tuang perlahan sambil diaduk.",
	        "Masak hingga telur berserabut dan kerupuk mulai lembut.",
            "Masukkan Sayuran (2 menit)",
	        "Masukkan kol dan sawi.",
	        "Masak sampai sayur layu namun masih segar.",
            "Koreksi Rasa & Sajikan (1 menit).",
	        "Cicipi kuahnya. Jika kurang pedas bisa tambahkan cabai cincang atau sambal.",
	        "Angkat dan sajikan panas."
        ],
        author: "Chef Budi",
        likes: 1345
    },
    7: {
        id: 7,
        title: "Pudding Coklat",
        image: "recipes/pudingcoklate.jpeg",
        rating: 4.9,
        time: "20 menit",
        servings: "4 orang",
        difficulty: "Mudah",
        category: "dessert",
        ingredients: [
            "1 bungkus agar-agar coklat",
	        "700 ml susu cair",
	        "3 sdm coklat bubuk",
        	"4/5 sdm gula"
        ],
        steps: [
            "Campurkan susu, agar-agar, coklat bubuk, dan gula dalam panci.",
        	"Aduk hingga semua bahan tercampur dan larut.",
        	"Panaskan panci dengan api sedang sambil terus diaduk.",
	        "Masak hingga mendidih dan tekstur mengental.",
	        "Matikan api, tuang ke cetakan.",
        	"Dinginkan pada suhu ruang, kemudian masukkan kulkas hingga mengeras."
        ],
    },
    8: {
        id: 8,
        title: "Mango Creamy",
        image: "recipes/mangocreamy.jpeg",
        rating: 4.8,
        time: "12 menit",
        servings: "2 orang",
        difficulty: "Mudah",
        category: "dessert",
        ingredients: [
            "3 sdm chia seed",
            "150 ml susu cair atau susu almond",
            "1 sdm madu",
            "1 buah mangga matang (dipotong dadu)",
            "3 sdm yogurt plain",
            "1 sdt perasan lemon",
            "Topping: granola atau kacang almond iris"
        ],
        steps: [
            "Campurkan chia seed, susu, dan madu. Aduk rata lalu diamkan 10 menit.",
            "Aduk kembali hingga tidak menggumpal, kemudian simpan di kulkas 1 jam (atau semalaman).",
            "Campurkan yogurt dengan perasan lemon.",
            "Siapkan gelas, susun: chia pudding → mangga → yogurt → mangga lagi.",
            "Taburi granola/almon di atasnya.",
            "Sajikan dingin."
        ],
    },
    9: {
        id: 9,
        title: "Brown Sugar Jelly Milk",
        image: "recipes/brownsugarjellymilk.jpeg",
        rating: 4.9,
        time: "12 menit",
        servings: "1 orang",
        difficulty: "Mudah",
        category: "asian",
        ingredients: [
            "Bahan Puding Susu:",
            "500 ml susu cair",
            "3 sdm gula pasir",
            "1 sdm bubuk agar-agar putih",
            "1 sdt vanila",
            "Bahan Brown Sugar Jelly:",
            "150 ml air",
            "3 sdm gula aren cair atau brown sugar",
            "½ sdt agar-agar"
        ],
        steps: [
            "Brown Sugar Jelly: Campurkan air, gula aren, dan agar. Rebus hingga mendidih. Tuang ke cetakan kecil, dinginkan, lalu potong dadu.",
            "Puding Susu: Campur semua bahan puding susu lalu masak hingga mendidih.",
            "Tuang puding ke gelas/cup.",
            "Tambahkan potongan brown sugar jelly ke dalamnya.",
            "Dinginkan 1/2 jam hingga set.",
            "Sajikan dengan saus gula aren atau susu dingin"
        ],
    },
    10: {
        id: 10,
        title: "Brownies Panggang",
        image: "recipes/brownies.jpg",
        rating: 4.8,
        time: "45 menit",
        servings: "7 orang",
        difficulty: "Mudah",
        category: "dessert",
        ingredients: [
            "200 g dark chocolate",
            "100 g mentega",
            "120 g gula",
            "3 butir telur",
            "120 g tepung terigu",
            "2 sdm coklat bubuk"
        ],
        step: [
            "Lelehkan coklat dan mentega.",
            "Kocok telur dan gula.",
            "Campurkan coklat leleh ke dalam adonan telur.",
            "Tambahkan tepung dan coklat bubuk.",
            "Panggang 180°C selama 25~30 menit."
        ],
    },
    11: {
        id: 11,
        title: "Sate Taichan",
        image: "recipes/satetaichan.jpg",
        rating: 4.7,
        time: "30 menit",
        servings: "3 orang",
        difficulty: "Mudah",
        category: "street-food",
        ingredients: [
            "300 g dada ayam potong dadu.",
            "3 siung bawang putih.",
            "1 sdt garam.",
            "1 sdt jeruk nipis.",
            "Sambal: cabai rawit, bawang putih, garam, minyak panas."
        ],
        steps: [
            "Lumuri ayam dengan bawang putih, garam, dan jeruk nipis.",
            "Tusuk ayam ke tusuk sate.",
            "Panggang hingga matang.",
            "Buat sambal dengan menguleknya lalu siram minyak panas.",
            "Sajikan."
        ],
    },
    12: {
        id: 12,
        title: "Kentang Spiral Crispy",
        image: "recipes/kentangspiral.jpg",
        rating: 4.8,
        time: "25 menit",
        servings: "2 orang",
        difficulty: "Mudah",
        category: "street-food",
        ingredients: [
            "3 buah kentang",
            "3 sdm tepung maizena",
            "Garam, lada",
            "Minyak goreng"
        ],
        steps: [
            "Tusuk kentang dengan tusukan panjang.",
            "Belah spiral menggunakan pisau.",
            "Taburi bumbu dan maizena.",
            "Goreng hingga crispy."
        ],
    },
    13: {
        id: 13,
        title: "Kebab Mini",
        image: "recipes/kebabmini.jpg",
        rating: 4.7,
        time: "20 menit",
        servings: "4 orang",
        difficulty: "Mudah",
        category: "street-food",
        ingredients: [
            "Kulit tortilla",
            "100 g daging asap",
            "Sayuran: selada, tomat",
            "Saus mayo, saus sambal"
        ],
        steps: [
            "Panaskan tortilla.",
            "Susun daging dan sayuran.",
            "Gulung dengan rapi.",
            "Panggang sebentar agar hangat."
        ],
    },
    14: {
        id: 14,
        title: "Milk Tea Brown Sugar",
        image: "recipes/milkteasugar.jpg",
        rating: 4.8,
        time: "15 menit",
        servings: "2 orang",
        difficulty: "Mudah",
        category: "beverage",
        ingredients: [
            "1 kantong teh hitam",
            "200 ml susu",
            "2 sdm brown sugar",
            "Es batu"
        ],
        steps: [
            "Seduh teh hitam.",
            "Tambahkan susu dan brown sugar.",
            "Aduk hingga larut.",
            "Sajikan dengan es."
        ],
    },
    15: {
        id: 15,
        title: "Jus Alpukat Coklat",
        image: "recipes/avocado.jpg",
        rating: 4.7,
        time: "10 menit",
        servings: "1 orang",
        difficulty: "Mudah",
        category: "beverage",
        ingredients: [
            "1 buah alpukat",
            "150 ml susu",
            "2 sdm gula",
            "Topping: coklat cair"
        ],
        steps: [
            "Blender semua bahan.",
            "Tuang coklat ke gelas.",
            "Masukkan jus alpukat."
        ],
    },
    16: {
        id: 16,
        title: "Lemon Tea Honey",
        image: "recipes/lemontea.jpg",
        rating: 4.8,
        time: "10 menit",
        servings: "1 orang",
        difficulty: "Mudah",
        category: "beverage",
        ingredients: [
            "1 kantong teh",
            "1 sdm madu",
            "½ buah lemon",
            "Es batu"
        ],
        steps: [
            "Seduh teh.",
            "Tambahkan madu.",
            "Peras lemon.",
            "Tambahkan es."
        ],
    },
    17: {
        id: 17,
        title: "Chicken Teriyaki",
        image: "recipes/ayamteriyaki.jpg",
        rating: 4.8,
        time: "35 menit",
        servings: "3 orang",
        difficulty: "Mudah",
        category: "asian",
        ingredients: [
            "300 g ayam fillet",
            "2 sdm kecap asin",
            "2 sdm saus teriyaki",
            "1 sdm madu",
            "1 bawang bombay"
        ],
        steps: [
            "Tumis bawang.",
            "Masukkan ayam hingga berubah warna.",
            "Tambahkan kecap asin, teriyaki, dan madu.",
            "Masak hingga mengental."
        ],
    },
    18: {
        id: 18,
        title: "Kimchi Fried Rich",
        image: "recipes/kimchifried.jpg",
        rating: 4.7,
        time: "20 menit",
        servings: "2 orang",
        difficulty: "Sedang",
        category: "asian",
        ingredients: [
            "1 mangkuk nasi (lebih enak yang dingin atau nasi semalam)",
            "100 g kimchi (lebih bagus yang sudah agak asam)",
            "1 butir telur",
            "1 siung bawang putih, cincang halus",
            "½ bawang bombay, cincang kasar",
            "1 sdm saus tiram",
            "1 sdm kecap asin",
            "1 sdt minyak wijen (opsional, tapi bikin lebih wangi)",
            "1 sdm mentega atau minyak goreng",
            "Garam secukupnya",
            "Daun bawang untuk topping",
            "Biji wijen panggang (opsional)"
        ],
        steps: [
            "Tumis bawang putih dan bawang bombay dengan mentega/minyak hingga harum.",
            "Masukkan kimchi, tumis 1~2 menit hingga aromanya keluar dan kuah kimchi sedikit menguap.",
            "Masukkan nasi, aduk hingga kimchi menyatu dan warnanya merata.",
            "Tambahkan saus tiram dan kecap asin, lalu aduk rata kembali.",
            "Geser nasi ke satu sisi wajan, pecahkan telur di sisi kosong, lalu orak-arik hingga setengah matang.",
            "Campurkan telur orak-arik dengan nasi sampai menyatu.",
            "Tambahkan minyak wijen dan garam (jika diperlukan), aduk sebentar.",
            "Sajikan dengan taburan daun bawang dan biji wijen panggang."
        ],
    },
    19: {
        id: 19,
        title: "Ayam Geprek",
        image: "recipes/ayamgeprek.jpg",
        rating: 4.8,
        time: "30 menit",
        servings: "3 orang",
        difficulty: "Mudah",
        category: "indonesian",
        ingredients: [
            "Bahan Ayam:",
            "300 g dada ayam fillet.",
            "1 butir telur.",
            "5 sdm tepung terigu.",
            "3 sdm tepung maizena.",
            "½ sdt garam.",
            "½ sdt lada.",
            "Minyak untuk menggoreng.",
            "Bahan Sambal Bawang:",
            "7 siung bawang putih.",
            "5 cabai rawit merah (atau sesuai selera).",
            "3 cabai merah keriting.",
            "½ sdt garam.",
            "½ sdt gula.",
            "2 sdm minyak panas."
        ],
        steps: [
            "Siapkan ayam: potong ayam menjadi bagian kecil, beri garam dan lada.",
            "Balurkan ayam ke dalam telur, lalu gulingkan pada campuran tepung terigu + maizena.",
            "Goreng ayam hingga kuning keemasan dan crispy. Angkat dan tiriskan.",
            "Buat sambal bawang: ulek bawang putih, cabai rawit, cabai keriting, garam, dan gula hingga agak kasar.",
            "Sirami sambal dengan 2 sendok minyak panas, aduk rata.",
            "Geprek ayam di atas sambal hingga bumbu merata.",
            "Sajikan dengan nasi panas dan lalapan."
        ],
    },
    20: {
        id: 20,
        title: "Sayur Lodeh",
        image: "recipes/sayurlodeh.jpg",
        rating: 4.7,
        time: "40 menit",
        servings: "4 orang",
        difficulty: "Sedang",
        category: "indonesian",
        ingredients: [
            "Bahan Utama:",
            "1 buah labu siam, potong dadu.",
            "1 genggam kacang panjang, potong 5 cm.",
            "1 buah terong ungu, potong sedang.",
            "1 buah jagung manis, potong 3 bagian.",
            "200 ml santan kental.",
            "500 ml air.",
            "2 lembar daun salam.",
            "1 batang serai, geprek.",
            "Garam, gula, dan kaldu bubuk secukupnya.",
            "Bumbu Halus:",
            "4 siung bawang merah.",
            "3 siung bawang putih.",
            "3 butir kemiri.",
            "2 cm kunyit.",
            "1 cm kencur (opsional).",
            "5 cabai merah keriting (boleh dikurangi bila tidak pedas)."
        ],
        steps: [
            "Haluskan bumbu: bawang merah, bawang putih, kemiri, kunyit, kencur, dan cabai.",
            "Tumis bumbu halus hingga harum dan matang.",
            "Masukkan daun salam dan serai, aduk sebentar.",
            "Tambahkan air 500 ml, biarkan mendidih.",
            "Masukkan jagung, labu siam, dan kacang panjang, masak hingga setengah matang.",
            "Masukkan terong, lalu aduk pelan.",
            "Setelah sayur mulai empuk, masukkan santan kental.",
            "Tambahkan garam, gula, dan kaldu, lalu masak dengan api kecil sambil diaduk agar santan tidak pecah.",
            "Masak hingga kuah sedikit mengental dan semua sayur matang.",
            "Sajikan hangat bersama nasi dan lauk lainnya."
        ],
    },
    21: {
        id: 21,
        title: "Soto Betawi",
        image: "recipes/sotobetawi.jpg",
        rating: 4.8,
        time: "90 menit",
        servings: "5 orang",
        difficulty: "Sedang",
        category: "indonesian",
        ingredients: [
            "500 gram daging sapi (bisa campur dengan babat atau paru jika suka).",
            "1 liter air untuk merebus.",
            "500 ml santan kental.",
            "200 ml susu evaporasi (opsional, bikin lebih creamy).",
            "2 lembar daun salam.",
            "2 batang serai, memarkan.",
            "3 lembar daun jeruk.",
            "2 buah kayu manis kecil.",
            "Garam dan gula secukupnya.",
            "Minyak untuk menumis.",
            "Bumbu halus:",
            "6 siung bawang merah.",
            "4 siung bawang putih.",
            "1 ruas jahe.",
            "1 ruas kunyit.",
            "1 sdt ketumbar.",
            "½ sdt merica.",
            "Pelengkap:.",
            "Kentang goreng potong dadu.",
            "Tomat potong.",
            "Daun bawang & seledri iris.",
            "Emping goreng.",
            "Sambal.",
            "Jeruk limau."
        ],
        steps: [
            "Rebus daging sapi hingga setengah empuk, buang air rebusan pertama agar kuah tidak terlalu keruh.",
            "Rebus kembali daging dengan air baru hingga empuk, sisihkan kuah kaldunya.",
            "Tumis bumbu halus sampai harum dan matang, lalu masukkan daun salam, serai, daun jeruk, dan kayu manis.",
            "Masukkan bumbu tumis ke dalam panci berisi kaldu daging. Aduk rata.",
            "Tuang santan kental dan susu evaporasi (jika digunakan).",
            "Masak dengan api kecil sambil terus diaduk agar santan tidak pecah.",
            "Masukkan potongan daging yang sudah empuk.",
            "Bumbui dengan garam dan gula secukupnya.",
            "Masak hingga kuah mendidih pelan dan terasa creamy.",
            "Sajikan dalam mangkuk dengan pelengkap: kentang goreng, tomat, emping, daun bawang, jeruk limau, dan sambal."
        ],
    }
};

// Get all recipes function
function getAllRecipes() {
    const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
    const allRecipes = { ...detailedRecipes };
    
    // Add user recipes to the collection
    Object.values(userRecipes).forEach(userRecipeArray => {
        userRecipeArray.forEach(recipe => {
            allRecipes[recipe.id] = recipe;
        });
    });

    return allRecipes;
}

// Load all recipes for recipes page
function loadAllRecipes() {
    const grid = document.getElementById('recipesGrid');
    if (!grid) return;

    const recipes = Object.values(getAllRecipes());
    displayRecipes(grid, recipes);
}

// Display recipes in grid
function displayRecipes(container, recipes) {
    if (!container) return;

    container.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="viewRecipe(${recipe.id})">
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span class="rating">⭐ ${recipe.rating}</span>
                    <span>${recipe.time}</span>
                    <span>${recipe.difficulty}</span>
                </div>
                <p class="recipe-description">${recipe.ingredients.slice(0, 3).join(', ')}...</p>
                <button class="btn btn-primary btn-full">Lihat Resep</button>
            </div>
        </div>
    `).join('');
}

// Load recipe detail
function loadRecipeDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = parseInt(urlParams.get('id'));
    
    if (!recipeId) {
        window.location.href = 'recipes.html';
        return;
    }

    const allRecipes = getAllRecipes();
    const recipe = allRecipes[recipeId];

    if (!recipe) {
        window.location.href = 'recipes.html';
        return;
    }

    // Update page content
    document.getElementById('recipeTitle').textContent = recipe.title;
    document.getElementById('recipeImage').src = recipe.image;
    document.getElementById('recipeRating').textContent = recipe.rating;
    document.getElementById('recipeTime').textContent = recipe.time;
    document.getElementById('recipeServings').textContent = recipe.servings;
    document.getElementById('recipeDifficulty').textContent = recipe.difficulty;
    
    // Load ingredients
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = recipe.ingredients.map(ingredient => 
        `<li>${ingredient}</li>`
    ).join('');
    
    // Load steps
    const stepsList = document.getElementById('stepsList');
    stepsList.innerHTML = recipe.steps.map((step, index) => 
        `<li><strong>Langkah ${index + 1}:</strong> ${step}</li>`
    ).join('');
    
    // Load comments
    loadComments(recipeId);
    
    // Check if recipe is saved
    updateSaveButton(recipeId);

    // Tampilkan tombol hapus jika user adalah pemilik resep
    setTimeout(() => {
        if (window.deleteRecipeSystem) {
            window.deleteRecipeSystem.checkAndShowDeleteButton(recipeId, recipe.authorId);
        }
    }, 100);
}

// Load comments for recipe
function loadComments(recipeId) {
    const commentsList = document.getElementById('commentsList');
    if (!commentsList) return;

    const comments = JSON.parse(localStorage.getItem('recipeComments')) || {};
    const recipeComments = comments[recipeId] || [];

    if (recipeComments.length === 0) {
        commentsList.innerHTML = '<p class="text-center">Belum ada komentar. Jadilah yang pertama berkomentar!</p>';
    } else {
        commentsList.innerHTML = recipeComments.map(comment => `
            <div class="comment-item">
                <div class="comment-header">
                    <span class="comment-author">${comment.author}</span>
                    <span class="comment-date">${new Date(comment.date).toLocaleDateString('id-ID')}</span>
                </div>
                <div class="comment-text">${comment.text}</div>
            </div>
        `).join('');
    }
}

// Submit comment
function submitComment() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Silakan masuk terlebih dahulu untuk berkomentar!');
        window.location.href = 'auth.html?type=login';
        return;
    }

    const commentText = document.getElementById('commentText');
    const text = commentText.value.trim();

    if (!text) {
        alert('Harap tulis komentar terlebih dahulu!');
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = parseInt(urlParams.get('id'));

    if (!recipeId) return;

    const comments = JSON.parse(localStorage.getItem('recipeComments')) || {};
    if (!comments[recipeId]) {
        comments[recipeId] = [];
    }

    const newComment = {
        id: Date.now(),
        author: user.name,
        authorId: user.id,
        text: text,
        date: new Date().toISOString()
    };

    comments[recipeId].unshift(newComment); // Add to beginning
    localStorage.setItem('recipeComments', JSON.stringify(comments));

    // Clear input and reload comments
    commentText.value = '';
    loadComments(recipeId);

    // Show success message
    const successMsg = document.createElement('div');
    successMsg.className = 'success-message';
    successMsg.textContent = 'Komentar berhasil ditambahkan!';
    document.querySelector('.comment-form').appendChild(successMsg);

    setTimeout(() => {
        successMsg.remove();
    }, 3000);
}

// Update save button state
function updateSaveButton(recipeId) {
    const saveButton = document.getElementById('saveRecipe');
    const saveText = document.getElementById('saveText');
    
    if (!saveButton) return;
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        saveButton.onclick = () => {
            alert('Silakan masuk terlebih dahulu untuk menyimpan resep!');
            window.location.href = 'auth.html?type=login';
        };
        return;
    }
    
    const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || {};
    const userSavedRecipes = savedRecipes[user.id] || [];
    
    if (userSavedRecipes.includes(recipeId)) {
        saveText.textContent = '✅ Tersimpan';
        saveButton.classList.add('btn-secondary');
        saveButton.classList.remove('btn-primary');
    } else {
        saveText.textContent = '💾 Simpan Resep';
        saveButton.classList.add('btn-primary');
        saveButton.classList.remove('btn-secondary');
    }
    
    saveButton.onclick = () => toggleSaveRecipe(recipeId);
}

// Toggle save recipe
function toggleSaveRecipe(recipeId) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Silakan masuk terlebih dahulu untuk menyimpan resep!');
        window.location.href = 'auth.html?type=login';
        return;
    }
    
    const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || {};
    const userSavedRecipes = savedRecipes[user.id] || [];
    
    const index = userSavedRecipes.indexOf(recipeId);
    if (index > -1) {
        // Remove from saved
        userSavedRecipes.splice(index, 1);
        alert('Resep dihapus dari favorit');
    } else {
        // Add to saved
        userSavedRecipes.push(recipeId);
        alert('Resep disimpan ke favorit');
    }
    
    savedRecipes[user.id] = userSavedRecipes;
    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    
    updateSaveButton(recipeId);
}

// Add recipe functionality
function addIngredient() {
    const container = document.getElementById('ingredientsContainer');
    const ingredientItem = document.createElement('div');
    ingredientItem.className = 'ingredient-item';
    ingredientItem.innerHTML = `
        <input type="text" class="form-input ingredient-input" placeholder="Contoh: 200g tepung terigu" required>
        <button type="button" class="btn btn-outline remove-ingredient" onclick="removeIngredient(this)">✕</button>
    `;
    container.appendChild(ingredientItem);
}

function removeIngredient(button) {
    const ingredientItem = button.parentElement;
    if (document.querySelectorAll('.ingredient-item').length > 1) {
        ingredientItem.remove();
    }
}

// Handle add recipe form
function handleAddRecipeForm() {
    const addRecipeForm = document.getElementById('addRecipeForm');
    
    if (addRecipeForm) {
        addRecipeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const user = JSON.parse(localStorage.getItem('currentUser'));
            if (!user) {
                alert('Silakan masuk terlebih dahulu untuk menambah resep!');
                window.location.href = 'auth.html?type=login';
                return;
            }
            
            // Get form values
            const name = document.getElementById('recipeName').value;
            const category = document.getElementById('recipeCategory').value;
            const time = document.getElementById('recipeTime').value;
            const servings = document.getElementById('recipeServings').value;
            const difficulty = document.getElementById('recipeDifficulty').value;
            const steps = document.getElementById('recipeSteps').value;
            
            // Get ingredients
            const ingredients = Array.from(document.querySelectorAll('.ingredient-input'))
                .map(input => input.value.trim())
                .filter(value => value !== '');
            
            // Validation
            if (!name || !category || !time || !servings || !difficulty) {
                alert('Harap isi semua field yang wajib diisi!');
                return;
            }

            if (ingredients.length === 0) {
                alert('Harap tambahkan minimal satu bahan!');
                return;
            }

            if (!steps) {
                alert('Harap tulis langkah-langkah memasak!');
                return;
            }

            // Create new recipe
            const newRecipe = {
                id: Date.now(),
                title: name,
                image: "images/default-recipe.jpg",
                rating: 4.5,
                time: time + " menit",
                servings: servings + " orang",
                difficulty: difficulty,
                category: category,
                ingredients: ingredients,
                steps: steps.split('\n').filter(step => step.trim() !== ''),
                author: user.name,
                authorId: user.id,
                createdAt: new Date().toISOString(),
                likes: 0
            };

            // Save to localStorage
            const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
            if (!userRecipes[user.id]) {
                userRecipes[user.id] = [];
            }
            userRecipes[user.id].push(newRecipe);
            localStorage.setItem('userRecipes', JSON.stringify(userRecipes));

            alert('Resep berhasil ditambahkan!');
            window.location.href = 'profile.html';
        });
    }
}

// Filter functionality
function setupFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const timeFilter = document.getElementById('timeFilter');
    const difficultyFilter = document.getElementById('difficultyFilter');
    const searchInput = document.getElementById('recipeSearch');

    const applyFilters = () => {
        const category = categoryFilter.value;
        const maxTime = timeFilter.value;
        const difficulty = difficultyFilter.value;
        const searchTerm = searchInput.value.toLowerCase();

        const allRecipes = Object.values(getAllRecipes());
        const filteredRecipes = allRecipes.filter(recipe => {
            // Category filter
            if (category && recipe.category !== category) return false;
            
            // Time filter
            if (maxTime) {
                const recipeTime = parseInt(recipe.time);
                if (recipeTime > parseInt(maxTime)) return false;
            }
            
            // Difficulty filter
            if (difficulty && recipe.difficulty.toLowerCase() !== difficulty) return false;
            
            // Search filter
            if (searchTerm && !recipe.title.toLowerCase().includes(searchTerm) && 
                !recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm))) {
                return false;
            }
            
            return true;
        });

        const grid = document.getElementById('recipesGrid');
        if (grid) {
            displayRecipes(grid, filteredRecipes);
        }
    };

    if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
    if (timeFilter) timeFilter.addEventListener('change', applyFilters);
    if (difficultyFilter) difficultyFilter.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', applyFilters);
}

// Load saved recipes page
function loadSavedRecipes() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const loginRequired = document.getElementById('loginRequired');
    const savedContent = document.getElementById('savedRecipesContent');
    const savedGrid = document.getElementById('savedRecipesGrid');
    const noSaved = document.getElementById('noSavedRecipes');
    const savedCount = document.getElementById('savedCount');

    if (!user) {
        if (loginRequired) loginRequired.classList.remove('hidden');
        if (savedContent) savedContent.classList.add('hidden');
        return;
    }

    if (loginRequired) loginRequired.classList.add('hidden');
    if (savedContent) savedContent.classList.remove('hidden');

    const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || {};
    const userSavedRecipes = savedRecipes[user.id] || [];
    
    if (savedCount) savedCount.textContent = userSavedRecipes.length;

    const allRecipes = getAllRecipes();
    const savedRecipeData = userSavedRecipes.map(id => allRecipes[id]).filter(recipe => recipe);

    if (savedRecipeData.length === 0) {
        if (noSaved) noSaved.classList.remove('hidden');
        if (savedGrid) savedGrid.classList.add('hidden');
    } else {
        if (noSaved) noSaved.classList.add('hidden');
        if (savedGrid) {
            savedGrid.classList.remove('hidden');
            displayRecipes(savedGrid, savedRecipeData);
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load recipes for recipes page
    if (document.getElementById('recipesGrid')) {
        loadAllRecipes();
        setupFilters();
    }

    // Load recipe detail
    if (document.getElementById('recipeTitle')) {
        loadRecipeDetail();
        
        // Setup comment submission
        const submitCommentBtn = document.getElementById('submitComment');
        if (submitCommentBtn) {
            submitCommentBtn.addEventListener('click', submitComment);
        }
    }

    // Load saved recipes
    if (document.getElementById('savedRecipesGrid')) {
        loadSavedRecipes();
    }

    // Handle add recipe form
    handleAddRecipeForm();

    // Initialize ingredients container with one empty field
    const ingredientsContainer = document.getElementById('ingredientsContainer');
    if (ingredientsContainer && ingredientsContainer.children.length === 0) {
        addIngredient();
    }
});



// Tambahkan kode berikut pada bagian akhir file recipes.js (sebelum penutup)

// Handle form submit dengan gambar
function handleAddRecipeFormSubmit(imageData) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Silakan masuk terlebih dahulu untuk menambah resep!');
        window.location.href = 'auth.html?type=login';
        return;
    }
    
    // Get form values
    const name = document.getElementById('recipeName').value;
    const category = document.getElementById('recipeCategory').value;
    const time = document.getElementById('recipeTime').value;
    const servings = document.getElementById('recipeServings').value;
    const difficulty = document.getElementById('recipeDifficulty').value;
    const steps = document.getElementById('recipeSteps').value;
    const notes = document.getElementById('recipeNotes').value;
    
    // Get ingredients
    const ingredients = Array.from(document.querySelectorAll('.ingredient-input'))
        .map(input => input.value.trim())
        .filter(value => value !== '');
    
    // Validation
    if (!name || !category || !time || !servings || !difficulty) {
        alert('Harap isi semua field yang wajib diisi!');
        return;
    }

    if (ingredients.length === 0) {
        alert('Harap tambahkan minimal satu bahan!');
        return;
    }

    if (!steps) {
        alert('Harap tulis langkah-langkah memasak!');
        return;
    }

    // Create new recipe with image
    const newRecipe = {
        id: Date.now(),
        title: name,
        image: imageData || "images/default-recipe.jpg",
        rating: 4.5,
        time: time + " menit",
        servings: servings + " orang",
        difficulty: difficulty,
        category: category,
        ingredients: ingredients,
        steps: steps.split('\n').filter(step => step.trim() !== ''),
        notes: notes,
        author: user.name,
        authorId: user.id,
        createdAt: new Date().toISOString(),
        likes: 0
    };

    // Save to localStorage
    const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
    if (!userRecipes[user.id]) {
        userRecipes[user.id] = [];
    }
    userRecipes[user.id].push(newRecipe);
    localStorage.setItem('userRecipes', JSON.stringify(userRecipes));

    alert('Resep berhasil ditambahkan!');
    window.location.href = 'profile.html';
}

// Update displayRecipes untuk menampilkan data recipe-id
function displayRecipes(container, recipes) {
    if (!container) return;

    container.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="viewRecipe(${recipe.id})" data-recipe-id="${recipe.id}">
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span class="rating">⭐ ${recipe.rating}</span>
                    <span>${recipe.time}</span>
                    <span>${recipe.difficulty}</span>
                </div>
                <p class="recipe-description">${recipe.ingredients.slice(0, 3).map(ing => ing.replace(/^.*?:/, '').trim()).join(', ')}...</p>
                <button class="btn btn-primary btn-full">Lihat Resep</button>
            </div>
        </div>
    `).join('');
}

// Update loadRecipeDetail untuk menampilkan authorId
function loadRecipeDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = parseInt(urlParams.get('id'));
    
    if (!recipeId) {
        window.location.href = 'recipes.html';
        return;
    }

    const allRecipes = getAllRecipes();
    const recipe = allRecipes[recipeId];

    if (!recipe) {
        window.location.href = 'recipes.html';
        return;
    }

    // Update page content
    document.getElementById('recipeTitle').textContent = recipe.title;
    document.getElementById('recipeImage').src = recipe.image;
    document.getElementById('recipeRating').textContent = recipe.rating;
    document.getElementById('recipeTime').textContent = recipe.time;
    document.getElementById('recipeServings').textContent = recipe.servings;
    document.getElementById('recipeDifficulty').textContent = recipe.difficulty;
    
    // Load ingredients
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = recipe.ingredients.map(ingredient => 
        `<li>${ingredient}</li>`
    ).join('');
    
    // Load steps
    const stepsList = document.getElementById('stepsList');
    stepsList.innerHTML = recipe.steps.map((step, index) => 
        `<li><strong>Langkah ${index + 1}:</strong> ${step}</li>`
    ).join('');
    
    // Load comments
    loadComments(recipeId);
    
    // Check if recipe is saved
    updateSaveButton(recipeId);

    // Tampilkan tombol hapus jika user adalah pemilik resep
    setTimeout(() => {
        if (window.deleteRecipeSystem) {
            window.deleteRecipeSystem.checkAndShowDeleteButton(recipeId, recipe.authorId);
        }
    }, 100);
}

// Update handleAddRecipeForm untuk menggunakan sistem upload gambar
function handleAddRecipeForm() {
    const addRecipeForm = document.getElementById('addRecipeForm');
    
    if (addRecipeForm) {
        // Setup image upload system
        if (window.imageUploadSystem) {
            window.imageUploadSystem.updateAddRecipeForm();
        }
        
        // Fallback untuk browser lama
        addRecipeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const user = JSON.parse(localStorage.getItem('currentUser'));
            if (!user) {
                alert('Silakan masuk terlebih dahulu untuk menambah resep!');
                window.location.href = 'auth.html?type=login';
                return;
            }
            
            // Get form values
            const name = document.getElementById('recipeName').value;
            const category = document.getElementById('recipeCategory').value;
            const time = document.getElementById('recipeTime').value;
            const servings = document.getElementById('recipeServings').value;
            const difficulty = document.getElementById('recipeDifficulty').value;
            const steps = document.getElementById('recipeSteps').value;
            const notes = document.getElementById('recipeNotes').value;
            
            // Get ingredients
            const ingredients = Array.from(document.querySelectorAll('.ingredient-input'))
                .map(input => input.value.trim())
                .filter(value => value !== '');
            
            // Validation
            if (!name || !category || !time || !servings || !difficulty) {
                alert('Harap isi semua field yang wajib diisi!');
                return;
            }

            if (ingredients.length === 0) {
                alert('Harap tambahkan minimal satu bahan!');
                return;
            }

            if (!steps) {
                alert('Harap tulis langkah-langkah memasak!');
                return;
            }

            // Handle image upload
            const recipeImageInput = document.getElementById('recipeImage');
            let imageData = "images/default-recipe.jpg";
            
            if (recipeImageInput.files.length > 0) {
                const file = recipeImageInput.files[0];
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    imageData = e.target.result;
                    createAndSaveRecipe();
                };
                
                reader.readAsDataURL(file);
            } else {
                createAndSaveRecipe();
            }
            
            function createAndSaveRecipe() {
                // Create new recipe
                const newRecipe = {
                    id: Date.now(),
                    title: name,
                    image: imageData,
                    rating: 4.5,
                    time: time + " menit",
                    servings: servings + " orang",
                    difficulty: difficulty,
                    category: category,
                    ingredients: ingredients,
                    steps: steps.split('\n').filter(step => step.trim() !== ''),
                    notes: notes,
                    author: user.name,
                    authorId: user.id,
                    createdAt: new Date().toISOString(),
                    likes: 0
                };

                // Save to localStorage
                const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
                if (!userRecipes[user.id]) {
                    userRecipes[user.id] = [];
                }
                userRecipes[user.id].push(newRecipe);
                localStorage.setItem('userRecipes', JSON.stringify(userRecipes));

                alert('Resep berhasil ditambahkan!');
                window.location.href = 'profile.html';
            }
        });
    }
}