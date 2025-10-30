//1st Question
function countVowel(str){
    let nt=0;
    for(const char of str){
        console.log(char);
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
            nt++;
        }
        
    }
    console.log(nt);
}
countVowel("qeiouaeiouaeiouaeiou");
//2nd Question
const arrowVowel=(str)=>{
    let nt=0;
    console.log(str);
    
    for(const char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
            nt++;
        }
    }
    console.log(nt);
}
arrowVowel("Murtaza")
//3rd question
let arr=[1,2,3,4,5,6,7,8,9];
console.log(arr);
arr.forEach((val,idx,arr)=>{
    let square=val*val;
    console.log(`Square of value${val} at index ${idx} is =`,square);
})
//4th question;
let marks=[85,60,75,90,95,99,98,96,99]
let scored=marks.filter((val)=>{
    return val>90;
})
console.log(scored);
