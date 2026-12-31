import * as Deadfish from "./modules/deadfish.js";

function evaluateInput() {
    const inputTextArea = document.getElementById("input");
    const outputTextArea = document.getElementById("output");

    let inputText = inputTextArea.value.trim();
    
    if (Deadfish.isValidInput(inputText)) {
        outputTextArea.value = Deadfish.evaluate(inputText);
    } else {
        alert("Invalid Input!");        
    }
}

const evalBtn = document.getElementById("eval-btn");
evalBtn.addEventListener("click", evaluateInput);
