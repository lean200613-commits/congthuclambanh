const recipes = [
    {
        id: 1,
        name: "Bánh kem dâu",
        description: "Bánh bông lan mềm mịn kết hợp cùng kem tươi và dâu tây.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",

        ingredients: [
            "200g bột mì",
            "4 quả trứng gà",
            "150g đường",
            "100ml sữa tươi",
            "200ml kem tươi",
            "Dâu tây để trang trí"
        ],

        steps: [
            "Đánh bông trứng với đường.",
            "Rây bột mì vào hỗn hợp và trộn đều.",
            "Thêm sữa tươi rồi tiếp tục trộn nhẹ.",
            "Đổ bột vào khuôn và nướng ở 170°C khoảng 30 phút.",
            "Đợi bánh nguội, phủ kem tươi và trang trí bằng dâu tây."
        ]
    },

    {
        id: 2,
        name: "Cupcake",
        description: "Những chiếc bánh nhỏ xinh, mềm thơm và dễ thực hiện.",

        image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=80",

        ingredients: [
            "150g bột mì",
            "2 quả trứng gà",
            "100g đường",
            "80g bơ lạt",
            "80ml sữa tươi",
            "Kem tươi để trang trí"
        ],

        steps: [
            "Đánh bơ với đường cho đến khi mềm mịn.",
            "Cho trứng vào và đánh đều.",
            "Thêm bột mì và sữa tươi, trộn thành hỗn hợp đồng nhất.",
            "Chia bột vào các khuôn cupcake.",
            "Nướng ở 170°C khoảng 20 phút.",
            "Đợi bánh nguội rồi trang trí bằng kem tươi."
        ]
    },

    {
        id: 3,
        name: "Tiramisu",
        description: "Món bánh nổi tiếng với vị béo của phô mai và hương cà phê.",

        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",

        ingredients: [
            "200g phô mai mascarpone",
            "100ml cà phê đen",
            "100ml kem tươi",
            "50g đường",
            "Bánh ladyfinger",
            "Bột cacao"
        ],

        steps: [
            "Đánh kem tươi với đường đến khi bông mềm.",
            "Trộn mascarpone với hỗn hợp kem.",
            "Nhúng nhanh bánh ladyfinger vào cà phê.",
            "Xếp bánh vào khuôn rồi phủ một lớp kem.",
            "Tiếp tục xếp xen kẽ bánh và kem.",
            "Rắc bột cacao lên mặt và để lạnh ít nhất 4 giờ."
        ]
    },

    {
        id: 4,
        name: "Cheesecake",
        description: "Bánh phô mai béo mịn với phần đế bánh quy giòn thơm.",

        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",

        ingredients: [
            "200g cream cheese",
            "100g bánh quy",
            "50g bơ lạt",
            "80g đường",
            "2 quả trứng",
            "100ml kem tươi"
        ],

        steps: [
            "Nghiền nhỏ bánh quy và trộn với bơ tan chảy.",
            "Dàn hỗn hợp bánh quy xuống đáy khuôn.",
            "Đánh cream cheese với đường cho mịn.",
            "Thêm trứng và kem tươi rồi trộn đều.",
            "Đổ hỗn hợp lên phần đế bánh.",
            "Nướng cách thủy ở 160°C khoảng 45-50 phút."
        ]
    },

    {
        id: 5,
        name: "Brownie chocolate",
        description: "Bánh brownie mềm ẩm, đậm vị chocolate và thơm mùi bơ.",

        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",

        ingredients: [
            "150g chocolate đen",
            "100g bơ lạt",
            "100g đường",
            "2 quả trứng",
            "80g bột mì",
            "20g bột cacao"
        ],

        steps: [
            "Đun chảy chocolate cùng bơ lạt.",
            "Đánh trứng với đường.",
            "Đổ chocolate đã tan vào hỗn hợp trứng.",
            "Rây bột mì và cacao vào rồi trộn đều.",
            "Đổ hỗn hợp vào khuôn đã lót giấy nến.",
            "Nướng ở 175°C khoảng 25 phút rồi để nguội trước khi cắt."
        ]
    }
];

// Hiển thị danh sách công thức
function displayRecipes() {
    const recipeList = document.getElementById("recipeList");

    recipeList.innerHTML = recipes.map(recipe => `
        <div class="recipe-card">

            <img src="${recipe.image}" alt="${recipe.name}">

            <div class="recipe-info">
                <h3>${recipe.name}</h3>

                <p>${recipe.description}</p>

                <button onclick="showRecipe(${recipe.id})">
                    Xem công thức
                </button>
            </div>

        </div>
    `).join("");
}

// Hiển thị chi tiết công thức
function showRecipe(id) {
    const recipe = recipes.find(item => item.id === id);

    document.getElementById("detailImage").src = recipe.image;
    document.getElementById("detailName").textContent = recipe.name;
    document.getElementById("detailDescription").textContent = recipe.description;

    document.getElementById("detailIngredients").innerHTML =
        recipe.ingredients.map(item => `<li>${item}</li>`).join("");

    document.getElementById("detailSteps").innerHTML =
        recipe.steps.map(item => `<li>${item}</li>`).join("");

    document.getElementById("recipeModal").style.display = "flex";
}

// Đóng chi tiết
function closeRecipe() {
    document.getElementById("recipeModal").style.display = "none";
}

// Bấm ra ngoài để đóng
document.getElementById("recipeModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeRecipe();
    }
});

// Chạy website
displayRecipes();