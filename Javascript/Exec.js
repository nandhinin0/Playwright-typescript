let expenses= [24,34,54,67,54,89]
let sum=0;
console.log(expenses.length)
let expenesamount=expenses.reduce((sum,total)=>sum+total,0)
console.log("TotalExpense amount",expenesamount)
let lowsetExpenses=expenses.sort((a,b)=>a-b)
console.log("lowsetExpenses",lowsetExpenses[0])
let HighsetExpenses=expenses.sort((a,b)=>b-a)
console.log("HighsetExpenses",HighsetExpenses[0])

for(let i=0;i<expenses.length;i++)
{
    sum=sum+expenses[i]
    
}

console.log(sum)