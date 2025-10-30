let btn = document.createElement("button");
btn.innerText="click me!";
btn.style.backgroundColor="red";
btn.style.color="white";
body=document.querySelector("body")
body.prepend(btn);
//Q.2
let parah=document.querySelector("p");
parah.classList.add("newClass");