// Select The Start Game Button
document.querySelector(".control-buttons span").onclick = function() {
    
    // Prompt Window To Ask For Name
    let yourName = prompt("What Is Your Name?");
    
    // If Name Is Empty
    if(yourName == null || yourName == "") {

        // Set name to Unknown
        document.querySelector(".name span").innerHTML = "Unknown";

    // Else set name to yourName
    }else{

        document.querySelector(".name span").innerHTML = yourName;

    }

    // Remove Splash Screen
    document.querySelector(".control-buttons").remove();

};

// Set Duration
let duration = 1000;

// Select The Blocks Container
let blocksContainer = document.querySelector(".memory-game-blocks");

// Create Array From Game Blocks
let blocks = Array.from(blocksContainer.children);

// Create Range Of Keys

// Other Way If You Don't Want To Use Spread Operator
//let orderRange = Array.from(Array(blocks.length).keys());

let orderRange = [...Array(blocks.length).keys()]; // We use spread operator to convert the array-like object returned by Array.keys() into a proper array.

// Shuffle The Order Range
shuffle(orderRange);

// Add Order Css Property To Game Blocks
blocks.forEach((block, index) => {

    // Randomize Order Of Blocks Using Shuffle Function
    block.style.order = orderRange[index];

    // Add Click Event
    block.addEventListener("click", function(){

        // Trigger The Flip Block Function
        flipBlock(block);
        
    });

});

// Flip Block Function
function flipBlock(selectedBlock){

    // Add Class is-flipped
    selectedBlock.classList.add("is-flipped");

    // Collect All Flipped Cards
    let allFlippedBlocks = blocks.filter(flippedBlock => flippedBlock.classList.contains("is-flipped"));// return only the blocks that have the class "is-flipped"

    // If Theres Two Selected Blocks
    if(allFlippedBlocks.length === 2){

        // Stop Clicking Function
        stopClicking();
        // Check Matched Blocks Function
        checkMatchedBlocks(allFlippedBlocks[0], allFlippedBlocks[1]);
    }


}

// Stop Clicking Function
function stopClicking(){

    // Add Class No-Clicking On Main Container
    blocksContainer.classList.add("no-clicking");

    // Wait Duration
    setTimeout(() => {

        // Remove Class No-Clicking On Main Container After The Duration
        blocksContainer.classList.remove("no-clicking");

    }, duration);

}
// Check Matched Blocks Function
function checkMatchedBlocks(firstBlock, secondBlock){

    // Select The Tries Element
    let triesElement = document.querySelector(".tries span");

    // If The Two Blocks Matched
    if(firstBlock.dataset.technology === secondBlock.dataset.technology){

        // Remove The is-flipped Class
        firstBlock.classList.remove("is-flipped");
        secondBlock.classList.remove("is-flipped");

        // Add Matched Class
        firstBlock.classList.add("has-match");
        secondBlock.classList.add("has-match");

        // Play Success Sound
        document.getElementById("success").play();

    }else{

        // Increase The Tries Count
        triesElement.innerHTML = parseInt(triesElement.innerHTML) + 1;

        // Remove is-flipped Class After The Duration Without This Delay It Will Flip Immediately When You Click Wrong Blocks
        setTimeout(() => {

            firstBlock.classList.remove("is-flipped");
            secondBlock.classList.remove("is-flipped");

        }, duration);

    }
}

// Shuffle Function

function shuffle(array){

    // Settings Vars
    let current = array.length,
        temp,
        random;
    
    while(current > 0){

        // Get Random Number
        random = Math.floor(Math.random() * current);  
        
        // Decrease Length By One
        current--;

        // [1] Save Current Element In Stash(temp)
        temp = array[current];

        // [2] Current Element = Random Element
        array[current] = array[random];

        // [3] Random Element = Get Element From Stash(temp)
        array[random] = temp;
    }

    return array;
    
}