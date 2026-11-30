// Set Variables
let category = document.querySelector(".quiz-app .info .category span");
let questionCount = document.querySelector(".quiz-app .info .count span");
let questionArea = document.querySelector(".quiz-app .question-area");
let answerArea = document.querySelector(".quiz-app .answer-area");
let submitButton = document.querySelector(".quiz-app .submit");
let resultArea = document.querySelector(".quiz-app .result-area");
let timerArea = document.querySelector(".quiz-app .timer");

// Set Other Variables

let questionIndex = 0;
let qCount = 0;
let rightAnswers = 1;
let timer;
let counter = 0;

// Function To Get Questions From JSON File
function getQuestion() {
  // Create Request
  let myRequest = new XMLHttpRequest();

  // Check On The Request Ready State
  myRequest.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      // Convert JSON To JS Object
      let questionsObject = JSON.parse(this.responseText);
        // Shuffle Questions Array
        questionsObject = shuffleArray(questionsObject);
      // Get Question Count
      qCount = questionsObject.length;

      // Put The Count Of Questions In QuestionCount Span
      questionCount.innerHTML = qCount;

      // Put The Category In Category Span
      category.innerHTML = questionsObject[questionIndex].category;
      // Create Question
      createQuestion(questionsObject[questionIndex]);

      // Create Bullets
      createBullets(qCount);

      // Start Timer
      startTimer(60, qCount);

      // Click On Submit Button
      submitButton.onclick = () => {
        let rightAnswer = questionsObject[questionIndex].right_answer;

        if (questionIndex < qCount - 1) {
          checkAnswer(rightAnswer);
        }

        // Clear Previous Question And Answers
        questionArea.innerHTML = "";
        answerArea.innerHTML = "";

        // Display The Next Question
        questionIndex++;
        createQuestion(questionsObject[questionIndex]);

        // Handle Bullets Class
        handleBullets();

        // Show Results
        showResult();

        // Start Timer
        clearInterval(timer);
        startTimer(60, qCount);
      };
    }
  };

  // Open Json File And Get Information From It
  myRequest.open("GET", "html_questions.json", true);
  // Send The Request
  myRequest.send();
}

getQuestion();

// Function to Create Question
function createQuestion(obj) {
  if (questionIndex < qCount) {
    console.log(obj.right_answer);
    let questionTitle = document.createTextNode(obj.title);

    questionArea.append(questionTitle);

    for (let i = 1; i <= 4; i++) {
      let mainDiv = document.createElement("div");
      mainDiv.className = "answer";

      let radioInput = document.createElement("input");
      radioInput.type = "radio";
      radioInput.name = "question";
      radioInput.id = `answer_${i}`;
      radioInput.dataset.answer = obj[`answer_${i}`];

      mainDiv.appendChild(radioInput);

      // Make First Option Selected
      if (i == 1) {
        radioInput.checked = true;
      }

      let label = document.createElement("label");
      let answerText = document.createTextNode(obj[`answer_${i}`]);
      label.appendChild(answerText);
      label.htmlFor = `answer_${i}`;

      mainDiv.appendChild(label);

      answerArea.appendChild(mainDiv);
    }
  }
}

// Function To Check The Right Answer
function checkAnswer(correctAnswer) {
  // Select All Radio Answers
  let answers = document.getElementsByName("question");
  let theChoosenAnswer;

  for (let i = 0; i < answers.length; i++) {
    if (answers[i].checked) {
      theChoosenAnswer = answers[i].dataset.answer;
    }
  }

  if (correctAnswer === theChoosenAnswer) {
    rightAnswers++;
  }
}

// Function To Create Bullets
function createBullets(qCount) {
  let bulletsSpanContainer = document.querySelector(".quiz-app .bullets");

  for (let i = 0; i < qCount; i++) {
    let bulletSpan = document.createElement("span");

    if (i === 0) {
      bulletSpan.className = "on";
    }

    bulletsSpanContainer.appendChild(bulletSpan);
  }
}

// Function To Handle Bullets
function handleBullets() {
  let bullets = document.querySelectorAll(".quiz-app .bullets span");

  let bulletsArray = Array.from(bullets);

  bulletsArray.forEach((span, index) => {
    if (questionIndex === index) {
      span.className = "on";
    }
  });
}

// Function To Show Results
function showResult() {
  if (questionIndex === qCount) {
    resultArea.style.display = "block";
    questionArea.remove();
    answerArea.remove();
    submitButton.remove();

    let resultText;

    if (rightAnswers > qCount / 2 && rightAnswers < qCount) {
      resultText = document.createTextNode(
        `Good Job ${rightAnswers} / ${qCount}`
      );
    } else if (rightAnswers === qCount) {
      resultText = document.createTextNode(
        `Perfect! ${rightAnswers} / ${qCount}`
      );
    } else {
      resultText = document.createTextNode(
        `You Can Do Better ${rightAnswers} / ${qCount}`
      );
    }

    timer.innerHTML = `00 : 00`;

    resultArea.appendChild(resultText);

    timerArea.remove();
  }
}

// Function Timer
function startTimer(duration, count) {
  if (questionIndex < count) {
    let minutes, seconds;

    timer = setInterval(function () {
      minutes = parseInt(duration / 60);
      seconds = parseInt(duration % 60);

      minutes = minutes < 10 ? `0${minutes}` : minutes;
      seconds = seconds < 10 ? `0${seconds}` : seconds;

      document.querySelector(
        ".quiz-app .timer"
      ).innerHTML = `${minutes} : ${seconds}`;

      if (--duration < 0) {
        clearInterval(timer);
        submitButton.click();
      }
    }, 1000);
  }
}

// Function Shuffle Questions Array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}