for (let i=1;i<=5;i++){
    console.log(i,i**0,i**1,i**2,i**3)
}
love = 'Love is the best thing in this world. Some found their love and some are still looking for their love.'
console.log(love.length)
console.log(love.match("love"))

const sentence = '%I $am@% a %tea@cher%, &and& I lo%#ve %te@a@ching%;. The@re $is no@th@ing as m&any a&s t&he o@nly t&eac&hing it re&quires m&ore o&f t&eac&hing t&han e&mplo&yment.';

// 1. Clean the string by removing special characters
const cleanedSentence = sentence.replace(/[^a-zA-Z\s]/g, '').toLowerCase();

// 2. Split into individual words
const words = cleanedSentence.split(/\s+/);

// 3. Count the frequency of each word
const wordCounts = {};
words.forEach(word => {
  if (word) {
    wordCounts[word] = (wordCounts[word] || 0) + 1;
  }
});

// 4. Find the most frequent word
let mostFrequentWord = '';
let maxCount = 0;

for (const word in wordCounts) {
  if (wordCounts[word] > maxCount) {
    maxCount = wordCounts[word];
    mostFrequentWord = word;
  }
}

console.log(`Most frequent word: "${mostFrequentWord}" (Count: ${maxCount})`);
// Output: Most frequent word: "teaching" (Count: 3)


const text = 'He earns 5000 euro from salary per month, 10000 euro annual bonus, 15000 euro online courses per month.';

const numbers = text.match(/\d+/g);

number = '10'
console.log(number)


let truthy1 = 4>3;
let truthy2 = 'Hello';
let truthy3 = {name:'shazil',age:17};

let falsy1 = 4<3;
let falsy2 = '';
let falsy3 = 0;

console.log(truthy1,truthy2,truthy3,falsy1,falsy2,falsy3)


let myAge = 250
let yourAge = 25

user = prompt("when you were born: ")
if (user>=18){
  console.log("you are 24 can able to drive");
}  if(user<18){
  console.log("you are 17 not able to drive");
}