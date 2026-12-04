// Object Oriented Programming in JavaScript
// OOPS is a programming paradigm that uses objects and classes to structure code. 
// It allows for better organization, reusability, and maintainability of code.
// In JavaScript, we can create objects using object literals, constructor functions, or ES6 classes.

// Inefficient way to create multiple objects with similar properties and methods
/*
const student1 = {
    name: 'John',
    age: 20,
    marks: 85,
    getMarks() : function() {
        return this.marks;
    }
};

const student2 = {
    name: 'Jane',
    age: 22,
    marks: 90,
    getMarks() : function() {
        return this.marks;
    }
};

const student3 = {
    name: 'Mike',
    age: 21,
    marks: 78,
    getMarks() : function() {
        return this.marks;
    }
};
*/

// Efficient way of creating multiple objects with similar properties and methods using constructor functions

// 1. Object Prototype
// Prototypes are the mechanism by which JavaScript objects inherit features from one another.
// It is like a single template object that other objects can inherit properties and methods from.

// Constructor function to create Student objects
function Student(name, age, marks) {
    this.name = name;
    this.age = age;
    this.marks = marks;
}

// Adding a method to the Student prototype to get marks
Student.prototype.getMarks = function() {
    return this.marks;
};

const student1 = new Student('John', 20, 85);
const student2 = new Student('Jane', 22, 90);
const student3 = new Student('Mike', 21, 78);
console.log(student1);
console.log(student2);
console.log(student3);

// 2. Factory Functions
// Factory functions are regular functions that return objects.
// They provide a way to create objects with similar properties and methods without using the 'new' keyword.

// Factory function to create Employee objects
function createEmployee(name, department, salary) {
    return {
        name: name,
        department: department,
        salary: salary,
        getDetails: function() {
            return `${this.name} works in ${this.department} and earns ${this.salary}`;
        }
    };
}

const employee1 = createEmployee('Sarah', 'Engineering', 75000);
console.log(employee1, employee1.getDetails());

const employee2 = createEmployee('Tom', 'Marketing', 68000);
console.log(employee2, employee2.getDetails());

// Factory Function has disadvantages:
// Duplicate copy for each object, which can lead to increased memory usage and potential performance issues.
console.log(employee1.getDetails() == employee2.getDetails()); // false, each object has its own copy of the getDetails method

// 3. New Operator
// The 'new' operator is used to create an instance of a user-defined object type or of one of the built-in object types that has a constructor function.

// Constructor function to create Car objects (conventionally named with a capital letter)
function Car(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
}
Car.prototype.horsePower = function() {
    return `${this.make} ${this.model} has a horsepower of 150`;
}

let car1 = new Car('Mahindra', 'Thar', 2020);
let car2 = new Car('Mahindra', 'ScopioN', 2022);
console.log(car1);
console.log(car2);
console.log(car1.horsePower() == car2.horsePower()); // true, both have the same horsepower method from prototype not individual copies

// 4. Classes
// Classes are template for creating objects.
// The constructor method is a special method for creating and initializing an object instance of that class.

class Animal {
    constructor(name, type, age) {
        this.name = name;
        this.type = type;
        this.age = age;
    }

    getDetails() {
        return `${this.name} is a ${this.age}-year-old ${this.type}`;
    }

    makeSound() {
        return `${this.name} makes a sound`;
    }
}
// Using this method no need to write prototype for each method, it is automatically added to the prototype of the class.
const animal1 = new Animal('Leo', 'Lion', 5);
const animal2 = new Animal('Mia', 'Cat', 3);
console.log(animal1.getDetails());
console.log(animal2.makeSound());

// 5. Inheritance
// Inheritance is a mechanism where one class can inherit properties and methods from another class.
// This allows for code reusability and the creation of hierarchical relationships between classes.

class Mammal {
    constructor(name) {
        this.name = name;
        this.type = "warm-blooded";
    }

    eat() {
        console.log("Mammal is eating");
    }
}

class Dog extends Mammal {
    constructor(name) {
        super(name); // Call the parent class constructor
    }

    bark() {
        console.log(`Woof!! ${this.name} is barking`);
    }
}

class Cat extends Mammal {
    constructor(name) {
        super(name); // Call the parent class constructor
    }

    meow() {
        console.log(`Meow!! ${this.name} is meowing`);
    }
}

const dog = new Dog('Buddy');
const cat = new Cat('Whiskers');
dog.eat();
dog.bark();
cat.eat();
cat.meow();