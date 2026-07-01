const questions = [

{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Transfer Markup Language",
"Hyper Tool Multi Language"
],
answer:0
},

{
question:"Which language is used for styling web pages?",
options:[
"HTML",
"CSS",
"Java",
"Python"
],
answer:1
},

{
question:"Which language is used for web page functionality?",
options:[
"C++",
"Java",
"JavaScript",
"PHP"
],
answer:2
},

{
question:"Which symbol is used for comments in CSS?",
options:[
"//",
"/* */",
"<!-- -->",
"#"
],
answer:1
},

{
question:"Which HTML tag is used to insert an image?",
options:[
"<img>",
"<image>",
"<picture>",
"<src>"
],
answer:0
},

{
question:"Which property changes text color in CSS?",
options:[
"font-color",
"text-color",
"color",
"background"
],
answer:2
},

{
question:"Inside which HTML element do we put JavaScript?",
options:[
"<javascript>",
"<script>",
"<js>",
"<code>"
],
answer:1
},

{
question:"Which company developed JavaScript?",
options:[
"Microsoft",
"Netscape",
"Google",
"Apple"
],
answer:1
},

{
question:"Which CSS property makes corners rounded?",
options:[
"border-style",
"border-radius",
"radius",
"round"
],
answer:1
},

{
question:"Which HTML tag creates a hyperlink?",
options:[
"<a>",
"<link>",
"<href>",
"<url>"
],
answer:0
}

];

const question=document.getElementById("question");
const options=document.querySelectorAll(".option");
const nextBtn=document.getElementById("next-btn");
const result=document.getElementById("result");
const quiz=document.getElementById("quiz");
const score=document.getElementById("score");
const restartBtn=document.getElementById("restart-btn");

let currentQuestion=0;
let totalScore=0;

function loadQuestion(){

let q=questions[currentQuestion];

question.innerText=q.question;

options.forEach((btn,index)=>{

btn.innerText=q.options[index];

btn.disabled=false;

btn.style.background="rgba(255,255,255,.08)";

});

}

options.forEach((button,index)=>{

button.addEventListener("click",()=>{

if(index===questions[currentQuestion].answer){

button.style.background="#16a34a";

totalScore++;

}

else{

button.style.background="#dc2626";

options[questions[currentQuestion].answer].style.background="#16a34a";

}

options.forEach(btn=>btn.disabled=true);

});

});

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion<questions.length){

loadQuestion();

}

else{

quiz.classList.add("hide");

result.classList.remove("hide");

score.innerText=`Your Score : ${totalScore} / ${questions.length}`;

}

});

restartBtn.addEventListener("click",()=>{

currentQuestion=0;

totalScore=0;

result.classList.add("hide");

quiz.classList.remove("hide");

loadQuestion();

});

loadQuestion();