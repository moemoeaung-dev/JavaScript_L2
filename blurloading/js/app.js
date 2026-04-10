// UI 
const loadtext=document.querySelector('.loadingtext');
const background=document.querySelector('.bg');

let load=0;

let blurinterval=setInterval(blur,30);

function blur(){
    load++;
    if(load > 99){
        clearInterval(blurinterval);
    }

    loadtext.textContent=`${load}%`;

    loadtext.style.opacity=scale(load,0,100,1,0);
    background.style.filter=`blur(${scale(load,0,100,70,0)}px)`;
}

const scale=(num,inmin,inmax,outmin,outmax)=>{
    return (num-inmin) * (outmax - outmin) / (inmax - inmin) + outmin ;
}

// console.log(scale(1,0,100,1,0));
// console.log(scale(2,0,100,1,0));
// console.log(scale(4,0,100,1,0));
// console.log(scale(7,0,100,1,0));
// console.log(scale(0,0,100,1,0));
// console.log(scale(100,0,100,1,0));