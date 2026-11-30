// Select Elements
let countSpan = document.querySelector(".quiz-info .count span");
let bullets = document.querySelector(".bullets");
let bulletSpanContainer = document.querySelector(".bullets .spans");
let quizArea = document.querySelector(".quiz-area");
let answersArea = document.querySelector(".answers-area");
let submitButton = document.querySelector(".submit-button");
let theResultsContainer = document.querySelector(".results");
let countDownElement = document.querySelector(".countdown");

// Set Options
let currentIndex = 0;
let rightAnswers = 0;
let countDownInterval;

// Function To Get Questions From Json Object
function getQuestions(){

    // Variable To Store Object (Request)
    let myRequest = new XMLHttpRequest();

    // Check On The Request Ready State
    myRequest.onreadystatechange = function (){

        // readyState Is The State Of Request
        if(this.readyState === 4 && this.status === 200){

            // Convert Json Object To JS Object
            let questionsObject = JSON.parse(this.responseText);
            // Get The Count Of Questions
            let qCount = questionsObject.length;

            // Create Bullets And Set Questions Count
            createBullets(qCount);

            // Add Question Data
            addQuestionData(questionsObject[currentIndex],qCount);

            // Start CountDown For The First Question
            countDownTimer(200,qCount);

            // Click On Submit
            submitButton.onclick = () => {

                // Get Right Answer
                let theRightAnswer = questionsObject[currentIndex].right_answer;
                
                // Increase Index
                currentIndex++;

                // Check The Answer
                checkAnswer(theRightAnswer);

                // Remove Previous Question
                quizArea.innerHTML = "";
                answersArea.innerHTML = "";

                // Move To The Next Question
                addQuestionData(questionsObject[currentIndex],qCount);

                // Handle Bullets Class
                handleBullets();

                // Start CountDown 
                clearInterval(countDownInterval);
                countDownTimer(3,qCount);

                // Show Results
                showResults(qCount);
            }
            
        }
    }

    // Open Json File And Get Information From It
    myRequest.open("GET","html_questions.json",true);
    // Send The Request
    myRequest.send();
}

getQuestions(); 

function createBullets(num){

    countSpan.innerHTML = num;

    // Create Spans
    for(let i = 0; i < num; i++){

        // Create Bullet
        let theBullet = document.createElement("span");

        // Check If The First Span
        if(i === 0){

            theBullet.className = "on";

        }
        // Append Bullets To Main Bullet Container
        bulletSpanContainer.appendChild(theBullet);
    }
}

function addQuestionData(obj, count){
    if(currentIndex < count){
        // Create H2 Question Title
        let questionTitle = document.createElement("h2");

        // Create Question Text
        let questionText = document.createTextNode(obj.title);// obj['title']

        // Append Text To H2
        questionTitle.appendChild(questionText);

        // Append The H2 To The Quiz Area
        quizArea.appendChild(questionTitle);

        // Create The Answers
        for(let i = 1; i <= 4; i++){ // Number 4 Is The Number Of The Answers In The Json Object

            // Create Main Answer Div
            let mainDiv = document.createElement("div");

            // Add Class To Main Div
            mainDiv.className = "answer";

            // Create Radio Input
            let radioInput = document.createElement("input");

            //  Add Type + Name + Id + Data-Attribute
            radioInput.name = "question";
            radioInput.type = "radio";
            radioInput.id  = `answer_${i}`;
            radioInput.dataset.answer = obj[`answer_${i}`];

            // Make First Option Selected
            if(i == 1){
                radioInput.checked = true;
            }

            // Create Label
            let theLabel = document.createElement("label");

            // Add For Attribute
            theLabel.htmlFor = `answer_${i}`;

            // Create Label Text
            let theLabelText = document.createTextNode(obj[`answer_${i}`]);

            // Add The Text To The Label
            theLabel.appendChild(theLabelText);

            // Add Input + Label To Main Div
            mainDiv.appendChild(radioInput);
            mainDiv.appendChild(theLabel);

            // Append All Divs In Answer Area
            answersArea.appendChild(mainDiv);

        }
    }


}

function checkAnswer(rAnswer){
    
    // Select All Radio Answers
    let answers = document.getElementsByName("question");
    let theChoosenAnswer;

    for(let i = 0; i < answers.length; i++){

        if(answers[i].checked){

            theChoosenAnswer = answers[i].dataset.answer;

        }

    }
    if(rAnswer === theChoosenAnswer){

        rightAnswers++;
        console.log("Good Answer");

    }
}

function handleBullets(){

    // Get All Spans
    let bulletsSpans = document.querySelectorAll(".bullets .spans span");
    let arrayOfSpan = Array.from(bulletsSpans);
    arrayOfSpan.forEach((span, index) => {

        if(currentIndex == index){
            span.className = "on";
        }
    });
}
function showResults(count){
    let theResults;
    if(currentIndex === count){
        // Remove Element From The Dom
        quizArea.remove();
        answersArea.remove();
        submitButton.remove();
        bullets.remove();

        if(rightAnswers > (count / 2) && rightAnswers < count){
            theResults = `<span class="good">Good</span>, ${rightAnswers} From ${Count}`;
        } else if(rightAnswers === count){
            theResults = `<span class="perfect">Perfect</span>, All Answers IS Good`;
        }else{
            theResults = `<span class="bad">Bad</span>, ${rightAnswers} From ${count}`;
        }

        theResultsContainer.innerHTML = theResults;
        theResultsContainer.style.padding = '10px';
        theResultsContainer.style.backgroundColor = 'white';
        theResultsContainer.style.marginTop = '10px';

    }

}
function countDownTimer(duration, count){
    if(currentIndex < count){
        let minutes, seconds;
        countDownInterval  = setInterval(function (){
            minutes = parseInt(duration / 60); // 2.5 => 2 : Get The Integer Part Of Number : Remind 0.5 => 30s To Get Then We Use The % In The Next Line
            seconds = parseInt(duration % 60); // To Get The Second

            minutes = minutes < 10 ? `0${minutes}` : minutes;
            seconds = seconds < 10 ? `0${seconds}` : seconds;
            countDownElement.innerHTML = `${minutes}:${seconds}`;

            if(--duration < 0){
                clearInterval(countDownInterval); // Stop The Counter
                submitButton.click();// Trigger Click
            }

        }, 1000);
    }
}