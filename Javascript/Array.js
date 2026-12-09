//var marks=Array(6) // declaration
marks =[34,45,56,22,45,90] //declaration & assigment
//let marks = new Array(34,45,56,22,45,90) //declaration & assigment
marks[3] =90

console.log(marks[3])
console.log(marks)
console.log(marks.length)
marks.push(89) // append last value of array
console.log(marks)
marks.pop() //remove last value of array
console.log(marks)
marks.unshift(78) //enter beginning of the array
console.log(marks)
console.log(marks.indexOf(45)) // return index value
console.log(marks.includes(56)) // checks value present or not
//subarray
subarray=marks.slice(2,6) //subarray
console.log(subarray)
for(let i=0;i<marks.length;i++)
{
    console.log(marks[i])
}
//create a new array and print even number of array the multiple each array value with 4 
 // sum the all value of array
// reduce filter map (iteration and summing the values)
let sum=0;
let sumOfarray=marks.reduce((sum,totalmarks)=>sum+totalmarks,0)
console.log(sumOfarray)
//print even number
var cores=[12,45,23,66,88]
var evenarray=[]
for(let i=0;i<=cores.length;i++)
{
    if(cores[i]%2 == 0)
    {
        evenarray.push(cores[i])
    }
  
}
  console.log(evenarray)

  //another way of operations filter(based on condition)
  let evenarrays=cores.filter(cores=> cores%2==0)
  console.log(evenarrays)
  //map( mapped into new value)
  let mapping_array=evenarrays.map(value=>value*3)
  console.log(mapping_array)
 let newarray= mapping_array.reduce((a,b)=>a+b,0)
 console.log(newarray)//498

 //reduce,filter,maping the array
 //create a new array and print even number of array the multiple each array value with 4 
 // sum the all value of array
 var final=[56,67,78,89,34]
 let array_name= final.filter(val=>val%2 == 0).map(val=>val*4).reduce((sum,value)=>sum+value,0);
console.log(array_name)


