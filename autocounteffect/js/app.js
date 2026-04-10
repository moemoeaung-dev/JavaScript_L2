// UI
const counters=document.querySelectorAll('.counter');
// console.log(counters);

counters.forEach((counter)=>{
    // console.log(counter);

    counter.textContent="0";
    // console.log(counter.getAttribute('data-target'));

    const updatecounter = ()=>{
        // const target=counter.getAttribute('data-target');
        // console.log(typeof target);
        
        const target=+counter.getAttribute('data-target');
        // console.log(typeof target);

        const ctr=Number(counter.textContent);
        // console.log( typeof ctr);

        const increment=target/100;
        // console.log(increment);

        if(ctr < target){
            counter.textContent=`${Math.ceil(ctr + increment)}`;
            setTimeout(updatecounter,50);
        }
    }

    updatecounter();
})