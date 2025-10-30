 //----------------------------loops------------------------------------
console.log("loops and string");
//for loops
console.log("for loops");
for(let i=0;i<5;i++){
    console.log("my");
};
//while loops
console.log("while loops");
let j=0;
while(j<5){
    console.log("j",j);
    j++;
};
//do-while loops
console.log("do while loops");
let k=0;
do{
    console.log("k=",k);
k++
}while(k<=5);
//for of loops
console.log("for of loops");
let name = "murtaza";
let size=0;
for(let i of name){
    console.log("i=",i); 
    size++;
}
console.log("size of str =", size);
//for in loops
console.log("for in loops");
const student={
    name : "murtaza",
    roll : 36,
    age : 20
}
for(let key in student){
    console.log("key =", key,"value =",student[key]);
}
//-------------------------------string---------------------------------------
console.log("string");
let str = "Murtaza";
let str2='murtaza2';
console.log(str.length);
console.log(str2.length);
console.log("character at position 5 in str=",str[5]);//character at position 5 is z
console.log("character at position 5 in str2=",str2[5]);//character at 5
console.log("string is equal to string2=",str==str2);
//--Template literals
console.log("template literals");
let specialString =`This is Template literals`;//special type of String
console.log(specialString);
//  //parctical example of Template literals
//  let cost={
//     item:"pen",
//     price:10,
//  }
// let output = `the cost of ${cost.itme} is ${cost.price} rupees`;
// console.log(output);//by tempalte literals
// console.log("the cost of ",cost.item,"is",cost.price,"rupees");
//--Escape character
console.log("Escape character");
console.log("escape\ncharacter");//to change the line
console.log("escape\tcharacter");//to tap space
let lt="escape\tcharacter";
console.log("lentgh of escape character=",lt.length);//lentgh of escape character is count as 1
//---String Methods
console.log("string methods");
//upper case
let old="murtaza";
let changeOld = old.toUpperCase();
console.log(changeOld);
//lower case
let old2="MURTAZA";
let changeOld2 = old2.toLowerCase();
console.log(changeOld2);
//str.trim
let old3="   murtaza stove      wala  ";
let changeOld3 = old3.trim();
console.log(changeOld3 );
//str.slice--> return part of string
let old4="murtaza stove wala";
let changeOld4 = old4.slice(0,10);//optional
console.log(changeOld4 );
//str1.concat(str2)-->jion str2 wit str1
let old5="murtaza";
let old6="stove wala";
let changeOld5 = old5.concat(old6);
console.log(changeOld5 );
//str.replace
let old7="murtaza stove wala";
let changeOld7 = old7.replace("stove wala","the GOAT");
console.log(changeOld7 );
let changeOld9 = old7.replaceAll("ove","the");
//str.charAT
let old8="murtaza";
let changeOld8 = old8.charAt(0);