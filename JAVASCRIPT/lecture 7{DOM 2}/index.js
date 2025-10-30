let dev = document.querySelector("#box");
console.dir(dev);
let id = dev.getAttribute("id");//to get the attribute value
console.log(id);
let para= document.querySelector("p");
para.setAttribute("class","newClass;");//to set the attribute value
console.log(para.getAttribute("class"));

//-----------------------------------------------------------------------------------------------------//
dev.style.backgroundColor="green";
dev.style.fontSize="20px";
dev.style.height="300px";

para.style.backgroundColor="pink";
// dev.style.visibility="hidden";
let newBtn=document.createElement("button");
newBtn.innerText="press me!";
newBtn.style.backgroundColor="blue";
newBtn.style.color="white";
// newBtn.style.border="2px solid black";
para.prepend(newBtn);
para.append(newBtn);
// para.before(newBtn);
// para.after(newBtn);
let newHeading=document.createElement("h1");
newHeading.innerHTML="<i>Let's Learn DOM INSERTION</i>"
newHeading.style.color="purple";
// dev.before(newHeading);
document.querySelector("body").prepend(newHeading);
let list=document.querySelector("ul");
list.remove();