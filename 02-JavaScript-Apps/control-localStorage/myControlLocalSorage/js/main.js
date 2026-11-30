
let container = document.querySelector('.container .input');
let theInput = document.querySelector('.container .input input');
let menu = document.getElementById('option');
let option =document.querySelectorAll('.container .input select option');
let doneButton = document.querySelector('.container .done');
let result = document.querySelector('.container .result');
let refButton = document.querySelector('.container .refresh');
let deleteAllButton = document.querySelector('.container .buttons .delete-all');
let showAllButton = document.querySelector('.container .buttons .show-all');
let isAdding = false;
menu.value = '';

doneButton.addEventListener('click', () => {

    if(menu.value === ''){

      Swal.fire('Warning',`Please Enter An Operation`);
      return;

    }
    if (theInput.value === '') {

        Swal.fire('Warning',`The Input Field Can't Be Empty`);
        return;
    }

    switch (menu.value) {

        case 'check':

            Check(theInput.value);
            theInput.value = '';
            break;

        case 'add':
           
            if (!isAdding) {
                valueInput = document.createElement('input');
                valueInput.className = 'input-value';
                valueInput.setAttribute('placeholder', "Local Storage Value");
                valueInput.setAttribute('type', 'text');
                container.appendChild(valueInput);
                isAdding = true;
                return;
            }

            Add(theInput.value, valueInput.value);
            valueInput.remove();
            valueInput = null;
            theInput.value = '';
            isAdding = false;

            break;

        case 'delete':

            Delete(theInput.value);
            theInput.value = '';
            break;

        case 'show':

            Show(theInput.value);
            theInput.value = '';
            break;
    }

    setTimeout(()=>{

        result.innerHTML = `Result Here`;
        menu.value = null;
        
    },5000);
    
});


deleteAllButton.addEventListener('click',()=>{
    localStorage.clear();
});

showAllButton.addEventListener('click',()=>{

    result.innerHTML = '';

    for (let i = 0; i < localStorage.length; i++) {

        let key = localStorage.key(i);
         
        result.innerHTML += `<span style="display:block;">${key} : ${localStorage.getItem(key)}</span>`;

    }
    

});

function Check(key){

    if(localStorage.getItem(key)){

        result.innerHTML = `The Item With Key <span style="color:#0ee40e;  font-size:20px; font-weight:bold">${key}</span> Is Exist`;

    }
    else{
        
        result.innerHTML = `There Is No Key Called <span style="color:red; font-size:20px; font-weight:bold">${key}</span>`;

    }
}

function Add(key,value){

    localStorage.setItem(key,value);
    result.innerHTML = `The Item Is Added Successfully`;

}

function Delete(key){

    if(localStorage.getItem(key)){

        localStorage.removeItem(key);

        result.innerHTML = `The Item With Key <span style="color:blue;  font-size:20px; font-weight:bold">${key}</span> Is Deleted Successfully`;

    }else{

        result.innerHTML = `The Item With Key <span style="color:red;  font-size:20px; font-weight:bold">${key}</span> Is Not Exist`;

    }
}

function Show(key){

    if(localStorage.getItem(key)){

        result.innerHTML = ` ${key} : ${localStorage.getItem(key)}`;

    }else{

        result.innerHTML = `The Item With Key <span style="color:red;  font-size:20px; font-weight:bold">${key}</span> Is Not Exist`;

    }

}

