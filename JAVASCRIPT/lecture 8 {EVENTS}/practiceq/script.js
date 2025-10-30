let mode = document.querySelector("#btn");
// btn.onclick= ()=>{
//      console.log("clicked!");
//      document.body.style.backgroundColor="black";
//      btn.style.backgroundColor="white";
//      btn.style.color="black";
// }
// btn.ondblclick= ()=>{
//      console.log("clicked!");
//      document.body.style.backgroundColor="white";
//      btn.style.backgroundColor="white";
//      btn.style.color="black";
// }
let currMode = "light";
let body = document.querySelector("body");
mode.addEventListener("click", () => {
    console.log("u are trying to change the mode");
    if (currMode === "light") {
        currMode = "dark";
        body.classList.remove("light");
        body.classList.add("dark");
        // body.style.backgroundColor = "black";
        // mode.style.backgroundColor = "white";
        // mode.style.color = "black";
    }
    else {
        currMode = "light";
        body.classList.remove("dark");
        body.classList.add("light");
        // body.style.backgroundColor = "white";
        // mode.style.backgroundColor = "black";
        // mode.style.color = "white";
    }
    console.log("current mode", currMode);
});