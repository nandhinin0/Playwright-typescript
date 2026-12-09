//sorted for string
fruits=["banana","apple","orange","pomengrate"]
fruits.sort();
console.log(fruits);
fruits.reverse()
console.log(fruits);
//sorted for string
number=[34,23,21,45,56]
/*
number.sort(function(a,b)
{
    return a-b;
})
    */
number.sort((a,b)=>a-b)

console.log(number);
number.sort((a,b)=>b-a)
console.log(number);
