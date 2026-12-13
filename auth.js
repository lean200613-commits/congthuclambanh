// LẤY DANH SÁCH TÀI KHOẢN
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}


// ĐĂNG KÝ
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        const users = getUsers();

        if (password.length < 6) {
            message.textContent = "Mật khẩu phải có ít nhất 6 ký tự!";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Mật khẩu xác nhận không khớp!";
            return;
        }

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            message.textContent = "Email này đã được đăng ký!";
            return;
        }

        const newUser = {
            name: name,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        // Đăng nhập luôn sau khi đăng ký
        localStorage.setItem("currentUser", JSON.stringify({
            name: newUser.name,
            email: newUser.email
        }));

        alert("Đăng ký thành công!");
        window.location.href = "index.html";
    });
}


// ĐĂNG NHẬP
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const users = getUsers();

        const user = users.find(function(item) {
            return item.email === email && item.password === password;
        });

        if (user) {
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


// HIỂN THỊ TÊN TÀI KHOẢN TRÊN TRANG CHỦ
const navAccount = document.getElementById("navAccount");

if (navAccount) {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (currentUser) {
        navAccount.innerHTML = "";

        const greeting = document.createElement("span");
        greeting.textContent = "Xin chào, " + currentUser.name;
        greeting.style.color = "white";

        const logoutButton = document.createElement("button");
        logoutButton.textContent = "Đăng xuất";
        logoutButton.addEventListener("click", logout);

        navAccount.appendChild(greeting);
        navAccount.appendChild(logoutButton);
    }
}


// ĐĂNG XUẤT
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}