function clearDisplay() {
    document.getElementById("display").value = "";
}

function appendToDisplay(value) {
    document.getElementById("display").value += value;
}

function deleteLast() {
    const display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    const display = document.getElementById("display");

    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
const themeBtn = document.getElementById("theme-btn");

themeBtn.onclick = function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML="☀️";
    }
    else{
        themeBtn.innerHTML="🌙";
    }

}
document.addEventListener("keydown", function(event){

    const key = event.key;

    // Numbers
    if(!isNaN(key)){
        appendToDisplay(key);
    }

    // Operators
    else if(["+", "-", "*", "/", ".", "(", ")", "%" ].includes(key)){
        appendToDisplay(key);
    }

    // Enter = Calculate
    else if(key === "Enter"|| key === "="){
        event.preventDefault();
        calculateResult();
    }

    // Backspace = Delete last character
    else if(key === "Backspace"){
        deleteLast();
    }

    // Escape = Clear
    else if(key === "Escape"){
        clearDisplay();
    }
    else if(key === "c" || key === "C"){
        clearDisplay();
    }
  

});