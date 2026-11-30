let slider = document.getElementById('slider');

let sliderImages = Array.from(document.querySelectorAll('.slider img'));

let slidesCount = sliderImages.length;

let currentSlide = 1;

let slidesNumber = document.getElementById('slidesNumber');

let nextButton = document.getElementById('next');

let prevButton = document.getElementById('prev');

let bullets = document.getElementById('bullets');

let bulletsUl = document.createElement('ul');
bulletsUl.classList.add('box');
bulletsUl.setAttribute('id','box');

for(let i = 1; i <= slidesCount; i++){
    
    let bulletsLi = document.createElement('li');
    bulletsUl.appendChild(bulletsLi);
}

bullets.appendChild(bulletsUl);

let box = document.getElementById('box');

let boxLi  = Array.from(document.querySelectorAll('.bullets .box li'));

theChecker();

nextButton.onclick = nextSlide;

prevButton.onclick = prevSlide;

function theChecker(){

    slidesNumber.textContent = `Slide #${currentSlide} Of ${slidesCount}`;

    removeActive();

    sliderImages[currentSlide - 1].classList.add('active');

    box.children[currentSlide - 1].classList.add('active');
    
}

function removeActive(){

    sliderImages.forEach((img)=>{

        img.classList.remove('active');

    });

    boxLi.forEach((li)=>{

        li.classList.remove('active');

    });

}

function nextSlide(){

    currentSlide++;
    if(currentSlide > slidesCount){
        
        currentSlide = 1;

    }
    theChecker();

}

function prevSlide(){

    currentSlide--;
    if(currentSlide < 1){
        
        currentSlide = slidesCount;

    }
    theChecker();

}