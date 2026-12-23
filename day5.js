

// // day 5
// for (i=1;i<=10;i++){
//     console.log("i=",i);
// }

// let l = 1;

// while (l <= 10) {
//   console.log("l =", l);
//   l++; // Increment l to avoid an infinite loop
// }

// do {
//   console.log("l =", l);
//   l++;
// } while(i<=10);

// for (i = 1;i<=7;i++){
//     console.log("#".repeat(i));
// }
// for (i = 0;i<=10;i++){
//     console.log(`${i} * ${i} = ${i * i}`);
// }

// for (i = 0;i<=10;i++){
//     console.log(`${i} ${i * i} ${i*i*i}`);
// }
// for (let n = 2; n <= 100; n++) {
//     let isPrime = true          // assume n IS prime, until proven otherwise

//     for (let d = 2; d < n; d++) {
//         if (n % d == 0) {
//             isPrime = false     // found a divisor — n is NOT prime
//             break                // no need to keep checking, we already know
//         }
//     }

//     if (isPrime) {
//         console.log(n)
//     }
// }
// sum=0
// for (let i=1;i<=100;i++){
//     sum = sum + i
//     console.log("sum=",sum)
// }
// even = 0
// odd = 0
// for (let i=1;i<=100;i++){
//     if (i%2==0){
//         even = even + i
//     } else {
//         odd = odd + i
// }
// console.log("even value is",even);
// console.log("odd value is",odd);
// }
// let heroes = ["homelander","Billy butcher","Maeve","starlight","MM","Frenchie"]
// for ( idx =0; idx < heroes.length; idx++) {
//     console.log(heroes[idx]);
// }
// let cities = ["karachi","islamabad","skard","murree","kamra","quetta"]

// for (hero of cities){
//     console.log(hero);
// }
// sum = 0
// let marks = [84,97,38,66,58]
// for (let i=0;i<marks.length;i++)
//     sum = sum + marks[i]
//     avg = sum / marks.length
// console.log("avg=",avg);
// let items = [250,645,300,900,50];

// // let i = 0;
// // for (let val of items){
// //    console.log(`value at index ${i} = ${val}`);
// //    let offer = val / 10;
// //    items[i] = items[i] - offer;
// //    console.log(`val after offer = ${items[i]}`);
// //    i++;
// // }

// for (let i = 0;i<items.length;i++){
//     let offer = items[i] / 10;
//     items[i] -= offer;
// }

// console.log(items);

// console.log("deleted", deleteditems)
// console.log(food_items)
// let deleteditems = food_items.pop()
// let food_items = ["potato","apple","lychee","tomato"];
// console.log(food_items.toString())

// let marks = [89,30,39,87,76];

// let boys = ["homelander","Billy","MM","dr. strange","nazi"]
// let girls = ["maeve","starlight"]
// let heroes = boys.concat(girls)
// console.log(heroes)
// let boysHeroes = boys.shift();
// let boyHeroes = boys.unshift("john");
// console.log(boys.slice(1,5))

// let arr = [1,2,3,4,5,6,7]
// //replace element
// // arr.splice(2,2,101,102);
// //add element
// //arr.splice(2,0,67);
// arr.splice(3,1);

// let companies = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"]
// //companies.splice(0,1);
// companies.shift();
// companies.splice(2,1,"ola");
// com= companies.push("Amazon")
// console.log(com)

let numbers = []
let mini = 0
let maxi = 255
for (let i=1;i<=5;i++){
let randomNumber= Math.floor(Math.random() * (maxi - mini + 1)) + mini
numbers.push(randomNumber)
console.log(numbers);
}

let mySet =new Set()
let min = 0
let max = 255
while (mySet.size < 5) {
let randomNumbers = Math.floor(Math.random() * (max - min + 1)) + min
mySet.add(randomNumbers);
console.log("mySet =",mySet);
}

let Char=""
let string = '0123456789abcdefghijklmnopqrstuvwxyz'
for (let i =1;i<=6;i++){
    let randomIndex = Math.floor(Math.random() * string.length)
    let randomChare = string[randomIndex]
    Char += randomChare
}
console.log(Char)

const countries = [
  'Albania',
  'Bolivia',
  'Canada',
 'Denmark',
  'Ethiopia',
  'Finland',
  'Germany',
  'Hungary',
  'Ireland',
  'Japan',
  'Kenya'
]

const webTechs = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Redux',
  'Node',
  'MongoDB'
]

const mernStack = ['MongoDB', 'Express', 'React', 'Node']

const upperCountries= []
for (let i=1;i<countries.length;i++){
  upperCountries.push(countries[i].toUpperCase())
}
console.log(upperCountries)

const countrieslength= []
for (let i=1;i<countries.length;i++){
  countrieslength.push(countries[i].length)
}
console.log(countrieslength)


const countriesArr = []

for (let i = 0; i < countries.length; i++) {
  const country = countries[i]
  countriesArr.push([
    country,
    country.slice(0, 3).toUpperCase(),
    country.length
  ])
}

console.log(countriesArr)

let la = []
for (let i=1;i<countries.length;i++){
  if (countries[i].includes('land')) {
   la.push(countries[i])
  }
}
console.log(la)

let IA = []
for (let i=1;i<countries.length;i++){
  if (countries[i].includes("ia")) {
    IA.push(countries[i])
  }
}
console.log(IA)

let biggest = countries[0]

for (let i = 1; i < countries.length; i++) {
  if (countries[i].length > biggest.length) {
    biggest = countries[i]
  }
}

console.log(biggest)

let char = []

for (let i = 1; i < countries.length; i++) {
  if (countries[i].length == 5) {
    char.push(countries[i])
  }
}

console.log(char)

let longest = countries[0]

for (let i = 1; i < webTechs.length; i++) {
  if (webTechs[i].length > longest.length) {
    longest = webTechs[i]
  }
}
console.log(longest)

const Arrwebtech = []

for (let i = 0; i < webTechs.length; i++) {
  Arrwebtech.push([
    webTechs[i],
    webTechs[i].length
  ])
}

console.log(Arrwebtech)

const arrMern = []
for (let i=0;i<mernStack.length;i++) {
  mernStack[i].slice(0,1)
  arrMern.push(mernStack[i])
}
console.log(arrMern)

const webDev = ["HTML", "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"]

for (const item of webDev) {
  console.log(item.toUpperCase())
}


const fruits = ['banana', 'orange', 'mango', 'lemon']
const reversedFruits = []

for (let i = 0; i < fruits.length; i++) {
  reversedFruits.unshift(fruits[i])
}

console.log(reversedFruits)
let nums = [30, 10, 50, 20]
nums.sort()
console.log(nums)

