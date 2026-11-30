// ==================== Memory Game ====================  //

let isProcessing = false;
let wrongTries = 0;
let duration = 1000;
let playerNumber = parseInt(localStorage.getItem("playerCount")) || 0;
let totalSeconds = 60;
let timerInterval;
// Variable To Store The Number Of Matched Blocks Number To Make The Success State
let mathcedBlocksNumber = 2;
// Declare An Empty Array Of Blocks
let blocks = [];
let numberOfBlocks = 0;

// Variable To Control The Number Of Blocks [Every Photo Display 2 Blocks]
let count = 10;

const blocksContainer = document.querySelector("main");
const startButton = document.querySelector(".start button");
const timerElement = document.querySelector(".timer");
const gameOverElement = document.querySelector(".game-over");
const removeButton = document.querySelector(".start .remove");
const playerScoreTable = document.querySelector(".player-score table tbody");

window.onload = function () {

     // Return Data From Local Storage 
    for (let i = 1; i <= playerNumber; i++) {

        let playerData = retrievePlayerData(i);

        if (playerData.name && playerData.tries) {

            // Add A New Row To The Player Score Table
            let newRow = document.createElement("tr");
            newRow.innerHTML = `<td>${playerData.name}</td><td>${playerData.tries}</td>`;
            playerScoreTable.appendChild(newRow);

        }

    }
};

function flipBlock(selectedBlock) {

    if (isProcessing || selectedBlock.classList.contains("is-flipped") || selectedBlock.classList.contains("is-matched")) {

        return; // Ignore clicks while processing or on already flipped / matched blocks

    }

    // Add Class is-flip
    selectedBlock.classList.add("is-flipped");

    // Collect All Flipped Cards
    let allFlippedBlocks = blocks.filter(flippedBlock => flippedBlock.classList.contains("is-flipped"));

    // If Theres Two Selected Blocks
    if (allFlippedBlocks.length === 2) {

        
        isProcessing = true;

        if(allFlippedBlocks[0].dataset.technology === allFlippedBlocks[1].dataset.technology) {
            
            // Remove The is-flipped Class
            setTimeout(() => {

                // Remove is-flipped Class
                allFlippedBlocks[0].classList.remove("is-flipped");
                allFlippedBlocks[1].classList.remove("is-flipped");

                // Add is-matched Class
                allFlippedBlocks[0].classList.add("is-matched");
                allFlippedBlocks[1].classList.add("is-matched");

                // Increase The Match Blocks Number
                mathcedBlocksNumber += 2;

            },duration);

            // Play Success Sound
            document.getElementById("success").play();

            isProcessing = false;

            // Success State
            if(mathcedBlocksNumber === blocks.length){

                storePlayerData(document.querySelector(".name span").innerHTML, wrongTries,playerNumber);

                // Stop The Timer
                clearInterval(timerInterval);

                // Display Success Message
                gameOverElement.style.fontSize = "50px";
                gameOverElement.innerHTML = `Congratulations! You Won!`;
                gameOverElement.style.display = "block";

                // Sound Effect For Success
                document.getElementById("success-end").play();

            }

        }else{

            // Increase The Wrong Tries Number
            wrongTries++;
            document.querySelector(".tries span").innerHTML = wrongTries;

            // Wait For The Duration Then Remove The is-flipped Class
            setTimeout(() => {

                allFlippedBlocks[0].classList.remove("is-flipped");
                allFlippedBlocks[1].classList.remove("is-flipped");
                isProcessing = false;
            }, duration);

        }

    }

}
// Shuffle Function
function shuffle(array) {
    let current  = array.length, temporary, random;

    while (current > 0) {

        // Get Random Number
        random = Math.floor(Math.random() * current);

        // Decrease Current By One
        current--;

        // Save Current Element In Stash
        temporary = array[current];

        // Swap Elements
        array[current] = array[random];

        // Assign Stash To Random Element
        array[random] = temporary; 

        // Assign The New Order Value To The Blocks
        blocks[array[current]].style.order = current;
        blocks[array[random]].style.order = random;

    }
}

// Function To Store The Player Name And Tries In Local Storage
function storePlayerData(name, tries,playerNum) {

    localStorage.setItem(`playerNameFor${playerNum}`, name);
    localStorage.setItem(`wrongTriesFor${playerNum}`, tries);

}
// Function To Retrieve The Player Data From Local Storage
function retrievePlayerData(playerNum) {

    return {

        name: localStorage.getItem(`playerNameFor${playerNum}`),
        tries: localStorage.getItem(`wrongTriesFor${playerNum}`),

    };

}

// Fetch Data From Json File To Generate The Boxes
fetch("imgData.json")
.then(response => response.json())
.then(boxes => {

    boxes.forEach(box => {

        // Control The Number Of Displayed Blocks By The Variable Count
        if (numberOfBlocks >= count*2) return;

        let gameBlock = document.createElement("div");
        gameBlock.classList.add("game-block");
        gameBlock.setAttribute("data-technology", box["data-technology"]);

        let frontDiv = document.createElement("div");
        frontDiv.classList.add("face", "front");
        gameBlock.appendChild(frontDiv);

        let backDiv = document.createElement("div");
        backDiv.classList.add("face", "back");

        let img = document.createElement("img");
        img.setAttribute("src", box["image"]);
        img.setAttribute("alt", "Not Found");
        
        backDiv.appendChild(img);

        gameBlock.appendChild(backDiv);

        blocksContainer.appendChild(gameBlock);

        numberOfBlocks++;

    });

    // Create Array From Game Blocks
    blocks = Array.from(blocksContainer.children);

    // Create Range Of Keys
    let orderRange = [...Array(blocks.length).keys()];
    shuffle(orderRange);

    // ✅ Add click listeners
    blocks.forEach(block => {

        block.addEventListener("click", () => flipBlock(block));

    });

    // Start button logic
    startButton.addEventListener("click", function () {

        // Prompt To Ask For The Player Name
        let playerName = prompt("Enter Your Name");
        
        //Enter Your Name Or If Not It Fill The Player Name By Unkown
        document.querySelector(".name span").innerHTML = playerName || "Unknown";

        // If Name Is Not Empty Start The Game And Show The Timer And Flip All Blocks for 3 Seconds
        if (document.querySelector(".name span").innerHTML.length > 0) {

            // Increase The Player Number by And Added Into localStorage
            playerNumber++;
            localStorage.setItem("playerCount", playerNumber);

            // Flip All Blocks For 3 second
            blocks.forEach(block => block.classList.add("is-flipped"));

            // After 3 Seconds Remove The is-flipped Class From All Blocks And Start The Timer
            setTimeout(() => {

                // Flip All Blocks Again
                blocks.forEach(block => block.classList.remove("is-flipped"));

                // Timer Start After 1 second 
                timerElement.innerHTML = "00:00";

                // Start The Timer
                timerInterval = setInterval(() => {

                    // Update The Timer Every Second
                    totalSeconds--;

                    // Convert The Total Seconds To Minutes And Seconds
                    let minutes = Math.floor(totalSeconds / 60);

                    // Calculate The Seconds
                    let seconds = totalSeconds % 60;

                    // Format The Minutes And Seconds
                    timerElement.innerHTML = (minutes < 10 ? "0" + minutes : minutes) + ":" +(seconds < 10 ? "0" + seconds : seconds);

                    if (totalSeconds <= 0) {

                        // Stop The Timer
                        clearInterval(timerInterval);

                        // Make The Block Unclickable
                        blocks.forEach(block => block.style.pointerEvents = "none");

                        // Display The Game Over Message
                        gameOverElement.style.display = "block";

                        document.getElementById("fail").play();

                        // Store The Data In LocalStorage
                        storePlayerData(document.querySelector(".name span").innerHTML, wrongTries, playerNumber);

                    }

                }, 1000);

            }, 3000);
        }

        document.querySelector(".start").remove();
    });

    // When Clicking The Remove Local Storage Button
    removeButton.addEventListener("click", () => {

        localStorage.clear();
        window.location.reload();

    });

    // Select The Restart Button And Make It Reload The Page
    let restartButton = gameOverElement.querySelector("button");

    restartButton.addEventListener("click", () => {

        window.location.reload();

    });

});
