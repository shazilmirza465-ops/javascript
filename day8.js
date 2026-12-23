const student = {
    fullName: "shazil mirza",
    marks:84,
    printMarks: function () {
        console.log("marks =", this.marks);
    },
};
student.tostring

const employee = {
    calcTax() {
        console.log("tax rate is 10%");
    },
};

const KaranArjun = {
    salary: 50000,
};
KaranArjun.__proto__ = employee;

class ToyotaCar {
  constructor(brand,mileage) {
    console.log("creating new objects");
    this.brand = brand;
    this.mileage = mileage;
  }
  start() {
    console.log("start");
  }

  stop()  {
    console.log("stop");
  }
  // setBrand(brand){
  //   this.brandName = brand;
  // }
}

let fortuner = new ToyotaCar("Fortuner",10);
console.log(fortuner);
// fortuner.setBrand("fortuner");
let Lexus = new ToyotaCar("Lexus",8);
// Lexus.setBrand("Lexus")
console.log(Lexus);

class Parent{
  hello(){
    console.log("hello");
  }
}
class child extends Parent {

}
let obj = new child();

class Person {
  constructor(name) {
    console.log("enter parent constructor")
    this.species = "homo sapiens";
    this.name = name;
  }
  eat(){
    console.log("eat")
  }
  sleep(){
    console.log("sleep")
  }
}

class Engineer extends Person {
  constructor(name){
    console.log("enter child constructor")
    super(name);
    // this.branch = branch;
  }
  work(){
    super.eat();
    console.log("solve problems, build something")
  }
}
let engObj = new Engineer("shazil");
// Ex
let DATA = "secret information";
class User {
  constructor(name,email){
    this.name = name;
    this.email = email;
  }
  viewData(){
    console.log("data =", DATA)
  }
}

class Admin extends User {
  constructor(name,email) {
    super(name, email);}
    editData() {
      DATA = "some new value";
    }
  }



let student1 = new User("shazil","shazil@gmail.com");
let student2 = new User("aman","amanmathur@gmail.com");

let admin1 = new Admin("admin","admin@gmail.com");

const dog = {
  name:"shazil mirza",
  legs:5,
  color:'brown',
  bark:"woof woof",
  breed:"stary",
  printbark: function() {
    console.log("ch ch",this.bark);
  },
  printgetdoginfo: function() {
    console.log("info dog",this.dog);
  },
  printbreed: function() {
    console.log("info dog",this.breed);
  },
};

const users = {
  Alex: {
    email: 'alex@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript'],
    age: 20,
    isLoggedIn: false,
    points: 30
  },
  Asab: {
    email: 'asab@asab.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Redux', 'MongoDB', 'Express', 'React', 'Node'],
    age: 25,
    isLoggedIn: false,
    points: 50
  },
  Brook: {
    email: 'daniel@daniel.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux'],
    age: 30,
    isLoggedIn: true,
    points: 50
  },
  Daniel: {
    email: 'daniel@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Python'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  John: {
    email: 'john@john.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'Node.js'],
    age: 20,
    isLoggedIn: true,
    points: 50
  },
  Thomas: {
    email: 'thomas@thomas.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  Paul: {
    email: 'paul@paul.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'Express', 'React', 'Node'],
    age: 20,
    isLoggedIn: false,
    points: 40
  }
}

let loggedInCount = 0
let points50Count = 0

for (const user in users) {
  // Count logged in users
  if (users[user].isLoggedIn) {
    loggedInCount++
  }
  
  // Count users with points >= 50
  if (users[user].points >= 50) {
    points50Count++
  }
}

console.log(`Logged in users: ${loggedInCount}`)
console.log(`Users with >= 50 points: ${points50Count}`)

let MernStack = []
let MernSkills = ['MongoDB', 'Express', 'React', 'Node']

for (const mern in users) {
    let hasAllSkills = true
    for (let i = 0; i < MernSkills.length; i++) {
        if (!users[mern].skills.includes(MernSkills[i])) {
            hasAllSkills = false
        }
    }
    if (hasAllSkills) {
        MernStack.push(mern)
    }
}
console.log(MernStack)

const updatedUsers = Object.assign({}, users, {
  shazil: {
    email: 'mirza@shazil.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'python'],
    age: 17,
    isLoggedIn: true,
    points: 50
  }
})

// Fixed: Capital 'O' in Object.keys
const keys = Object.keys(users)
console.log(keys)

// Fixed: Capital 'O' in Object.values
const values = Object.values(users)
console.log(values)

const countries = {
  name: "Uganda",
  capital: "sudani",
  population: "cricket team",
  languages: "africano"
}

let personAccount = {
  firstName: "shazil",
  income: [],
  addIncome: function(amount, description) {
    this.income.push({ amount: amount, description: description })
  }
}

// Example usage:
personAccount.addIncome(5000, "Salary")
personAccount.addIncome(1200, "Freelance")

console.log(personAccount.income)
// Output: [ { amount: 5000, description: 'Salary' }, { amount: 1200, description: 'Freelance' } ]

let marks = [93,45,67,43,78,98,76];
let topper = marks.filter((val) => {
  return val > 90;
});
console.log(marks);
