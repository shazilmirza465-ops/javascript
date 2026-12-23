let marks = [93,45,67,43,78,98,76];
let topper = marks.filter((val) => {
  return val > 90;
});
console.log(topper);

let num = [2,3,4,5,6,7,8]
// num.forEach((num)=>{
//    console.log(num*num);
// });

// let calcSquare=  (num)=>{
//    console.log(num*num);
// };
// num.forEach();

const countries = ['Finland', 'Sweden', 'Denmark', 'Norway', 'IceLand']
const names = ['Asabeneh', 'Mathias', 'Elias', 'Brook']
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const products = [
  { product: 'banana', price: 3 },
  { product: 'mango', price: 6 },
  { product: 'potato', price: ' ' },
  { product: 'avocado', price: 8 },
  { product: 'coffee', price: 10 },
  { product: 'tea', price: '' },
]

let newARR=  num.map( (val)=> {
  return val**2;
});
console.log(newARR)

countries.forEach((val)=>{
  console.log(val);
});

let capital = countries.map((val) =>{
  return val.toUpperCase()
})
console.log(capital);

let square = num.map((val)=>{
  return val * val
});
console.log(square)

let productsWithPrices = products.filter((val) => typeof val.price === 'number');

console.log(productsWithPrices);

const sum = num.reduce((res,curr)=>{
  return res + curr;
});
console.log(sum)

const country = ['Estonia', 'Finland', 'Sweden', 'Denmark', 'Norway', 'IceLand'];
const con = country.reduce((acc,curr,index)=>{
  if (index === country.length-1) {
    return `${acc}, and ${curr} are north Europeans countries`;
  }
  return `${acc}, ${curr}`;
});
console.log(con);

let hasLand = countries.every((val) => 
  val.toLowerCase().includes("land")
);

console.log(hasLand); // Output: true

let finf = countries.find((val)=>{
  if (val.length==6){
    return val;
  }
}
)
console.log(finf)



const totalPrice = products
  .filter(item => typeof item.price === 'number' || (typeof item.price === 'string' && item.price.trim() !== ''))
  .map(item => Number(item.price))
  .reduce((acc, price) => acc + price, 0);

console.log(totalPrice); // 27

let categorizeCountries = countries.filter((val)=>{
  if (val.includes("land","ia",'island','stan')){
    return val;
  }
})
console.log(categorizeCountries)
const cont = 
[
{country: 'English',count:91},
{country: 'French',count:45},
{country: 'Arabic',count:25},
{country: 'Spanish',count:24},
{country:'Russian',count:9},
{country:'Portuguese', count:9},
{country:'Dutch',count:8},
{country:'German',count:7},
{country:'Chinese',count:5},
{country:'Swahili',count:4}
]

// Your output should look like this


const mostSpoken = cont.find((val)=> {
  most = cont[0]
  if (val.count > most)
    val = most
  return val;
})
console.log(mostSpoken)

const mostPopulated = [
{country: 'China', population: 1377422166},
{country: 'India', population: 1295210000},
{country: 'United States of America', population: 323947000},
{country: 'Indonesia', population: 258705000},
{country: 'Brazil', population: 206135893},
{country: 'Pakistan', population: 194125062},
{country: 'Nigeria', population: 186988000},
{country: 'Bangladesh', population: 161006790},
{country: 'Russian Federation', population: 146599183},
{country: 'Japan', population: 126960000}
]
const lost = mostPopulated.reduce((massive, val) => {
  return val.population > massive.population ? val : massive;
});

console.log(lost); 
// Outputs: { country: 'China', population: 1377422166 }
const top10 = countries
  // 1. Sort from highest population to lowest
  .sort((a, b) => b.population - a.population)
  // 2. Take only the first 10 items
  .slice(0, 10)
  // 3. Format into the desired output shape
  .map(val => ({
    country: val.name,
    population: val.population
  }));

console.log(top10);

const constants = [2.72, 3.14, 9.81, 37, 100]
const rectangle = {
  width: 20,
  height: 10,
  area: 200,
  perimeter: 60
}
const users = [
{
  name:'Brook',
  scores:75,
  skills:['HTM', 'CSS', 'JS'],
  age:16
},
{
  name:'Alex',
  scores:80,
  skills:['HTM', 'CSS', 'JS'],
  age:18
},
{
  name:'David',
  scores:75,
  skills:['HTM', 'CSS'],
  age:22
},
{
  name:'John',
  scores:85,
  skills:['HTML'],
  age:25
},
{
  name:'Sara',
  scores:95,
  skills:['HTM', 'CSS', 'JS'],
  age: 26
},
{
  name:'Martha',
  scores:80,
  skills:['HTM', 'CSS', 'JS'],
  age:18
},
{
  name:'Thomas',
  scores:90,
  skills:['HTM', 'CSS', 'JS'],
  age:20
}
]
let [pi, gravity, humanBodyTemp, waterBoilingTemp] = constants
console.log(pi, gravity, humanBodyTemp, waterBoilingTemp)
let [fin, est, sw, den, nor] = countries
console.log(fin, est, sw, den, nor)
let [w, h, a, p] = Object.values(rectangle);

console.log(w, h, a, p); // Output: 20 10 200 60

for (const {name, scores, skills, age} of users) {
    console.log(name, scores, skills, age)
}

const student = {
  name: 'David',
  age: 25,
  skills: {
    frontEnd: [
      { skill: 'HTML', level: 10 },
      { skill: 'CSS', level: 8 },
      { skill: 'JS', level: 8 },
      { skill: 'React', level: 9 }
    ],
    backEnd: [
      { skill: 'Node',level: 7 },
      { skill: 'GraphQL', level: 8 },
    ],
    dataBase:[
      { skill: 'MongoDB', level: 7.5 },
    ],
    dataScience:['Python', 'R', 'D3.js']
  }
}
let newStudent = {
  ...student,
  skills: {
    ...student.skills,
    frontEnd: [
      ...student.skills.frontEnd, 
      { skill: 'Bootstrap', level: 8 }
    ]
  }
};

let newStudents = {
  ...student,
  skills: {
    ...student.skills,
    backEnd: [
      ...student.skills.backEnd,
      { skill: 'Express', level: 9 },
      { skill: 'SQL', level: 8 },
      { skill: 'SQL' }
    ]
  }
};
console.log(newStudent)
console.log(newStudents)

const students = ['David', ['HTM', 'CSS', 'JS', 'React'], [98, 85, 90, 95]]
let [Name, skills,[,, jsScore, reactScore]] = students;
console.log(Name, skills, jsScore, reactScore)