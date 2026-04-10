// UI 
const togglebtns=document.querySelectorAll('.faq-toggle');
// console.log(togglebtns); 

togglebtns.forEach(togglebtn =>{
    // console.log(togglebtn);

    togglebtn.addEventListener('click',()=>{
        // M1
        // togglebtn.parentElement.classList.toggle('active');

        // M2 
        togglebtn.parentNode.classList.toggle('active');
    });
});
