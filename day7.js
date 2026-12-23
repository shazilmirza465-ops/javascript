function myfunction() {
    console.log("welcome to apna college!")
    console.log("we are learning js :)");
}
myfunction();

function yourfunction(msg,n) {
    console.log(msg*n)
}
yourfunction("hey their delilah",9)

function sumfunction(a,b) {
    return a+b
}
function mul(a, b) {
  return a * b;
}
const arrowMul = (a,b) => {
    console.log(a*b);
};

let arr = ["shabnam","aloo","piyaz"]
arr.forEach( (val) =>{
    console.log(val.toUpperCase())
})
// let num = [1,2,3,4,5,6,7,8]
// num.forEach( (root) =>{
//     console.log(root**2);
// })
// let calcSquare = (root) =>{
//     console.log(root**2);
// };
// num.forEach(calcSquare);
// let num = [1,2,3,4,5,6,7,8]
// let newArr = num.map( (val) =>{
//     console.log(val);
// });
// let num = [1,2,3,4,5,6,7,8]
// let newArr = num.filter( (val)=>{
//     return val % 2===0;
// })
// console.log(newArr)
// const output = num.reduce((res , curr) => {
//    return res + curr;
// })
// console.log(output)
// const outpot = num.reduce((prev , curr) => {
//    return prev > curr ? prev : curr;
// })
// console.log(outpot)
// let score = [34,67,89,84,91,56,96];
// let highest = score.filter( (scores)=> {
//     return scores > 90;

// })
// console.log(highest)

// let n = prompt("enter a number: ")

// let arra = [];

// for (let i=1;i<=n;i++){
//     arra [i-1] = i;
// }

// console.log(arra)
// let sum = arra.reduce((acc,curr) => {
//     return acc + curr;
// })
// console.log(sum)
// let product = arra.reduce((acc,curr) => {
//     return acc * curr;
// })

// console.log(product)
// // Ex day 7
 function fullname() {
    console.log("Shazil mirza");
 }
 fullname()
 function name(firstName, lastName) {
    return `${firstName} ${lastName}`;
 }
 console.log(name("shazil","mirza"));

 function addNumber(a,b) {
    return a + b;
 }
console.log(addNumber(7,8))

function bmi(weight,height) {
    return weight / (height * height);
}
console.log(bmi(67, 1.68));

function checkSeason(month) {
    if (month == "December" || month == "January" || month == "February") {
        return "Winter";
    } else if (month == "March" || month == "April" || month == "May") {
        return "Spring";
    } else if (month == "June" || month == "July" || month == "August") {
        return "Summer";
    } else if (month == "September" || month == "October" || month == "November") {
        return "Autumn";
    } else {
        return "Invalid month";
    }
}

// Example calls:
console.log(checkSeason("January")); // Output: Winter
console.log(checkSeason("August"));  // Output: Summer

function findMin(arg1,arg2,arg3) {
    let min = arg1
    if (arg2<min) {
        min = arg2
    }
    if (arg3 < min) {
        min = arg3
  }
  return min
}
console.log(findMin(2,4,6))

function countPositive(...args) {
    let count = 0;
    for (let i = 0; i < args.length; i++) {
        if (args[i] > 0) {
            count++;
        }
    }
    return count;
}
console.log(countPositive(3,5,7,4,-5))
 
// function findMax(a1,a2,a3){
//     let max = a1
//     if (a2>max){
//         max = a2
//     }
//     if (a3>max){
//         max = a3
//   }
//   return max;
// }
// console.log(findMax(2,8,1,5,4,9))


function findMax(...args){
    let max = args[0];
    for (let i=1;i<args.length;i++)
    if (args[i]>max){
        max = args[i]
  }
  return max;
}
console.log(findMax(2,8,1,5,4,9))

function printArray(arr) {
    for (const element of arr) {
        console.log(element);
    }
}

function marksArray(marks) {
    let result = [];
    for (let i = 0; i < marks.length; i++) {
        if (marks[i] > 90) {
            result.push(marks[i]);
        }
    }
    return result;
}

console.log(marksArray([3, 91, 42, 92, 83])); // Output: [91, 92]

// let n = prompt("enter a number: ")
// let nArr= [];
// for (let i=1;i<n;i++){
//     nArr[i-1]=i;
//     }
// console.log(nArr)

// let sum = nArr.reduce((res,curr)=>{
//     return res + curr;
// });
// console.log(sum);


// let product = nArr.reduce((res,curr)=>{
//     return res * curr;
// });
// console.log(product);

function reverseArray(...values){
    reversedlist = [];
    for (let i=0;i<values.length;i++){
        reversedlist.unshift(values[i])
    }
   return reversedlist
}
console.log(reverseArray("A","B","C","D"));
console.log(reverseArray(1,8,0,9));

function capitalizeArray(...top){
    capital = []
    for (let i=0;i<top.length;i++){
    capital.push(top[i].toUpperCase())
    }
    return capital
}
console.log(capitalizeArray(" welcome to 30 Days Of JavaScript"))

function Area(l,b){
    let area = l*b;
    return area;
}

console.log(Area(4,8))

function perimeter(l,b){
    let perimeter = 2*(l*b);
    return perimeter;
}

console.log(perimeter(4,8))

function temperature(oC){
    let oF = (oC*9/5)+32
    return `${oF} in farenheit`
}
console.log(temperature(32))

function dum(...num) {
    let total = 0;
    for (let i = 0; i < num.length; i++) {
        total += num[i];
    }
    return total;
}

console.log(dum(2, 4, 1)); // Output: 7


function randomHexaNumberGenerator(){
  hexaChar='0123456789abcdef'
  let randomNumber = ""
  let first = '#'
  for (let i=0;i<6;i++){
    let randomIndex = Math.floor(Math.random() * hexaChar.length)
    let randomChare = hexaChar[randomIndex]
    randomNumber += randomChare
  }
  return first + randomNumber
}
console.log(randomHexaNumberGenerator())


function userIdGenerator(){
    let randomSentence = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let place = ''
    for (let i=0;i<6;i++){
      let randomIndex = Math.floor(Math.random() * randomSentence.length)
      let randomChare = randomSentence[randomIndex]
      place += randomChare;
  }
  return place
    }
console.log(userIdGenerator())


// function userIdGeneratedByUser() {
//     let char = Number(prompt("enter number of characters: "));
//     let ids = Number(prompt("enter number ids: "));
  
//     let randomSentence = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
//     let generatedid = [];

//     for (let j = 0; j < ids; j++) {
//         let place = '';
//         for (let i = 0; i < char; i++) { 
//             const randomIndex = Math.floor(Math.random() * randomSentence.length);
//             const randomChare = randomSentence[randomIndex];
//             place += randomChare;
//         }
//         generatedid.push(place);
//     }

//     return generatedid.join('\n');
// }

// console.log(userIdGeneratedByUser());


// function generateMultiplePasswords() {
//     const pass = Number(prompt("enter password length:"));
//     const word = Number(prompt("how many passwords to generate:"));

//     const passChar = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//     let randompass = [];

//     for (let j = 0; j < word; j++) {
//         let privacy = '';
//         for (let i = 0; i < pass; i++) {
//             const randomIndex = Math.floor(Math.random() * passChar.length); // Fixed: passChar
//             const randomChare = passChar[randomIndex];
//             privacy += randomChare;
//         }
//         randompass.push(privacy);
//     }

//     return randompass.join('\n'); // Fixed: \n instead of /n
// }

// console.log(generateMultiplePasswords());


function isPalindrome(value){
    let emptyArr = []
    for (let i=0;i<value.length;i++){
        emptyArr.unshift(value[i])
        }
       let merge = emptyArr.join('')
        if (merge == value){
            return true
    }
       else{
        return false
}}

console.log(isPalindrome("racecar"))  // true
console.log(isPalindrome("hello"))    // false
console.log(isPalindrome("level"))    // true


function reverseArray(value){
    let reversedList=[];
    for (let i=0;i<value.length;i++){
        reversedList.unshift(value[i])
    }
   return reversedList
}
console.log(reverseArray("aloopiyaztotmatogajermooli"))

function rgbColorGenerator() {
    let rgbValues = [];
    
    for (let i = 0; i < 3; i++) {
        let randomNum = Math.floor(Math.random() * 256); // Generates integer from 0 to 255
        rgbValues.push(randomNum);
    }
    
    return `rgb(${rgbValues.join(',')})`;
}

console.log(rgbColorGenerator()); // Output example: "rgb(240,55,120)"

function shuffleArra(array){
    for(let i=0;i<array.length;i++){
        let j = Math.floor(Math.random() * (i + 1));
        let temp = array[i]
        array[i] = array[j]
        array[j] = temp
        
    }
   return array
}
console.log(shuffleArra(["burger","pizza","iryani","steak","alfredo pasta"]))

function factorial(num){
    let result = 1
    for (i=1;i<=num;i++){
        result*=i
    }
    return result
}
console.log(factorial(5))

function avg(...value) {
    if (value.length === 0) return 0; // Handle empty call guard
    
    let total = 0;
    for (let i = 0; i < value.length; i++) {
        total += value[i];
    }
    
    const average = total / value.length;
    return average;
}

console.log(avg(3, 4, 5, 6, 7, 3, 4)); // Output: 4.571428571428571

function isnumPrime(num){
    let isPrime = true
    for (let i=2;i<num;i++){
        if (num%i==0) {
            isPrime = false
        } 
    }
    return isPrime
}
console.log(isnumPrime(11))
console.log(isnumPrime(17))
console.log(isnumPrime(9))

function isValidVariable(variable) {
    let pool ="abcdefghijklmnopqrstuvwxyz0123456789_-$"
    let valid = true
    for (let i=0;i<variable.length;i++) {
        if (!pool.includes(variable[i])) {
            valid = false
        }
    }
    return valid
}

console.log(isValidVariable('first_name'))  // true
console.log(isValidVariable('first-name'))  // false (hyphen not allowed)
console.log(isValidVariable('first name'))  // false (space not allowed)

function randomArr(){
    let mySet = new Set()
    let min = 0
    let max = 9
    while (mySet.size < 7){
        let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min
        mySet.add(randomNumber);

    }
    return mySet;
}
console.log(randomArr())