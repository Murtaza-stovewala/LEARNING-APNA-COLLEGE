 console.log("operator and conditional statement");
//--------------arithmatic opertator--------------------
let a=10;
let b=30;
console.log("a=",a,"b=",b);
let c=b-a;
console.log("arithmatic operator");
console.log("a+b=",a+b);
console.log("b-a=",c);
console.log("a*b=",a*b);
console.log("b/a =",b/a);
console.log("modulus %");
console.log("a%b =",a%b);
console.log("exponentiation **");
console.log("a**3 =",a**3);
//--------------unary opertator--------------------
console.log("unary operator");
a++;
console.log("increment a==",a);
console.log("a++ =",a++);
console.log("a=",a);
console.log("++a =",++a);
a--;
console.log("decrement a==",a);
console.log("a-- =",a--);
console.log("a=",a);
console.log("--a =",--a);
//--------------asignment operator --------------------
console.log("asignment operator");
a+=5;//a=a+b
console.log("a+=5 =",a);
a-=1;//a=a-1
console.log("a-=1 =",a);
a*=2;//a=a*2
console.log("a*=2 =",a);
a/=2;//a=a/2
console.log("a/=2 =",a);
a -=4;
console.log("a -=4 =",a);
a **=3;
console.log("a **=3 =",a);
a=10
//--------------comparison operator --------------------
console.log("comparison operator");
console.log("a==b =",a==b);//true
console.log("a!=b =",a!=b);//false
g="10";
console.log("g=",g);
console.log("a==g =",a==g);//true
console.log("a===g =",a===g);//false
console.log("a==g =",a!==g);//true
//--------------logical operator --------------------
console.log("logical operator");
let cond1= a<b;
let cond2 = a!=b;
let cond3= a==b;
console.log("cond1 && cond2 =",cond1 && cond2);//true
console.log("a<b && a==b =",a<b && a==b);//true
console.log("cond1 && cond3 =",cond1 || cond3);//true
console.log("a<b && a==b =",a<b || a==b);//true
console.log("!a<b", !cond1);
console.log("!a==b =", !cond3);
//--------------ternary operator --------------------
//--------------conditional statement --------------------
console.log("conditional statement");
let age=16;
if (age>=18){
    console.log("you are adult");
}
if(age<18){
    console.log("you are not adult");
}

let n=10;
if(n%2===0){
    console.log("no. is even");
}
else{
    console.log("no. is odd");
}

let mode="gold";
let color;
if(mode==="dark"){
    color="black";
}
else if(mode==="light"){
    color="white";
}
else{
    color="red";
}
console.log(color);
//--------------ternary operator --------------------
console.log("ternary operator");
let age1=25;
let status= age1>=18?"adult":"not adult";
console.log(status);