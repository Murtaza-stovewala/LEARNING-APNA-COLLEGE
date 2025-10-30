console.log("hello");
let btn1= document.querySelector("#btn1");
// btn1.onclick= () =>{
//     console.log("clicked!");
//     btn1.disabled = true;
//     btn1.innerText="clicked!";
//     btn1.style.backgroundColor="green";
    
// }

let div=document.querySelector("#div");
div.onmouseover=()=>{
    console.log('mouse is here!')
}
//  event handler
// btn1.onclick= (evt) =>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX);
//     console.log(evt.clientY); 
// }

// event listner      
btn1.addEventListener("click", ()=>{
   console.log("button was clicked-- handler1");
    // btn1.disabled = true;
    // btn1.innerText="clicked!";
    // btn1.style.backgroundColor="green";
});
btn1.addEventListener("click", ()=>{
    console.log("button was clicked-- handler2");
    // console.log(evt2);
    // console.log(evt2.type);
    // console.log(evt2.target);
    // console.log(evt2.clientX);
    // console.log(evt2.clientY); 
});
btn1.addEventListener("click", ()=>{
   console.log("button was clicked-- handler3");
});
btn1.addEventListener("click", ()=>{
   console.log("button was clicked-- handler4");
});
evt5= ()=>{
   console.log("button was clicked-- handler5");
}; 
btn1.addEventListener("click", evt5); 
btn1.removeEventListener("click",evt5);