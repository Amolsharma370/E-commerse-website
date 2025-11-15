import './style.css'
const response = await fetch('/Api/product.json');
const product = await response.json();
import { showproduct } from './card.js';

showproduct(product);
