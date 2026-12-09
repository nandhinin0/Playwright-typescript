const Person=require('./Classess')
let day='tuesday'
console.log(day.length); //6
//substring
let subday=day.slice(2,4)
console.log(subday) //es
//split
let splitday1=day.split("s")
console.log(splitday1[0].length)
console.log(splitday1[1].length)
console.log(splitday1[1].trim().length)

//difference two number in string format
let num1='23'
let num2='34'
let diff=parseInt(num1) - parseInt(num2)
console.log(diff)
// convert string into number toString()
//concatenated
let newquote=day+ " is funday day "
console.log(newquote)
var val=newquote.indexOf("day",5)
console.log(val)
//print how many day occurenes in the string
let count =0
let value=newquote.indexOf("day")
console.log("value:",value)
while(value!==-1)
    {
        count++;
        value=newquote.indexOf("day",value+1)
        //console.log(value)
    }
console.log("count value:",count)
let person = new Person("Christ","Edward")
person.fullname();







