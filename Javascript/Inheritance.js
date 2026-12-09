const Person=require('./Classess')
class Pet extends Person
{
    get location()
    {
        return "Bluecross"
    }
 constructor(firstName,lastName)
 {
    //mandatory step
    //calling parent construnctor
    super(firstName,lastName) 
 }

}

// object creation for inhertied class
let pet=new Pet("Tiger","Dog")
pet.fullname();
pet.addingnumber()