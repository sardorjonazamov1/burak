// Playground degan sahifadagi ma'lumotlar
// Compiled Languages: Java, GoLang, C, C++, C#, Rust => Compiling & Running

// Interpreted Languages: NodeJS, Python, PHP, Ruby => Running

//Dynamic types => Primitive types, Object types
let box;
box = "MARTIN"
box = 100

// let box1: string = "Hello";
// box1 = 1000

const counter = 100;
// const counter1: number = "hi"
// let stage number | string = "hello"
// stage = 100;

// Objects
let person = {
    name:"Martin",
    age: 100,
    nation: "Australian"
}

// Interface
/* interface Person {
    name: string,
    age: number,
    nation: string
}

const person1: Person = {
    name:"Martin",
    age: 100,
    nation: "Australian"
} */

// Arrays
let skill = ["problem solving", "software designer", "Cyber security", 100]

//  let skill: ( number | string )[];
// skill = ["problem solving", "software designer", "Cyber security", 100];

// Class
class Person {
    age;
    firstName;
    lastName;

    constructor (age, firstName, lastName){
        this.age = age;
        this.firstName = firstName;
        this.lastName =  lastName;
    }
}
/* class Person {
    age: number;
    firstName: string;
    lastName: string;

    constructor (age: number, firstName: string, lastName: string){
        this.age = age;
        this.firstName = firstName;
        this.lastName =  lastName;
    }
}

const person1 = new Person(30, "Martin", "Robertson");
 */