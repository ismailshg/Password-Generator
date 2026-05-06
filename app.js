const passwordIn = document.querySelector("#password");

const length = 15;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "@#$%^&*()_-|+<>~!{}[]";

const mixed = upperCase + lowerCase + number + symbol;

function createPassword(){
    let password = "";
    password += upperCase[Math.floor(Math.random()*upperCase.length)];
    password += lowerCase[Math.floor(Math.random()*lowerCase.length)];
    password += number[Math.floor(Math.random()*number.length)];
    password += symbol[Math.floor(Math.random()*symbol.length)];
    
    while(password.length < length){
        password += mixed[Math.floor(Math.random()*mixed.length)];
        
    }
    passwordIn.value = password;
    console.log(password);
}

function copyPass(){
    passwordIn.select();
    document.execCommand("copy");
}