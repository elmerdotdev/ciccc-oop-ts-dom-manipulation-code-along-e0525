class Person {
  constructor(fname, lname) {
    this.fname = fname
    this.lname = lname
  }

  greeting(message) {
    return `${message} My name is ${this.fname} ${this.lname}.`
  }
}

class Student extends Person {
  constructor(fname, lname, education) {
    super(fname, lname)
    this.education = education
  }

  greeting(message) {
    return `${super.greeting(message)} I am in ${this.education}.`
  }
}

const person1 = new Person("John", "Smith")
const person2 = new Person("Jane", "Doe")
console.log(person1.greeting("Hello!"))
console.log(person2.greeting("Buenos dias!"))
const student1 = new Student("Charlie", "Brown", "high school")
console.log(student1.greeting("Hola!"))