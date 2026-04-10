const quizdatas=[
    {
        question:"What does css stand for ?",
        a:"central style sheet",
        b:"cascading style sheet",
        c:"cascading simple sheet",
        d:"century system software",
        e:"control style sheet",
        correct:"b"
    },
    {
        question:"What does HTML stand for ?",
        a:"Hypertext Markup Language",
        b:"Hypertext Markdown Language",
        c:"Hyperloop Machine Language",
        d:"Hyper Technology Modern Language",
        e:"Higher Market Language",
        correct:"a"
    },
    {
        question:"What year was Javascript Launched ?",
        a:"1996",
        b:"1995",
        c:"1994",
        d:"1991",
        e:"None of the above",
        correct:"b"
    },
    {
        question:"Which language runs in a web browser ?",
        a:"Java",
        b:"C",
        c:"Python",
        d:"JavaScript",
        e:"Php",
        correct:"d"
    }
]
// console.log(quizdatas);

// UI 
const quiz=document.getElementById('quiz');

const questionel=document.getElementById('question');

const answerels=document.querySelectorAll('.answer');

const a_text=document.getElementById('a-text'),
      b_text=document.getElementById('b-text'),
      c_text=document.getElementById('c-text'),
      d_text=document.getElementById('d-text'),
      e_text=document.getElementById('e-text');

const  submitbtn=document.getElementById('submit');

let currentquiz=0;
let score=0;
// console.log(quizdatas[0]);

function loadquiz(){
    const currentquizdata=quizdatas[currentquiz];

    questionel.textContent=currentquizdata.question;
    a_text.textContent=currentquizdata.a;
    b_text.textContent=currentquizdata.b;
    c_text.textContent=currentquizdata.c;
    d_text.textContent=currentquizdata.d;
    e_text.textContent=currentquizdata.e;

    deselectanswer();

}
loadquiz();


function getselected(){
    let answer;

    answerels.forEach(answerel=>{
        if(answerel.checked){
            answer=answerel.id;
        }
    });

    return answer;
}

// for uncheck 
function deselectanswer(){
    answerels.forEach(answerel =>{
        answerel.checked=false;
    });
}


submitbtn.addEventListener('click',()=>{
   const answer=getselected();
//    console.log(answer);

        if(answer){

            if(answer === quizdatas[currentquiz].correct){
                score++;
            }

            currentquiz++;

            if(currentquiz < quizdatas.length){
                loadquiz();
            }else{
                quiz.innerHTML=`
                    <h2>Your answered correctly at ${score}/${quizdatas.length} questions</h2>
                    <button class="btn" onclick="location.reload()">Reload</button>

                `;
            }
        }
});



