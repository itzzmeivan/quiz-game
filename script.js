const questions = [
  {
   question: "1.What does HTML stand for?",
   choices: ["A.Hyper Text Markup Language", "B.Home Tool Markup Language", "C.Hyperlinks and Text Markup Language", "D.None of the above"],
   answer: "A.Hyper Text Markup Language"
 },
 {
   question: "2.Which CSS property controls the text size?",
   choices: ["A.font-style", "B.text-size", "C.font-size", "D.text-font"],
   correctAnswer: 2,
 },
 {
   question: "3.How do you write 'Hello World' in an alert box in JavaScript?",
   choices: ["A.alertBox('Hello World');", "B.alert('Hello World');", "C.msgBox('Hello World');", "D.msg('Hello World');"],
   correctAnswer: 1,
 },
 {
   question: "4.What does the 'id' attribute specify in HTML?",
   choices: ["A.A group of elements", "B.A unique style", "C.A unique element", "D.A class of elements"],
   correctAnswer: 2,
 },
 {
   question: "5.Which CSS property is used to change the text color of an element?",
   choices: ["A.fgcolor", "B.text-color", "C.color", "D.font-color"],
   correctAnswer: 2,
 },
 {
   question: "6.Which JavaScript operator is used to assign a value to a variable?",
   choices: ["A.*", "B.=", "C.+", "D.-"],
   correctAnswer: 1,
 },
 {
   question: "7.In HTML, which tag defines a table row?",
   choices: ["A.<tablerow>", "B.<tr>", "C.<td>", "D.<table>"],
   correctAnswer: 1,
 },
 {
   question: "8.Which CSS property is used to set the background color of an element?",
   choices: ["A.background-color", "B.color", "C.bgcolor", "D.bg-color"],
   correctAnswer: 0,
 },
 {
   question: "9.How do you round the number 7.25, to the nearest integer?",
   choices: ["A.round(7.25)", "B.Math.rnd(7.25)", "C.Math.round(7.25)", "D.rnd(7.25)"],
   correctAnswer: 2,
 },
   {
   question: "10.How do you insert a comment in a JavaScript code?",
   choices: ["A./*This is a comment*/", "B.//This is a comment", "C.#This is a comment", "D.Both /*This is a comment*/ and //This is a comment"],
   correctAnswer: 3,
 },
];

const questionElement = document.getElementById("question");
const choicesElement = document.getElementById("choices");
const nextButton = document.getElementById("next-button");
const resultsElement = document.getElementById("results");
const timerElement = document.createElement("p"); // ⏱ create timer element
timerElement.id = "timer";
timerElement.style.fontWeight = "bold";
timerElement.style.marginTop = "10px";
choicesElement.parentNode.insertBefore(timerElement, choicesElement.nextSibling);

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15; // seconds per question
let timer;

// 🕒 Show question + start timer
function showQuestion() {
 clearInterval(timer); // stop old timer
 timeLeft = 15;
 timerElement.textContent = `⏱ Time left: ${timeLeft}s`;

 const question = questions[currentQuestionIndex];
 questionElement.textContent = question.question;
 choicesElement.innerHTML = "";

 question.choices.forEach((choice, index) => {
   const button = document.createElement("button");
   button.textContent = choice;
   button.addEventListener("click", () => {
     clearInterval(timer); // stop timer when answered
     checkAnswer(index);
   });
   choicesElement.appendChild(button);
 });

 // Start countdown timer
 timer = setInterval(() => {
   timeLeft--;
   timerElement.textContent = `⏱ Time left: ${timeLeft}s`;

   if (timeLeft <= 0) {
     clearInterval(timer);
     // auto move to next question
     currentQuestionIndex++;
     if (currentQuestionIndex < questions.length) {
       showQuestion();
     } else {
       showResults();
     }
   }
 }, 1000);
}

function checkAnswer(selectedIndex) {
 const currentQuestion = questions[currentQuestionIndex];
 if (selectedIndex === currentQuestion.correctAnswer) {
   score++;
 }
 currentQuestionIndex++;
 if (currentQuestionIndex < questions.length) {
   showQuestion();
 } else {
   showResults();
 }
}

function showResults() {
 clearInterval(timer);
 questionElement.style.display = "none";
 choicesElement.style.display = "none";
 nextButton.style.display = "none";
 timerElement.style.display = "none";
 resultsElement.textContent = `🎉 You scored ${score} out of ${questions.length}!`;
}

function defineProperty() {
  var osccred = document.createElement("div");
  osccred.innerHTML =
    "A Project By <a href='11 ICT BANATAO' target=_blank>by 11 ICT BANATAO</a>";
  osccred.style.position = "fixed";
  osccred.style.bottom = "15px";
  osccred.style.right = "15px";
  osccred.style.zIndex = "9999";
  osccred.style.fontSize = "10px";
  osccred.style.color = "#ccc";
  osccred.style.fontFamily = "sans-serif";
  osccred.style.padding = "5px";
  osccred.style.background = "#fff";
  osccred.style.borderTopLeftRadius = "5px";
  osccred.style.borderBottomRightRadius = "5px";
  osccred.style.boxShadow = "0 0 5px #ccc";
  document.body.appendChild(osccred);
}

defineProperty();

nextButton.addEventListener("click", () => {
 if (currentQuestionIndex === 0){
   showQuestion();
 }
});

document.getElementById("exitButton").addEventListener("click", function() {
 window.close();
});

document.getElementById("restartButton").addEventListener("click", function() {
 location.reload();
});

window.onload = function() {
 setTimeout(function() {
   document.getElementById("quizParagraph").style.opacity = "1";
   document.getElementById("quizParagraph").style.transform = "translateY(0)";
 }, 100);
};

document.getElementById("startButton").addEventListener("click", function() {
 document.getElementById("quizParagraph").style.display = "none";
 document.getElementById("questionContainer").style.display = "block";
 document.getElementById("startButton").style.display = "none";
 showQuestion(); // 🟢 Start the quiz & timer
});