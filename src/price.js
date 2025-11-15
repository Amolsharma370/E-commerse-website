import {cartdata} from './cartdata';
export const pricee=()=>{
let cartitem=cartdata();
let fp=0;
cartitem.forEach((it)=>{
    let price=it.price;
    fp+=price;

});
fp=fp.toFixed(2);
return fp;
}