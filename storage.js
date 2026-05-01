console.log(localStorage);
console.log(sessionStorage);

//local storage
localStorage.setItem("username", "Tomiwa")
let username = localStorage.getItem("username");
document.getElementById("demo").innerHTML = "Hello "+ username;

//localStorage.removeItem("username");
//localStorage.clear();
console.log(localStorage.length);


//SESSION STORAGE
sessionStorage.setItem("user", "Guest")
let user = sessionStorage.getItem("user");
console.log(user);

//sessionStorage.removeItem("user");

let btns = document.getElementById("btn");
let form = document.getElementById("inputform")
let nameinput = document.getElementById("name")
let userinput = document.getElementById("username")
let numberinput = document.getElementById("number")
let emailinput = document.getElementById("email")

form.addEventListener("submit", (e) =>{
    e.preventDefault();
    let name = nameinput.value;
    let username = userinput.value;
    let number = numberinput.value;
    let email = emailinput.value;

    console.log(name);
    console.log(username);
    console.log(email);
    console.log(number);
    
    localStorage.setItem("name", name);
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);    
    localStorage.setItem("number", number);    

    
    form.reset();



})
