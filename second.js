console.log("Welcome to Apna college");
let a = 5
console.log(a);

const student = {
    fullName:"shazilmirza",
    age: 17,
    cgpa:2.2,
    isPass: true,
};

student["age"] = student['age'] - 3;

console.log(student["age"]);

// consitional statements
let age = 17
let mode = 'dark'
let color;
if (mode === "dark"){
     color = 'black';
}
if (mode ==='light'){
   color = 'white';
}
console.log(color)
if (age >=18){
   console.log("you can vote")
}
if(age<18){
   console.log("you cannot vote")
}