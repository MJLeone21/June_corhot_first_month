// Encapsulation
// let age = 50;
// let isMale = true;
// let name = "Mwesigwa";

let person = {
    age: 50,
    isMale: true,
    name: "Mwesigwa",
    greet: function () {
        console.log(`Hello my name is ${this.name}`);
    }
}

person.greet();

function Person(name, age, isMale) {
    this.name = name;
    this.age = age;
    this.isMale = isMale;
    this.greet = function () {
        console.log(`Hello my name is ${this.name}`);
    }
}
let joseph = new Person("Mwesigwa", 50, true);
let carol = new Person("Nampijja", 26, false);
let okello = new Person("Emma", 39, true);

joseph.greet();
carol.greet();





class Person2 {
    constructor(name, age, isMale) {
        this.name = name;
        this.age = age;
        this.isMale = isMale;
    }
    greet = function () {
        console.log(`Hello my name is ${this.name}`);
    }
}
let joshua = new Person2("Mwesigwa", 50, true);
let harriet = new Person2("Nampijja", 26, false);
let omara = new Person2("Emma", 39, true);

joshua.greet();

class Customer {
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    greet = function () {
        console.log(`Hello my name is ${this.name} `);
    }
}