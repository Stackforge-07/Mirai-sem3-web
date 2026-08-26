class Animal {
    eat(){
        console.log("Eating...");
    }

}
class dog extends Animal{
    bark(){
        console.log("Dog is barking");
    }
   
}

// console.log(String.prototype);
// console.log(Number.prototype);

let a=90;
console.log(a.__proto__==Number.prototype);

let str="vikash"
let num=20
let presend=false
let student={
    name:'vikas',
    age:23
}
console.log(student.__proto__==Object.__proto__);
Object.prototype.payment=()=>{
    console.log("Fees paid");
    return true
    

}
let x=80;
console.log(x.__proto__.__proto__.payment);
