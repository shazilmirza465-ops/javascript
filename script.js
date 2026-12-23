let score = 89
let grade;

// Convert the input string to a number
score = Number(score);

if (score >= 90 && score <= 100) {
    grade = 'A';
} else if (score >= 70 && score <= 89) {
    grade = 'B';
} else if (score >= 60 && score <= 69) {
    grade = 'C';
} else if (score >= 50 && score <= 59) {
    grade = 'D';
} else if (score >= 0 && score <= 49) {
    grade = 'F';
} else {
    grade = 'Invalid score';
}

console.log("According to your scores, your grade was:", grade);

for (let i=1;i<=2949;i++){
    console.log("apna college")
}
console.log("loop has ended")

let total = 0
let n =14
for (let i = 1; i<=n; i++) {
    total = total + i
}
console.log("total=",total)
console.log("loop ended")

let i = 1;
while (i<=10){
   console.log("Apna college");
   i++;
}
let j = 1;
do {
    console.log("j=",j)
    j++;
} while (j <=10);

let str='UC BEREKLY'
let size = 0;
for(let i of str){
    console.log('i=',i);
    size++;
}
console.log("string size =",size)

let student = {
    name:"shazil mirza",
    age:20,
    cgpa:7.9,
    isPass:true,
};

for (let key in student) {
    console.log("key=",key,"value=",student[key]);
}


for( let num = 0; num <=100; num++) {
    if (num%2===0){
        console.log("num=",num);
    
    }
}
let gameNum=25;

let userNum = 25
console.log(userNum)
while(userNum != gameNum){
     prompt("You entered wrong number. Guess again : ");

}
console.log("congratulations, you entered the right number");


let obj = {
  item:"pen",
  price: 10, 
};

console.log("the cost of",obj.item," is",obj.price);

let output = `the cost of ${obj.item} is ${obj.price} rupees `;
console.log(output);

let specialstring = `this is a templaye literal ${1+3+6}`;
console.log(specialstring);
let fullName = prompt("please enter your fullname without spaces");
let username = "@" + fullName + fullName.length;
console.log(username);


let base= prompt("enter base: ")
let height= prompt("enter height: ")
console.log("the are of the triangle is",base*height);

let a = prompt("enter side a: ")
let b = prompt("enter side b: ")
let ci = prompt("enter side c: ")
console.log("the perimeter of the triangle is",a+b+c)


let l = prompt("enter length: ")
let w = prompt("enter width: ")
let area = l*w
let perimeter = 2 * area
console.log("the perimeter of rectangle is",perimeter);

let r = prompt("enter radius: ")
let areas = ((22/7) * r**r)
let c = (2* (22/7) *r)
console.log("area=",areas,"circumference=",c);


h = prompt("enter hours: ")
rate = prompt('enter rate per hours: ')
console.log("Your weekly earning is",h*rate)

firstn = prompt("enter your name: ")
lastn = prompt("enter your name: ")
if (firstn.length > lastn.length){
  console.log("your name is long");
} else if (n.length < lastn.length){
  console.log("your name is short");
}

// 1. Get the current year using the Date object
const currentYear = new Date().getFullYear();

// 2. Prompt the user for their birth year and convert it to a number
const birthYear = Number(prompt('Enter birth year:'));

// 3. Calculate age
const age = currentYear - birthYear;

// 4. Check driving eligibility using a conditional statement
if (age >= 18) {
  console.log(`You are ${age}. You are old enough to drive.`);
} else {
  const yearsToWait = 18 - age;
  console.log(`You are ${age}. You will be allowed to drive after ${yearsToWait} years.`);
}


const yourAge = prompt("enter your age: ")
const myAge = 12
const ages = yourAge - myAge
if (yourAge>myAge){
  console.log(`you are ${ages} years older than me`);
}

let a = Number(prompt("Enter a Number"))
let b = Number(prompt("Enter a Number"))
if (a>b){
  console.log(a,'is greater than',b);
} else {
  console.log(a<b);
}

num = Number(prompt("enter a number: "))
if (num%2===0){
  console.log(num," is even number")
} else {
  console.log(num," is odd number")
}