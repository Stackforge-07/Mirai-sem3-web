let x="ySHHHh"

//auto boxing is temporary conversion of primitive data type into temporary object when u access methods and properties
console.log(x.toUpperCase());

let obj1={
    name:"ysh",
    age:30
}

let obj2={
    name:'bnd',
    age:40
}
console.log(Object.keys(obj1));

console.log(Object.keys(obj2));

Object.freeze(obj1);
obj1.name='yshhhh';
console.log(obj1.name);

