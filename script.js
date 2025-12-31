const minusbtn = document.querySelector(".minus-btn");
const plusbtn = document.querySelector(".plus-btn");
const count = document.querySelector(".count");
const changeBy = document.querySelector(".changeBy");
const reset = document.querySelector(".reset");

plusbtn.addEventListener("click",()=>{

    const value = parseInt(count.innerText);
    const incrvalue = value+parseInt(changeBy.value);
    count.innerText= incrvalue;
});

minusbtn.addEventListener("click",()=>{

    const value = parseInt(count.innerText);
    const decrvalue = value-parseInt(changeBy.value);
    count.innerText= decrvalue;
})

reset.addEventListener("click",()=>{

    count.innerText=0;
    changeBy.value=1;
})