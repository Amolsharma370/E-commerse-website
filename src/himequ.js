export const quantityy=(event,id,stock)=>{
    const ca=document.querySelector(`#card${id}`);
     const quantityElement = ca.querySelector(".quantit");

 
    let no = parseInt(quantityElement.innerText);
    if(event.target.id==="addb"){
        if(no<stock){
            no++;
        }
        else{
            no=stock;
        }
    }
    else if(event.target.id==="subb"){
        if(no==0){
            no=0;
        }
        else{
            no--;
        }

    }
    ca.querySelector(".quantit").innerText=no;
    return no;


};