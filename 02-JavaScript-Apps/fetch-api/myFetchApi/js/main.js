


let boxContainer = document.querySelector('.product .container .content');
let loadButton = document.querySelector('.product .container .load');

function getApi(){

    fetch("https://dummyjson.com/products")

    .then((res) =>{

          return res.json();

    })

    .then((data) => {
    
    for(let i=0;i<20;i++){

        let card = document.createElement('card');
        card.className = 'card';

        let image = document.createElement('img');

        image.setAttribute('src',`${data.products[i].thumbnail}`);
        image.setAttribute('alt',"Image Not Found");
        card.appendChild(image);

        let cardDiv = document.createElement('div');
        cardDiv.className = 'info';

        let cardTitle = document.createElement('h4');
        let titleText = document.createTextNode(data.products[i].brand);
        cardTitle.appendChild(titleText);

        let cardText = document.createElement('p');
        let paragraphText = document.createTextNode(data.products[i].title);
        cardText.appendChild(paragraphText);

        cardDiv.appendChild(cardTitle);
        cardDiv.appendChild(cardText);
        
        card.append(cardDiv);

        boxContainer.appendChild(card);

    }
    
      
    });
};

window.onload = function(){
    getApi();
}