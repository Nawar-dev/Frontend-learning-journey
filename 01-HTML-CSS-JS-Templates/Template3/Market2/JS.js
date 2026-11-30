

document.body.style.cssText=" margin:0px;  background-color: rgb(236, 236, 236);  font-family: Tahoma,Arial; ";


let myHeader = document.createElement("header");

  myHeader.className = "headers";
  myHeader.style.cssText="display: flex;justify-content: space-between;align-items: center;padding: 20px;background-color: white;";
  document.body.appendChild(myHeader);

let mylogo = document.createElement("div");

  mylogo.className = "logo";
  mylogo.textContent = "Elzero";
  mylogo.style.cssText=" color: rgb(35, 169, 110);font-weight: bold;font-size: 26px;";
  myHeader.appendChild(mylogo);

let myUl = document.createElement("ul");
   
   myUl.className = "menu";
   myUl.style.setProperty("display","flex");
   myUl.style.setProperty("list-style","none");
   myUl.style.color = "#777";
   myHeader.appendChild(myUl);

let uli = document.createElement("li");
    uli.style.setProperty("padding-right", "10px");
    uli.textContent ="Home";
    uli.style.setProperty("padding-right", "10px");
    myUl.appendChild(uli);

uli = document.createElement("li");
    uli.style.setProperty("padding-right", "10px");
    uli.textContent = "About";
    uli.style.setProperty("padding-right", "10px");
    myUl.appendChild(uli);
    
uli = document.createElement("li");
    uli.style.setProperty("padding-right", "10px");
    uli.textContent = "Serviecs";
    uli.style.setProperty("padding-right", "10px");
    myUl.appendChild(uli);
 
uli = document.createElement("li");
    uli.style.setProperty("padding-right", "10px");
    uli.textContent = "Content";
    uli.style.setProperty("padding-right", "10px");
    myUl.appendChild(uli);

//  

let myContent = document.createElement("div");
    myContent.className = "content";
    document.body.appendChild(myContent);
    myContent.style.cssText = "display: flex;padding:20px;flex-wrap: wrap;justify-content: center;gap:20px;min-height: calc(100vh - 142px);box-sizing: border-box;";

for(let i=0;i<15;i++){
    let myProduct = document.createElement("div");
    myProduct.className = "product";
    myProduct.style.cssText = "padding:20px;background-color: rgb(255, 255, 255);border:1px solid rgb(221, 221, 221); width:calc((100% - 40px) / 3);box-sizing: border-box;text-align: center; color: rgb(136, 136, 136); border-radius: 6px;-webkit-border-radius: 6px; -moz-border-radius: 6px;-ms-border-radius: 6px;-o-border-radius: 6px;";
    myProduct.textContent = "Product";
    myContent.appendChild(myProduct);
    let mySpan = document.createElement("span");
    mySpan.className = "product";
    mySpan.textContent = `${i}`;
    mySpan.style.cssText = "font-size: 40px;margin-bottom: 10px;margin-top:10px;color:black;font-weight: normal;display: block;";
    myProduct.prepend(mySpan);
}
    
//

let myfooter = document.createElement("footer");

   myfooter.className = "footer";
   myfooter.textContent = "Copyright 2021";
   myfooter.style.cssText = "text-align: center;color: rgb(255, 255, 255);font-size: 26px; padding:20px;background-color: rgb(35, 169, 110);";
  document.body.appendChild(myfooter);
   
    
    
    
    
 



 

 

