//-------------------------Functions--------------------------------
//Block of code taht pereform a specific task,can be invoked whenever needed
console.log("Function");
//Function defination
// function functionName() {
//     //do do some work
// }
// function functionName(param1,param2,...) {
//     //do do some work
// }
function myFunction() {
    console.log("WELCOME TO MY FUNCTION");
    console.log("We are learning Js");
}
//Function call
// functionName();
myFunction();
myFunction();
//Function with parameters
// fullName=prompt("enter your name");
// YourAge=prompt("enter your age");
// myFunction2(fullName,YourAge);//argumet
function myFunction2(name,age) {
    //parameter--->input
    console.log("Hello "+name);
    console.log("Your age is "+age);
    console.log("You are a good person");
}
myFunction2("Murtaza",19);

//Function---> 2 number sum

function sum(a,b){
    console.log(`sum of ${a} & ${b} = `,a+b)
}
sum(100,200);
//-------------------return Function---> 2 number sub 
function sub(a,b){
    c=a-b;
    return c;
}
let val=sub(50,25);
console.log(val);
//--------------------Arrow function-->
// compact way of writing a function,used for small functions
//const functionName=(param,param...)=>{
//do some work
//} 
// for ex sum function
function add(a,b){
    return a+b;
}
//arrow function
const arrowAdd=(a,b)=>{
    console.log(a+b);
};
function mul(a,b){
    return a*b;
}
//arrow function
const arrowMul=(a,b)=>{
    return a*b;
}
const printHello=()=>{
    console.log("hello");
}
printHello();
//-----------------------forEach Loop in Arrays
//forEach loop is used to iterate over an array
//arr.forEach(callBackFunction)
//CallbackFunction:Here,it is a function to execyte for each element in array
// *A callback is a function passed as an argument to another function.
//arr.forEach((val)=>{
// console.log(val);
//});
let arr=[1,2,3,4,5];
arr.forEach(function printVal(value){//each val at each index
    console.log(value);
});
//using arrow function
let arr1=["pune","mumbai","dune","kolkata"]
arr1.forEach((val,idx,arr1)=>{
    console.log(val.toUpperCase(),idx,arr1);
})
// or it can use for example calculating saure
let num=[32,46,59];
let calcSquare=(n)=>{
    console.log(n*n);
}
num.forEach(calcSquare);
//--->MAP METHOD
//map method is used to create a new array from an existing array
//arr.map(callBackFunction)
num.map((val)=>{
    return val;
})
//---> filter method
//filter method is used to filter the array
//arr.filter(callBackFunction)
let num1=[1,2,3,4,5,6,7,8]
let evenNum=num1.filter((val)=>{
    return val%2==0;
});
