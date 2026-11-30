/* Start CountDown */

//The End Of THe Year Date To Countdown To

let CountDownDate = new Date("Dec 31, 2025 23:59:59").getTime();

let counter = setInterval(()=> {
    //Get Date Now
    let dateNow = new Date().getTime();

    //Find The Different Between Now And Countdown Date
    let dateDiff = CountDownDate - dateNow;

    //Get Time Units
    let days =Math.floor( dateDiff / (1000 * 60 * 60 * 24));

    let hours = Math.floor((dateDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    let minutes = Math.floor((dateDiff % (1000 * 60 * 60)) / (1000 * 60));

    let seconds =  Math.floor((dateDiff % (1000 * 60)) / 1000);

    document.querySelector(".days").innerHTML = days  < 10 ? `0${days}`:days;
    document.querySelector(".hours").innerHTML = hours  < 10 ? `0${hours}`:hours;
    document.querySelector(".minutes").innerHTML = minutes < 10 ? `0${minutes}`:minutes;
    document.querySelector(".seconds").innerHTML = seconds  < 10 ? `0${seconds}`:seconds;
    
    if(dateDiff < 0){

      clearInterval();
    }
  
},1000);


/* CountDown */

// Start Scroll Action 

let skillsSection = document.querySelector(".our-skills");

let spans = document.querySelectorAll(".our-skills .skill .the-progress span");

let spanTitle = document.querySelectorAll(".our-skills .skill h3 span");

window.addEventListener("scroll",()=>{
       if(window.scrollY >= skillsSection.offsetTop){
        console.log("Reached Section Skills");
        spans.forEach((span)=>{
            span.style.width = span.dataset.width;
        });
        spanTitle.forEach((span)=>{
            span.innerHTML = span.dataset.value;
        });
    }
});



// End Scroll Action 



//Start Inreasing Numer

let nums = document.querySelectorAll(".stats .box .number");
let stateSection = document.querySelector(".stats");
let started = false; // Function Started No



window.addEventListener("scroll",()=>{
  if(window.scrollY >= stateSection.offsetTop){
   if(!started){
        nums.forEach((num)=> startCount(num));
       }
       started = true;
    }
});



function startCount(el){
    let goal = el.dataset.goal;
    let count = setInterval(()=>{
      el.textContent++;
      if(el.textContent ==goal){
        clearInterval(count);
      }
    },2000 / goal);// To divide the time of increasing on all elements
}




//End Increasing Number







