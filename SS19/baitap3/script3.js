const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("login-email");
const passwordInput = document.getElementById("login-password");
const togglePassword = document.getElementById("toggle-password");

// 1. Tính năng Ẩn/Hiện mật khẩu
togglePassword.addEventListener("click", function() {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
});

// 2. Xử lý Đăng nhập
loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();
    const rememberMe = document.getElementById("remember").checked;

    // Lấy dữ liệu user đã đăng ký từ localStorage (giả sử key là "users")
    const registeredUser = JSON.parse(localStorage.getItem("users"));

    // Kiểm tra bỏ trống
    if (!emailValue || !passwordValue) {
        alert("Email và Password không được bỏ trống!");
        return;
    }

    // Kiểm tra trùng khớp thông tin
    if (registeredUser && emailValue === registeredUser.email && passwordValue === registeredUser.password) {
        
        // 3. Tính năng ghi nhớ tài khoản trong 24 giờ
        if (rememberMe) {
            const expiry = new Date().getTime() + (24 * 60 * 60 * 1000); // 24h từ bây giờ
            localStorage.setItem("loginSession", JSON.stringify({ email: emailValue, expiry }));
        }

        alert("Đăng nhập thành công!");
        
        // 4. Chuyển trang chủ
        window.location.href = "index.html"; 
    } else {
        alert("Email hoặc mật khẩu không chính xác!");
    }
});

// 5. Kiểm tra session khi vừa vào trang (tùy chọn)
window.onload = function() {
    const session = JSON.parse(localStorage.getItem("loginSession"));
    if (session) {
        const now = new Date().getTime();
        if (now < session.expiry) {
            // Nếu còn hạn thì tự đăng nhập luôn hoặc điền sẵn email
            emailInput.value = session.email;
        } else {
            localStorage.removeItem("loginSession");
        }
    }
};
