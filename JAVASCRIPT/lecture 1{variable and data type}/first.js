console.log("Murtaza welcome you");
console.log("javascript");
fullName = "murtaza stove wala";
age = 19;
console.log(fullName);
console.log(age);
for(i=0;i<3;i++){
    console.log(i);
}
x=null;
console.log(x);
y=undefined;
console.log(y);
isfollow =true;  
console.log(isfollow); 
//----------------------key wor let,const&var-------------------------------------------
let name="Tony";
console.log("Name=",name);
let height=5.5;
height=5.3;
height=6;
console.log("height=",height);
const PI=3.14;
console.log("PI=",PI);
let totalPrice=5500;
console.log("totalPrice=",totalPrice);
//----------------------NON PRIMITIVE DATA TYPE-------------------------------------------
const student ={
    realName : "Murtaza",
    age : 19,
    cgpa : 8.2,
    isPass : true,
};
console.log(student);
console.log("age=" ,student["age"],"realName=",student["realName"],"cgpa=",student["cgpa"],"isPass=",student["isPass"],);
console.log("age=" ,student.age,"realName=",student.realName,"cgpa=",student.cgpa,"isPass=",student.isPass);
student["age"] = student["age"] + 1;
console.log(student.age);
//----------------------addition-------------------------------------------
let c=10;
d=20;
console.log("c=",c,"d=",d,"c+d=",c+d);
let e="abc";
f="def";
g="123";
console.log("e=",e,"f=",f,"e+f=",e+f);
console.log("e+c=",e+c);
console.log("g=",g,"g+c=",g+c);