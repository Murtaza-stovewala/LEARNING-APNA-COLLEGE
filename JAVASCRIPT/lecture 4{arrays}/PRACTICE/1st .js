//-------------------------1st question---------------------------------
marks=[85,97,44,37,76,60];
let sum=0;
for(let val of marks){
    console.log(val)
    sum +=val;
}
console.log(sum);
let sum1=sum;
sum /=marks.length;
console.log(sum);
average= sum1/marks.length;
console.log(`average marks of class = ${average}`);
//-----------------------2nd quexzstion-------------------------------
let price=[250,645,300,900,50];
console.log(`value of item after adding offer `,price);
let idx=0;
// for (let valv of price){
//    console.log(`value at index ${idx} before adding offer = ${valv}`);
//    offer=valv*0.1;
//    valv=valv-offer;
//    console.log(`value at index ${idx} after adding offer = ${valv}`);
//    price[idx]=valv;
//    idx++;
// }
// using for loop
for(let i=0;i<price.length;i++){
    let offer=price[i]*0.1;
    price[i]-=offer;
}
console.log(`value of item before adding offer`,price);
//-----------------------3rd quexzstion-------------------------------
companies=["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"]
console.log("Original Array:",companies);
console.log(companies.shift());
console.log("After Removing First Company:",companies);
companies.splice(1,1,"Ola");
console.log("After Removing Uber and adding Ola:",companies);
companies.push("Amazon");
console.log("After Adding Amazon at end:",companies);
