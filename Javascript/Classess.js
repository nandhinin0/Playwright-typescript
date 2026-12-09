// how to create a class
module.exports =class Person

{
    age =23
    //location ="canada"
    get location() // multiple line property use get property
    {
        return "canada"
    }
// consutructor is a method is executed by defualt when you create object for class
constructor (Firstname,lastname)
{
    this.FirstName = Firstname
    this.lastName= lastname
}
//methods
fullname()
{
    console.log(this.FirstName+this.lastName)
}
 addingnumber()
 {
    let a=89;
    let b=45;
    console.log(a+b)
 }
}
/*
// access the class porperty
// create a object for class
let person = new Person("Tim","Joe")
// create n of object to class
let peron1= new Person("Nandhu","kavin")
console.log(person.location)
person.fullname();
peron1.fullname();
*/
