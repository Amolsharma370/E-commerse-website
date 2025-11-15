import {cartdata} from './cartdata';
import {updatecart} from './updatecart';
cartdata();
export const add=(event,id,stock)=>{
  const cartlist=cartdata();
  const ca=document.querySelector(`#card${id}`);
  const quantityElement = Number(ca.querySelector(".quantit").innerText);
  let price = Number(ca.querySelector(".dprice").innerText);
  price=price *quantityElement;
  const existingItem = cartlist.find(item => item.id === id);

  if (existingItem) {
   
    existingItem.quantityElement = quantityElement;
    existingItem.price = price;
  } else {
    cartlist.push({id,quantityElement,price});
  }
  
  localStorage.setItem("cartproduct",JSON.stringify(cartlist));
  updatecart(cartlist);

};