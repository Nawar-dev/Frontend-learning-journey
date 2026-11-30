

// Get Letter And Append Them in  Letter Container
const letters = "abcdefghijklmnopqrstuvwxyz";
let letterContainer = document.querySelector(".letters");
let lettersArray = Array.from(letters);
lettersArray.forEach(letter => {

    let spans = document.createElement("span");
    spans.className = "letter-box";
    spans.innerHTML = letter;

    letterContainer.appendChild(spans);
});

// Load Words From External JSON File

fetch("object.json")
.then(response => response.json())
.then(words => {
    
    // Get Spans In Help Box
    let firstSpan = document.querySelector(".main-title .help-box span");
    let secondSpan = document.querySelector(".main-title .the-Word");

    // Get Random Properite(Key)
    let randomKeysArray = Object.keys(words);
    let randomIndexKey = Math.floor(Math.random() * randomKeysArray.length);
    let randomKey = randomKeysArray[randomIndexKey];

    // Array Of The Random Value In The Key
    let randomKeyValuesArray = words[randomKey];
    
    // Get Random Value From The Key Array(randomValue)
    let randomIndexValue = Math.floor(Math.random() * randomKeyValuesArray.length);
    let randomValue = randomKeyValuesArray[randomIndexValue];

    // Append The Random Key In The Help box First Span
    firstSpan.innerHTML = randomKey + " : ";

    // Append The Random Value In The Help box Second Span
    secondSpan.appendChild(document.createTextNode(randomValue));

    
    // Get The Container Of The Word Place
    let wordPlaceContainer = document.querySelector(".word-place");

    // Create Spans Depend On The Random Word Length
    for(let i = 0; i < randomValue.length; i++){

        let spans = document.createElement("span");
        wordPlaceContainer.appendChild(spans);

    }

    // Variable To Store Every Letter Achieve True
    let copyWordToCheck = "";

    // Get The Spans In Letters Guess Word Container
    let guessWordContainerSpans = document.querySelectorAll(".word-place span");

    // Get Array From The Random Word
    let actualWordArray = Array.from(randomValue.toLowerCase());

    actualWordArray.forEach((letter,index) => {

        // Check If The Letter Is Space
        if(letter === " "){

            guessWordContainerSpans[index].classList.add("empty");
            guessWordContainerSpans[index].innerHTML = " ";
            copyWordToCheck += " ";
        }
    });

    // Game Logic

    // Counter To The Number Of Error
    let wrongNumber = 0;

    // Get The Hangman Draw Container
    let hangman = document.querySelector(".hangman-draw");

    // Event When We Click On A Letter
    document.addEventListener("click",(e) => {

    // Variable To Check If The Word Is True Or Not
    let status = false;

    // Check If The Element Was Clicked Is One Of Spans That Contain Letter
    if(e.target.classList.contains("letter-box")){

        // Add Class Clicked On The Span To Applay Css Style
        e.target.classList.add("clicked");
        
        // Loop On The Letters Of The Random Word
        actualWordArray.forEach((letter,index) => {
            
            // Check If The Letter That Clicked On It Equal To The Word Letter
            if(letter === e.target.innerHTML.toLowerCase()){

                // Add It To The Word-Space
                guessWordContainerSpans[index].innerHTML = letter;

                // Change The Status Value
                status = true;

                // Add Letter To Check From The All Word Later
                copyWordToCheck += letter;
                
            }

        });

        // If Letter Is Wrong
        if(status === false){

            // Increase The Number Of Wrong Variable
            wrongNumber++;

            // Add The Class With Number Of Wrong To hangman div To Draw The Part Of Draw
            hangman.classList.add(`wrong-${wrongNumber}`);

            // Check If Number Of Wrong Equal To 8 Then You Fail
            if(wrongNumber === 8){
                endGame();
            }
        }
        // Check If The All Word In Word Space The Player Is Win
        if(copyWordToCheck.length == randomValue.length){

            // Text The Will Send To The Success Function
            let textNode = " ";
            
            // Check If Wrong Number equal To Zero
            if(wrongNumber === 0){

                textNode = `You Win , With <span>${wrongNumber}</span> Wrongs...<span>Perfect</span>`;

            }else if(wrongNumber > 0 & wrongNumber <= 3){

                textNode = `You Win , With <span>${wrongNumber}</span> Wrongs...<span>Good</span>`;

            }else if(wrongNumber > 3 & wrongNumber < 8){

                textNode = `You Win , With <span>${wrongNumber}</span> Wrongs...<span>Not Bad</span>`;

            }
            success(textNode);

        }
    }
    
});

// End Game Function
function endGame(){

    // Create Div That Contain The Msg
    let endGameMsg = document.createElement("div");

    // Add Class prop The Div
    endGameMsg.classList.add("prop");
    
    // Add Msg To The Div
    endGameMsg.innerHTML = `Game Over, The Word Is <span>${randomValue}</span>`;

    // Add Div To The Body
    document.body.appendChild(endGameMsg);

    // Play Sound When The Function Call => When The Player Fail
    try {
        document.getElementById("fail").play();
    } catch (error) {
        console.error("Failed to load audio", error);
    }

}

// Success Function
function success(textNode){

    // Create Div That Contain Msg
    let endGameMsg = document.createElement("div");

    // Add Class prop To The Div
    endGameMsg.classList.add("prop");

    // Add Dynamic Msg To The Div
    endGameMsg.innerHTML = textNode;

    // Add Div To The Body
    document.body.appendChild(endGameMsg);

    // Play Sound When The Function Is Call => The Player Win
    try {
        document.getElementById("success").play();
    } catch (error) {
        console.error("Failed to load audio", error);
    }
    

}

})
.catch(error => {
    console.error("Failed to load words.json:", error);
});
