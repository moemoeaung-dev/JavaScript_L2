// UI
const searchel=document.querySelector(".search"),
        btnel=document.querySelector(".btn"),
        inputel=document.querySelector(".input");


// Event Listener
btnel.addEventListener("click",()=>{
    // console.log("hey");

    searchel.classList.toggle("active");

    // for ready cursor
    inputel.focus();
});