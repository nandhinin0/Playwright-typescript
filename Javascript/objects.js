//object collection of properties
let person ={
    firstname : 'Nandhini',
    lastname  : 'Manickam',
    age : 23,
    fullname : function()
    {
        return `{this.firstname +this.lastname}`
    }

}
// how to call objects
console.log(person.fullname())
console.log(person.lastname)
console.log(person['lastname'])
// update or add the key value pair
person.firstname ='Kavin nandhu'
console.log(person.firstname)
console.log(person)
person.gender ="Female"
console.log(person)
//delete operation 

console.log(delete person.gender)
console.log(person)
// key value pair exits or not
console.log('firstname' in person)
//iterate the value
for(let key in person)
{
    console.log(person[key])
}



