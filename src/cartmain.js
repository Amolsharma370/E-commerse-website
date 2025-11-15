import {cartdata} from './cartdata';
import {item} from './itemval';
import {add}  from './addincarrt';
import './style.css';
import {updatecart} from './updatecart';
import{pricee} from './price';
const response = await fetch('/Api/product.json');
const product = await response.json();
const box=document.querySelector("#cart-container");
const card=document.querySelector("#cart-item-template")
let cartitem=cartdata();
let cartarry=product.filter((curpro)=>{
    return cartitem.some((curelem)=>curpro.id===curelem.id);
})
const updateTotal = () => {
  let p=pricee();
          p=Number(p);
          document.querySelector('#pp').textContent=p;
          p+=50;
          document.querySelector('#fp').textContent=p;
};
cartarry.forEach((pro)=>{
    const {brand,category,description,image,name,stock,oprice}=pro;
    const clone=document.importNode(card.content,true);
    let total=item(pro);
    const {id,quantityElement,price}=total;
       

        clone.querySelector(".cart-category").textContent=category;
        clone.querySelector(".cart-title").textContent=name;
        clone.querySelector(".cart-image").src=image;
        clone.querySelector(".quantity-value").textContent=quantityElement;
        clone.querySelector(".cart-price").textContent = price.toFixed(2);
        
        
        clone.querySelector("#ci").setAttribute("id",`item${id}`);
        clone.querySelector("#plus").addEventListener("click",(event)=>{
          add(id,1);
          updateTotal();
          
         


    
          
         });
         clone.querySelector("#minus").addEventListener("click",(event)=>{
          add(id,0);
          updateTotal();

    
          
         });
         clone.querySelector(".remove-btn").addEventListener("click", (event) => {

         cartitem = cartitem.filter(citem => citem.id !== id);

 
         localStorage.setItem("cartproduct", JSON.stringify(cartitem));

  
         const itemEl = document.querySelector(`#item${id}`);
         if (itemEl) itemEl.remove();
         updatecart(cartitem);
         updateTotal();
        });
        
    
         
        
    
        box.append(clone);

});
updateTotal();
