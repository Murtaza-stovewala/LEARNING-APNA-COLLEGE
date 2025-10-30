let heading = document.querySelector("H2");
console.dir(heading.innerText);
heading.innerText = heading.innerText +"from Apna College students" ;
let divs = document.querySelectorAll(".box");
console.dir(divs);
console.log(divs);
// divs[0].innerText = "unique text 1";
let idx=1;
// for(div of divs){
//     div.innerText = `New uniue Text ${idx}`;
//     idx++;
// }
console.log("before change");
for(let i=0;i<divs.length;i++){
    console.dir(divs[i].innerText);
    divs[i].innerText =`New uniue Text ${idx}`;
    idx++;
}
console.log("after  change");
for( hi of divs){
    console.dir(hi.innerText);
}