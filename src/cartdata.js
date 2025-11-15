import {updatecart} from './updatecart';
export const cartdata=()=>{
    let data=localStorage.getItem('cartproduct');
    if(!data){
        return [];
    }
    data=JSON.parse(data);
    updatecart(data);
    return data;

};