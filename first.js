let SlidreValue = document.getElementById('SlidreValue');
let InputSlider = document.getElementById('InputSlider');
let inputbox = document.getElementById('inputbox');
let lowercase = document.getElementById('lowercase');
let uppercase = document.getElementById('uppercase');
let Numbers = document.getElementById('Numbers');
let Symbols = document.getElementById('Symbols');
let Genbtn = document.getElementById('Genbtn');
let copyIcon = document.getElementById('copyIcon');



SlidreValue.textContent = InputSlider.value;
InputSlider.addEventListener('input', () => {
    SlidreValue.textContent = InputSlider.value;

});

Genbtn.addEventListener("click", () => {

    inputbox.value = generatePassword();
});

let upperchars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let lowerchars = 'abcdefghijklmnopqrstuvwxyz';
let numbers = '0123456789';
let sym = '~!@#$%^&*'

function generatePassword() {
    let generatePassword = '';
    let Allchar = '';
    Allchar += lowercase.checked ? lowerchars : "";
    Allchar += uppercase.checked ? upperchars : "";
    Allchar += Numbers.checked ? numbers : "";
    Allchar += Symbols.checked ? sym : "";

    let i = 1;
    while (i <= InputSlider.value) {

        generatePassword += Allchar.charAt(Math.floor(Math.random() * Allchar.length));
        i++;
    }
    return generatePassword;
} 



copyIcon.addEventListener("click", () => {
    if (inputbox.value.length > 0) {
        copyIcon.innerText = 'check';
        navigator.clipboard.writeText(inputbox.value);
        copyIcon.title = "Password Copied";

        setTimeout(() => {
            copyIcon.innerText = 'content_copy';
            copyIcon.title = "Copy Password";
        }, 2000); // 2 सेकंड बाद फिर से कॉपी वाला icon
    }
});
