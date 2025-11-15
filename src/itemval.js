import {cartdata} from './cartdata';
export const item=(pro)=>{
  let cartitem=cartdata();
  const it=cartitem.find(p=>p.id===pro.id);
  return it;
};