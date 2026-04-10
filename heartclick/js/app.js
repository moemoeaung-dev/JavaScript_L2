//UI
const times=document.getElementById('times');
const loveme=document.querySelector('.loveme');

timesclicked=0;

//db click
let clicktimes=0;
loveme.addEventListener('click',(e)=>{
    //console.log('hay');

    if(clicktimes===0){
        clicktimes=new Date().getTime();
        //console.log('click time');
    }else{
        if(new Date().getTime() - clicktimes <800){
            // console.log('i am db click');
            createheart(e);
            clicktimes=0;
        }else{
            clicktimes=new Date() .getTime();
        }
    }
});


const createheart=(e)=>{

    const i=document.createElement('i');
    i.classList.add('fas');
    i.classList.add('fa-heart');
     // console.log(i);

     const cx=e.clientX;
     const cy=e.clientY;

     const offsettop=e.target.offsetTop;
     const offsetleft=e.target.offsetLeft;

     const xinside=cx-offsetleft;
     const yinside=cy-offsettop;

     i.style.top=`${yinside}px`;
     i.style.left=`${xinside}px`;

     loveme.appendChild(i);

    //  timesclicked +=1;
    //  timesclicked++;
    //  times.textContent=timesclicked;
     times.textContent=++timesclicked;
}

