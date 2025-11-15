import { cartdata } from './cartdata';
import { updatecart } from './updatecart';
import { pricee } from './price';

export const add = (id, isAdd) => {
  const cartlist = cartdata();
  const ca = document.querySelector(`#item${id}`);

  // Current quantity and total price for this item
  let quantityElement = Number(ca.querySelector(".quantity-value").innerText);
  let totalItemPrice = Number(ca.querySelector(".cart-price").innerText);

  // Calculate per-unit price safely
  const unitPrice = totalItemPrice / quantityElement || 0;

  // Adjust quantity and price
  if (isAdd) {
    quantityElement++;
    totalItemPrice += unitPrice;
  } else if (quantityElement > 1) {
    quantityElement--;
    totalItemPrice -= unitPrice;
  } else {
    
    return;
  }

  // Update item visually
  ca.querySelector(".quantity-value").innerText = quantityElement;
  ca.querySelector(".cart-price").innerText = totalItemPrice.toFixed(2);

  // Update in-memory and localStorage
  const existingItem = cartlist.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantityElement = quantityElement;
    existingItem.price = Number(totalItemPrice.toFixed(2));
  }

  localStorage.setItem("cartproduct", JSON.stringify(cartlist));

  // ✅ Wait for storage update, then recalc total
  setTimeout(() => {
    const total = Number(pricee());
    document.querySelector('#pp').textContent = total.toFixed(2);
    document.querySelector('#fp').textContent = (total + 50).toFixed(2);
  }, 0);

  updatecart(cartlist);
};
