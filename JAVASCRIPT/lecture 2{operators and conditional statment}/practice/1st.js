//---------number is multiple of 5 or not-------
let num=prompt("Enter a number");
if(num%5==0){
    console.log(num,"The number is a multiple of 5");
}
else{
   console.log(num,"The number is not a multiple of 5");
}
//---------number is even or odd---
if(num%2==0){
    console.log(num,"The number is even");
}
else{
    console.log(num,"The number is odd");
}
//---------number is multiple of 5 or not && number is even or odd---
if(num%5==0 && num%2==0){
    console.log(num,"The number is a multiple of 5 and even");
}
else if(num%5==0 && num%2!==0 ){
    console.log(num,"The number is a multiple of 5 but not even");
}
else if(num%5!==0 && num%2==0 ){
    console.log(num,"The number is not a multiple of 5 but even");
}
else{
   console.log(num,"The number is not a multiple of 5 and odd");
}