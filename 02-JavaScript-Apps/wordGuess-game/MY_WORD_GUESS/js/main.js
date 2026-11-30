
let numberOfTry = 6;
let numberOfLetter = 6;
let currentTry = 1;
let numberOfHints = 2;


let messageArea = document.querySelector(".message");
let words = ["master","doctor","enginer","bashar","batota"];
let wordToGuess = words[Math.floor(Math.random() * words.length)];
console.log(wordToGuess);
const gameHelp = document.querySelector(".game-side .game-help");

function generateInput(){

    const inputsContainer = document.querySelector(".inputs");
    for(let i = 1; i <= numberOfTry; i++){

        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML = `<span>Try ${i}</span>`;

        if( i !== 1){
            tryDiv.classList.add("disabled-input");   
        }

        for(let j = 1; j <= numberOfTry; j++){
            const input = document.createElement("input");
            input.id = `input-${i}-letter-${j}`;
            input.type = "text";
            input.setAttribute("maxlength","1"); 
            tryDiv.appendChild(input);
        }

        inputsContainer.appendChild(tryDiv);

    }
    inputsContainer.children[0].children[1].focus();

    const inputsInDisabledDiv = document.querySelectorAll(".disabled-input input");
    inputsInDisabledDiv.forEach((input) => input.disabled = true);

    const inputs = document.querySelectorAll("input");
    inputs.forEach((input,index) => {

        input.addEventListener("input",function(){
            this.value = this.value.toUpperCase();
            const nextInput = inputs[index + 1];
            if(nextInput) nextInput.focus();
        });

        input.addEventListener("keydown",function(event){
            
            if(event.key ==="ArrowRight"){
                const nextInput = inputs[index + 1];
                if(nextInput) nextInput.focus();
            }
            if(event.key ==="ArrowLeft"){
                const prevInput = inputs[index - 1];
                if(prevInput) prevInput.focus();
            }
        });
    });
    
}

const guessButton =  document.querySelector(".check");
guessButton.addEventListener("click",function(event){
    let success = true;
    const inputField = document.querySelector(`.try-${currentTry}`);
    const enabledInputs = document.querySelectorAll(".inputs input:not([disabled])");
    enabledInputs.forEach((input,index) =>{
        let inputLetter = input.value.toLowerCase();
        let actualLetter = wordToGuess[index];
        if(inputLetter === actualLetter){
            input.classList.add("in-place");
        }
        else if(wordToGuess.includes(inputLetter)){
            input.classList.add("not-in-place");
            success = false;
        }else{
            input.classList.add("no");
            success = false;
        }
    });

    if(success){
        messageArea.innerHTML = `You Win The Word Is <span>${wordToGuess}</span>`;
        let allTries = document.querySelectorAll(".inputs > div");
        allTries.forEach((tryDiv)=> tryDiv.classList.add("disabled-input"));
        guessButton.disabled = true;
    }
    else{
        inputField.classList.add("disabled-input");
        const currentTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        currentTryInputs.forEach((input) => input.disabled = true);

        currentTry++;

        const nextTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        nextTryInputs.forEach((input) => input.disabled = false);
        let el = document.querySelector(`.try-${currentTry}`);

        if(el){
            el.classList.remove("disabled-input");
            el.children[1].focus();
        }else{
            
            guessButton.disabled = true;
            messageArea.innerHTML = `You Lose The Word Is <span>${wordToGuess}</span>`;
        }
        
    }
    
});

const hintsButton = document.querySelector(".hint");
document.querySelector(".hint span").innerHTML = numberOfHints;
hintsButton.addEventListener("click",function(){

    if(numberOfHints > 0){
        numberOfHints--;
        document.querySelector(".hint span").innerHTML = numberOfHints;
    }
    if(numberOfHints === 0){
        hintsButton.disabled = true;
    }

    const enabledInputs = document.querySelectorAll("input:not([disabled])");
    const emptyEnabledInputs = Array.from(enabledInputs).filter((input) => input.value === "");

    if(emptyEnabledInputs.length > 0){
        let randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
        let randomInput = emptyEnabledInputs[randomIndex];
        let indexToFill = Array.from(enabledInputs).indexOf(randomInput);

        if(indexToFill !== -1 ){
            randomInput.value = wordToGuess[indexToFill].toUpperCase();
        }
    }
    
});


document.addEventListener("keydown",function(event){

    if(event.key === "Backspace"){
        const inputs = document.querySelectorAll(".inputs input:not([disabled])");
        const currentIndex = Array.from(inputs).indexOf(document.activeElement);

        if(currentIndex > 0){
            const currentInput = inputs[currentIndex];
            const prevInput = inputs[currentIndex - 1];
            currentInput.value = "";
            prevInput.value = "";
            prevInput.focus();
        }
    }
});

function helpToFindAnswer(){
    if(wordToGuess === "doctor"){

        gameHelp.innerHTML = `Person Who Save People Life`;

    }else if(wordToGuess === "batota"){

        gameHelp.innerHTML = `The Most Amazing Queen In The World`;

    }else if(wordToGuess === "bashar"){

        gameHelp.innerHTML = `الأمام علي بالاسد بشر`;

    }else if(wordToGuess === "enginer"){

        gameHelp.innerHTML = `The Job That Build The Earth`;

    }else if(wordToGuess === "master"){

        gameHelp.innerHTML = `Who Build The New Generation`;

    }
}

helpToFindAnswer();

window.onload = function(){
    generateInput();
}