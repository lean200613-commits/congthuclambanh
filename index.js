const recipes = [
    {
        id: 1,
        name: "Bánh kem dâu",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
        description: "Bánh kem mềm mịn kết hợp cùng dâu tây tươi.",

        ingredients: [
            "200g bột mì",
            "4 quả trứng",
            "100g đường",
            "200ml kem tươi",
            "Dâu tây"
        ],

        steps: [
            "Đánh trứng với đường cho bông mịn.",
            "Trộn bột mì vào hỗn hợp.",
            "Đổ bột vào khuôn và nướng chín.",
            "Đánh bông kem tươi.",
            "Phết kem lên bánh và trang trí bằng dâu tây."
        ]
    },

    {
        id: 2,
        name: "Cupcake",
        image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800",
        description: "Những chiếc bánh nhỏ xinh và thơm ngon.",

        ingredients: [
            "150g bột mì",
            "100g đường",
            "2 quả trứng",
            "100g bơ",
            "50ml sữa tươi"
        ],

        steps: [
            "Đánh bơ với đường.",
            "Cho trứng vào và trộn đều.",
            "Thêm bột mì và sữa tươi.",
            "Đổ hỗn hợp vào khuôn cupcake.",
            "Nướng bánh đến khi chín."
        ]
    },

    {
        id: 3,
        name: "Tiramisu",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800",
        description: "Món bánh nổi tiếng với hương vị cà phê.",

        ingredients: [
            "200g bánh ladyfinger",
            "250g mascarpone",
            "2 quả trứng",
            "100ml cà phê",
            "Bột cacao"
        ],

        steps: [
            "Đánh lòng đỏ trứng với đường.",
            "Trộn mascarpone vào hỗn hợp.",
            "Nhúng bánh ladyfinger vào cà phê.",
            "Xếp bánh và kem thành từng lớp.",
            "Rắc cacao lên mặt bánh và làm lạnh."
        ]
    },

    {
        id: 4,
        name: "Cheesecake",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
        description: "Bánh phô mai béo ngậy và mềm mịn.",

        ingredients: [
            "200g cream cheese",
            "100g bánh quy",
            "50g bơ",
            "100ml kem tươi",
            "60g đường"
        ],

        steps: [
            "Nghiền nhỏ bánh quy và trộn với bơ.",
            "Ép hỗn hợp xuống đáy khuôn.",
            "Đánh cream cheese với đường.",
            "Thêm kem tươi và trộn đều.",
            "Đổ vào khuôn và làm lạnh."
        ]
    },

    {
        id: 5,
        name: "Brownie Chocolate",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
        description: "Bánh chocolate đậm vị, mềm ẩm.",

        ingredients: [
            "150g chocolate",
            "100g bơ",
            "100g đường",
            "2 quả trứng",
            "80g bột mì"
        ],

        steps: [
            "Đun chảy chocolate cùng bơ.",
            "Đánh trứng với đường.",
            "Trộn chocolate vào hỗn hợp trứng.",
            "Thêm bột mì và trộn đều.",
            "Đổ vào khuôn và nướng chín."
        ]
    }
];


// LẤY TÀI KHOẢN HIỆN TẠI
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}


// TẠO KHÓA LƯU RIÊNG CHO TỪNG TÀI KHOẢN
function getSavedKey() {
    const user = getCurrentUser();

    if (!user) {
        return null;
    }

    return "savedRecipes_" + encodeURIComponent(user.email);
}


// LẤY DANH SÁCH ĐÃ LƯU
function getSavedRecipes() {
    const key = getSavedKey();

    if (!key) {
        return [];
    }

    return JSON.parse(localStorage.getItem(key)) || [];
}


// KIỂM TRA MÓN BÁNH ĐÃ LƯU CHƯA
function isRecipeSaved(id) {
    return getSavedRecipes().includes(Number(id));
}


// HIỂN THỊ DANH SÁCH CÔNG THỨC
function displayRecipes() {
    const recipeList = document.getElementById("recipeList");

    if (!recipeList) {
        return;
    }

    recipeList.innerHTML = recipes.map(recipe => `
        <div class="recipe-card">

            <img src="${recipe.image}" alt="${recipe.name}">

            <h3>${recipe.name}</h3>

            <p>${recipe.description}</p>

            <a href="recipe.html?id=${recipe.id}">
                Xem công thức
            </a>

            <button
                class="save-btn ${isRecipeSaved(recipe.id) ? "saved" : ""}"
                onclick="toggleSavedRecipe(${recipe.id})">

                ${isRecipeSaved(recipe.id) ? "♥ Đã lưu" : "♡ Lưu công thức"}

            </button>

        </div>
    `).join("");
}


// LƯU HOẶC BỎ LƯU CÔNG THỨC
function toggleSavedRecipe(id) {
    const user = getCurrentUser();

    if (!user) {
        alert("Bạn cần đăng nhập để lưu công thức!");

        window.location.href = "login.html";
        return;
    }

    const key = getSavedKey();
    let saved = getSavedRecipes();

    if (saved.includes(Number(id))) {
        saved = saved.filter(item => item !== Number(id));

        alert("Đã bỏ lưu công thức!");
    } else {
        saved.push(Number(id));

        alert("Đã lưu công thức thành công!");
    }

    localStorage.setItem(key, JSON.stringify(saved));

    displayRecipes();
    renderRecipeDetail();
    renderSavedRecipes();
}


// HIỂN THỊ CHI TIẾT CÔNG THỨC
function renderRecipeDetail() {
    const recipeDetail = document.getElementById("recipeDetail");

    if (!recipeDetail) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const recipeId = Number(params.get("id"));

    const recipe = recipes.find(item => item.id === recipeId);

    if (!recipe) {
        recipeDetail.innerHTML = `
            <h2>Không tìm thấy công thức!</h2>
        `;
        return;
    }

    recipeDetail.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}">

        <h1>${recipe.name}</h1>

        <p class="recipe-description">
            ${recipe.description}
        </p>

        <h2>Nguyên liệu</h2>

        <ul>
            ${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}
        </ul>

        <h2>Cách thực hiện</h2>

        <ol>
            ${recipe.steps.map(step => `<li>${step}</li>`).join("")}
        </ol>

        <button
            class="save-btn ${isRecipeSaved(recipe.id) ? "saved" : ""}"
            onclick="toggleSavedRecipe(${recipe.id})">

            ${isRecipeSaved(recipe.id) ? "♥ Đã lưu" : "♡ Lưu công thức"}

        </button>
    `;
}


// HIỂN THỊ CÁC CÔNG THỨC ĐÃ LƯU
function renderSavedRecipes() {
    const savedList = document.getElementById("savedList");

    if (!savedList) {
        return;
    }

    const user = getCurrentUser();

    if (!user) {
        savedList.innerHTML = `
            <div class="empty-saved">
                <h3>Bạn chưa đăng nhập!</h3>

                <p>
                    Hãy đăng nhập để xem các công thức yêu thích.
                </p>

                <a href="login.html">Đăng nhập ngay</a>
            </div>
        `;
        return;
    }

    const savedIds = getSavedRecipes();

    const savedItems = recipes.filter(recipe =>
        savedIds.includes(recipe.id)
    );

    if (savedItems.length === 0) {
        savedList.innerHTML = `
            <div class="empty-saved">
                <h3>Chưa có công thức nào được lưu!</h3>

                <p>
                    Hãy khám phá các món bánh và lưu lại
                    công thức bạn yêu thích nhé.
                </p>

                <a href="index.html#recipes">
                    Khám phá công thức
                </a>
            </div>
        `;
        return;
    }

    savedList.innerHTML = savedItems.map(recipe => `
        <div class="recipe-card">

            <img src="${recipe.image}" alt="${recipe.name}">

            <h3>${recipe.name}</h3>

            <p>${recipe.description}</p>

            <a href="recipe.html?id=${recipe.id}">
                Xem công thức
            </a>

            <button
                class="save-btn saved"
                onclick="toggleSavedRecipe(${recipe.id})">

                ♥ Bỏ lưu

            </button>

        </div>
    `).join("");
}


// CHẠY CÁC CHỨC NĂNG
displayRecipes();
renderRecipeDetail();
renderSavedRecipes();