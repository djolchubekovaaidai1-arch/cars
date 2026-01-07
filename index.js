
// setItem (key,value)
//string
localStorage.setItem("theme", "dark")
//number
localStorage.setItem("total", 4000)
//object
const user = {
    email: "kutman@gmail.com",
    password: "3333"
}

// {} -> JSON string
// localStorage.setItem("user", JSON.stringify(user))

//DOM 
const h4 = document.createElement("h4")
const price = localStorage.getItem("total")
h4.textContent = `total: ${price} com`
document.body.appendChild(h4)

//DOM EVENTS - onclick , onchange
const loginBtn = document.querySelector("#login")
const form = document.querySelector(".form")
const userInStorage = localStorage.getItem("user")

if (userInStorage) {
    loginBtn.style.display = "none";

    const logoutBtn = document.querySelector("#logout");

    logoutBtn.onclick = () => {
        localStorage.removeItem("user");
        location.reload();
    };

    logoutBtn.onclick = () => {
    if (confirm("Вы точно хотите выйти?")) {
        localStorage.removeItem("user");
        location.reload();
    }
};

}


loginBtn.onclick = () => {
    form.style.display = "block"
}

const submit = document.querySelector("#submit")
const inputEmail = document.querySelector("input[type=email]")
const inputPassword = document.querySelector("input[type=password]")

submit.onclick = () => {
    if (!inputEmail.value || !inputPassword.value) {
        alert("Введите email и пароль!");
        return;
    }


    const user = {
        email: inputEmail.value,
        password: inputPassword.value
    }
    localStorage.setItem("user", JSON.stringify(user))
    loginBtn.style.display = "none" 
    form.style.display = "none"
}


