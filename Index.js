let countDisplay = document.querySelector("#count");
let count = document.querySelector(".count");
let inCount = document.querySelector("#inCount");
let deCount = document.querySelector("#deCount");
let inBtn = document.querySelector("#inBtn");
let deBtn = document.querySelector("#deBtn");
let resetBtn = document.querySelector("#resetBtn");

let counter = 0;
let inClicks = 0;
let deClicks = 0;

inBtn.addEventListener("click", ()=>{
    counter++;
    inClicks++;
    funChange();
});

deBtn.addEventListener("click", ()=>{
    counter--;
    deClicks--;
    funChange();
});

resetBtn.addEventListener("click", ()=>{
    counter = 0;
    inClicks = 0;
    deClicks = 0;
    funChange();
})

let funChange = () => {
    countDisplay.textContent = counter;
    inCount.textContent = inClicks;
    deCount.textContent = deClicks;
}