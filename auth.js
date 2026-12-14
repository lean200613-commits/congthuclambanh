// =====================================
// 1. LẤY DANH SÁCH TÀI KHOẢN
// =====================================

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}


// =====================================
// 2. LẤY TÀI KHOẢN ĐANG ĐĂNG NHẬP
// =====================================

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}


// =====================================
// 3. ĐĂNG KÝ TÀI KHOẢN
// =====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();

        const email = document.getElementById("registerEmail")
            .value.trim().toLowerCase();

        const password = document.getElementById("registerPassword").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("registerMessage");

        const users = getUsers();

        // KIỂM TRA MẬT KHẨU
        if (password.length < 6) {
            message.textContent = "Mật khẩu phải có ít nhất 6 ký tự!";
            return;
        }

        // KIỂM TRA XÁC NHẬN MẬT KHẨU
        if (password !== confirmPassword) {
            message.textContent = "Mật khẩu xác nhận không khớp!";
            return;
        }

        // KIỂM TRA EMAIL ĐÃ TỒN TẠI
        const existingUser = users.find(function(user) {
            return user.email === email;
        });

        if (existingUser) {
            message.textContent = "Email này đã được đăng ký!";
            return;
        }

        // TẠO TÀI KHOẢN MỚI
        const newUser = {
            name: name,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        // TỰ ĐỘNG ĐĂNG NHẬP SAU KHI ĐĂNG KÝ
        localStorage.setItem("currentUser", JSON.stringify({
            name: newUser.name,
            email: newUser.email
        }));

        alert("Đăng ký thành công!");

        window.location.href = "index.html";
    });
}


// =====================================
// 4. ĐĂNG NHẬP
// =====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail")
            .value.trim().toLowerCase();

        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        const users = getUsers();

        // TÌM TÀI KHOẢN PHÙ HỢP
        const user = users.find(function(item) {
            return item.email === email &&
                   item.password === password;
        });

        if (user) {

            // LƯU THÔNG TIN NGƯỜI ĐANG ĐĂNG NHẬP
            localStorage.setItem("currentUser", JSON.stringify({
                name: user.name,
                email: user.email
            }));

            alert("Đăng nhập thành công!");

            window.location.href = "index.html";

        } else {

            message.textContent = "Email hoặc mật khẩu không chính xác!";

        }
    });
}


// =====================================
// 5. CẬP NHẬT THANH ĐIỀU HƯỚNG
// =====================================

function updateNavigation() {

    const navAccount = document.getElementById("navAccount");

    const memberArea = document.getElementById("memberArea");

    const memberGreeting = document.getElementById("memberGreeting");

    const currentUser = getCurrentUser();

    if (navAccount) {

        navAccount.innerHTML = "";

        if (currentUser) {

            // HIỂN THỊ TÊN TÀI KHOẢN
            const greeting = document.createElement("span");

            greeting.textContent = "Xin chào, " + currentUser.name;

            greeting.style.color = "white";


            // LINK CÔNG THỨC ĐÃ LƯU
            const savedLink = document.createElement("a");

            savedLink.href = "saved.html";

            savedLink.textContent = "♥ Đã lưu";


            // NÚT ĐĂNG XUẤT
            const logoutButton = document.createElement("button");

            logoutButton.textContent = "Đăng xuất";

            logoutButton.addEventListener("click", logout);


            navAccount.appendChild(greeting);

            navAccount.appendChild(savedLink);

            navAccount.appendChild(logoutButton);

        } else {

            // CHƯA ĐĂNG NHẬP
            const loginLink = document.createElement("a");

            loginLink.href = "login.html";

            loginLink.textContent = "Đăng nhập";


            const registerLink = document.createElement("a");

            registerLink.href = "register.html";

            registerLink.textContent = "Đăng ký";

            registerLink.className = "register-btn";


            navAccount.appendChild(loginLink);

            navAccount.appendChild(registerLink);

        }
    }


    // HIỂN THỊ KHU VỰC THÀNH VIÊN
    if (memberArea) {

        if (currentUser) {

            memberArea.hidden = false;

            if (memberGreeting) {
                memberGreeting.textContent =
                    "Xin chào, " + currentUser.name + "!";
            }

        } else {

            memberArea.hidden = true;

        }
    }
}


// =====================================
// 6. ĐĂNG XUẤT
// =====================================

function logout() {

    localStorage.removeItem("currentUser");

    alert("Bạn đã đăng xuất!");

    window.location.href = "index.html";

}


// =====================================
// 7. CHẠY KHI MỞ TRANG
// =====================================

updateNavigation();