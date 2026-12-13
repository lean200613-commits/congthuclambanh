const recipes = [
    {
        name: "Bánh kem dâu",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
        description: "Bánh kem mềm mịn kết hợp cùng dâu tây tươi.",
        ingredients: [
            "Bột mì",
            "Trứng gà",
            "Đường",
            "Kem tươi",
            "Dâu tây"
        ],
        steps: [
            "Đánh trứng với đường cho bông mịn.",
            "Trộn bột mì vào hỗn hợp.",
            "Đổ bột vào khuôn và nướng chín.",
            "Đánh kem tươi rồi phủ lên bánh.",
            "Trang trí bằng dâu tây."
        ]
    },
    {
        name: "Cupcake",
        image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800",
        description: "Những chiếc bánh nhỏ xinh, thơm ngon và mềm xốp.",
        ingredients: [
            "Bột mì",
            "Trứng gà",
            "Sữa tươi",
            "Đường",
            "Bơ"
        ],
        steps: [
            "Trộn bơ và đường cho mềm mịn.",
            "Thêm trứng và sữa tươi.",
            "Cho bột mì vào trộn đều.",
            "Chia bột vào khuôn cupcake.",
            "Nướng bánh đến khi chín."
        ]
    },
    {
        name: "Tiramisu",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800",
        description: "Món bánh nổi tiếng với hương vị cà phê đặc trưng.",
        ingredients: [
            "Bánh ladyfinger",
            "Mascarpone",
            "Cà phê",
            "Trứng gà",
            "Bột cacao"
        ],
        steps: [
            "Pha cà phê và để nguội.",
            "Trộn mascarpone với hỗn hợp kem trứng đã chuẩn bị.",
            "Nhúng bánh ladyfinger vào cà phê.",
            "Xếp bánh và kem thành từng lớp.",
            "Rắc cacao và làm lạnh trước khi dùng."
        ]
    },
    {
        name: "Cheesecake",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
        description: "Bánh phô mai béo ngậy với lớp bánh mềm mịn.",
        ingredients: [
            "Cream cheese",
            "Bánh quy",
            "Bơ lạt",
            "Đường",
            "Kem tươi"
        ],
        steps: [
            "Nghiền bánh quy và trộn với bơ.",
            "Ép hỗn hợp xuống đáy khuôn.",
            "Đánh cream cheese với đường và kem tươi.",
            "Đổ hỗn hợp vào khuôn.",
            "Nướng cách thủy hoặc làm lạnh tùy công thức."
        ]
    },
    {
        name: "Brownie Chocolate",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
        description: "Bánh chocolate mềm ẩm với vị cacao đậm đà.",
        ingredients: [
            "Chocolate đen",
            "Bơ lạt",
            "Bột mì",
            "Trứng gà",
            "Đường",
            "Bột cacao"
        ],
        steps: [
            "Đun chảy chocolate cùng bơ.",
            "Đánh trứng với đường.",
            "Trộn hỗn hợp chocolate vào trứng.",
            "Thêm bột mì và cacao.",
            "Đổ vào khuôn và nướng chín."
        ]
    }
];

// Hiển thị các món bánh
const recipeList = document.getElementById("recipeList");

recipeList.innerHTML = recipes.map((recipe, index) => `
    <div class="recipe-card">
        <img src="${recipe.image}" alt="${recipe.name}">
        <h3>${recipe.name}</h3>
        <p>${recipe.description}</p>
        <button onclick="showRecipe(${index})">
            Xem công thức
        </button>
    </div>
`).join("");

// Hiển thị chi tiết công thức
function showRecipe(index) {
    const recipe = recipes[index];

    document.getElementById("detailImage").src = recipe.image;
    document.getElementById("detailName").textContent = recipe.name;
    document.getElementById("detailDescription").textContent = recipe.description;

    document.getElementById("detailIngredients").innerHTML =
        recipe.ingredients.map(item => `<li>${item}</li>`).join("");

    document.getElementById("detailSteps").innerHTML =
        recipe.steps.map(item => `<li>${item}</li>`).join("");

    document.getElementById("recipeModal").style.display = "block";
}

// Đóng cửa sổ công thức
document.getElementById("closeModal").addEventListener("click", function() {
    document.getElementById("recipeModal").style.display = "none";
});

document.getElementById("recipeModal").addEventListener("click", function(event) {
    if (event.target === this) {
        this.style.display = "none";
    }
});