const box=document.querySelector("#temitem");
const card=document.querySelector(".mainitem")
import {quantityy}  from './himequ.js';
import{add}from './add.js'
export const showproduct=(product)=>{
  if(!product){
    return false;
  }
  product.forEach((curprod) => {
    const {brand,category,description,id,image,name,price,stock,oprice}=curprod;
    const clone=document.importNode(card.content,true);
    clone.querySelector(".naam").textContent=category;
    clone.querySelector(".thead").textContent=name;
    clone.querySelector(".itemimg").src=image;
    clone.querySelector(".discription").textContent=description;
    clone.querySelector(".dprice").textContent+=price;
    clone.querySelector(".aprice").textContent+=oprice;
    clone.querySelector(".stock").textContent+=stock;
    clone.querySelector("#id").setAttribute("id",`card${id}`);
    clone.querySelector(".quitem").addEventListener("click",(event)=>{
      event.stopPropagation();

      quantityy(event,id,stock);
    });
    clone.querySelector(".addcart").addEventListener("click",(event)=>{
      event.stopPropagation();

      add(event,id,stock);
    });

     
    

    box.append(clone)
  });
};