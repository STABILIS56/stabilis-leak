// Пароль для входа (можно изменить позже)
const CHAT_PASSWORD = "87B-THETA";  // будет раскрыт в видео

document.getElementById("loginBtn").addEventListener("click", function() {
    const inputPass = document.getElementById("passwordInput").value.trim();
    if (inputPass === CHAT_PASSWORD) {
        document.getElementById("login").style.display = "none";
        document.getElementById("chat").style.display = "block";
        // Устанавливаем дату последнего обновления
        document.getElementById("updateDate").innerText = new Date().toLocaleString();
        // Загружаем сообщения (они уже в chatlog.js)
        if (typeof loadMessages === "function") loadMessages();
    } else {
        document.getElementById("loginError").innerText = "ACCESS DENIED // НЕВЕРНЫЙ ПАРОЛЬ";
        setTimeout(() => { document.getElementById("loginError").innerText = ""; }, 3000);
    }
});

// Также можно разрешить Enter
document.getElementById("passwordInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        document.getElementById("loginBtn").click();
    }
});