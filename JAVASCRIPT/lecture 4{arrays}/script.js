//-------------------------Arrays-------------------------
// Arrays are used to store multiple values in a single variable.
let array=[1,2,3,4,5]
console.log(array);
console.log("length od an array is ",array.length);
let hero=["ironman","spiderman","thor","deadpool","hulk"];

console.log(hero[0]) // Output: 1
console.log(hero[1]) // Output: 2
console.log(hero[2]) // Output: 3
console.log(hero[3]) // Output: 4
console.log(hero[4]) // Output: 5
// Arrays can be of any data type, including strings, numbers, booleans, objects, and
// for(let i=0;i<5;i++){
//     console.log("value of student "+i+" is="+ar[i]);
    
// }
//---------------------------------------->looping over array
// print all element
for (let i = 0; i < array.length; i++) {
    console.log(array[i]);
};
// print all element using for of loop
cities=["mumbai","delhi","pune","chennai","benagal"];
for (let city of cities) {
    console.log(city.toUpperCase());
};
//-------------------------Arrays method-------------------------
// Arrays have several methods that can be used to perform various operations.
// 1. push() method: This method is used to add one or more elements to the
// end of an array.
let foodItems = ["potato", "apple","lichi","banana"];
console.log("original ",foodItems);
foodItems.push("mango","guvava","grapes");
console.log("after push ",foodItems);
// 2. pop() method: This method is used to remove the last element from an array
// and return it.
let deletedItem=foodItems.pop();
console.log("after pop ",foodItems);
console.log("deleted Item from an array is ",deletedItem);
// 3. toString() method: This method is used to converts an array to string.
// It returns a string representation of the array.
console.log("string representation of the array ",foodItems.toString());
// 4. concat() method: This method is used to merge two or more arrays into a single array.
let array1=[1,2,3,4,5];
let array2=[6,7,8,9,10];
console.log("original array1 ",array1);
console.log("original array2 ",array2);
let mergedArray=array1.concat(array2);
console.log("merged array ",mergedArray);
// 5. unShift() method: This method is used to add one or more elements to the beginning of an array.
let array3=[1,2,3,4,5];
console.log("original array3 ",array3);
array3.unshift(0);
console.log("after unshift ",array3);
// 6. shift() method: This method is used to remove the first element from an array
// and return it.
let shiftVal=array3.shift();
console.log("after shift ",array3);
// 7. slice() method: This method is used to extract a section of an array and
// return it as a new array.
let marvel=["thor","ironman","hulk","spiderman","wand"];
console.log("original marvel ",marvel);
console.log("after slice between 1 & 4",marvel.slice(1,4));
 
// 8. splice() method: This method is used to add or remove elements from an orignal array
// and return the removed elements.
let array5=[1,2,3,4,5,6,7];
console.log("original array5 ",array5);
array5.splice(2,2,101,102);
console.log("after splice ",array5);
let array6=[1,2,3,4,5,6,7];
console.log("original array6 ",array6);
array6.splice(2,0,101)
console.log("after splice adding new element at index 2",array6);
let array7  =[1,2,3,4,5,6,7];
console.log("original array7 ",array7);
array7.splice(3,1);
console.log("after splice removing element at index 3",array7);
let array8  =[1,2,3,4,5,6,7];
console.log("original array8 ",array8);
array8.splice(3,1,104);
console.log("after splice replacing element at index 3",array8);