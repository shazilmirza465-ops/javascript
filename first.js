const profile= 
{
    name:'shradha khapra',
    followers:'222k',
    following:200,
    post: 189,
    isFollow:true,
    isMessage:true,
    bio:'Entrepreneur',
}
console.log(profile);


const challenge = "30 days of javascript"
console.log(challenge);
console.log(challenge.length);
console.log(challenge.toUpperCase());
console.log(challenge.toLowerCase());
console.log(challenge.substring(0,1))
console.log(challenge.substr(0,))
console.log(challenge.includes('script'))
console.log(challenge.split(' '))

let four = 'Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon' 
console.log(four.split(' '))

console.log(challenge.replace("30 days of javascript","30 days of python"))
console.log(challenge.charAt(15))
console.log(challenge.charCodeAt(15))
console.log(challenge.indexOf('a'))
console.log(challenge.lastIndexOf('a'))

let sentence = 'You cannot end a sentence with because because because is a conjunction'
console.log(sentence.indexOf('because'))
console.log(sentence.lastIndexOf('because'))
console.log(sentence.search('because'))

console.log(challenge.trim())
console.log(challenge.startsWith())
console.log(challenge.endsWith())
console.log(challenge.startsWith())
console.log(challenge.match('a'))

let merge = "30 days of" 
console.log(merge.concat("javascript"))

console.log(challenge.repeat(2))

let quote= 'There is no exercise better for the heart than reaching down and lifting people up.' 
console.log(quote)
let the ="Love is not patronizing and charity isn't about pity, it is about love. Charity and love are the same -- with charity you give love, so don't just give money but reach out your hand instead."
console.log(the)

let ten = '10'
let nine = "9.8"

console.log(ten)
console.log(typeof nine == 10)

let py = "python"
let ja = "jargon"
console.log(py.includes('on'))
console.log(ja.includes('on'))

let course = 'I hope this course is not full of jargon.'
console.log(course.includes('jargon'))


let randomNumber = Math.floor(Math.random() * 101);
console.log(randomNumber);

let min = 50;
let max = 100;
let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(randomNum);


let string='Javascript'
// Generate a random valid index (0 to string.length - 1)
let randomIndex = Math.floor(Math.random() * string.length);

// Access the character at the random index
let randomChare = string[randomIndex]; // or string.charAt(randomIndex)

console.log(`Index: ${randomIndex}, Character: ${randomChare}`);

let munth = prompt("enter a month")
if (munth ==="january"){
    console.log("january has 31 days")
}

