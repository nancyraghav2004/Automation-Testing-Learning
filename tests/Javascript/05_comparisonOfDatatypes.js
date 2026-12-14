// console.log(2 > 1); //greater than
// console.log(2 < 1); //less than
// console.log(2 >= 1); //greater than or equal to
// console.log(2 <= 1); //less than or equal to
// console.log(2 == 1); //equal to
// console.log(2 != 1); //not equal to
// console.log(2 === 1); //strict equal to (checks both value and type)
// console.log(2 !== 1); //strict not equal to (checks both value and type)

// console.log(2 == "2"); //true because of type coercion
// console.log(2 === "2"); //false because of strict equality (different types)
// console.log('2' > 1); //true because of type coercion

console.log(null == undefined); //true because both represent absence of value
console.log(null == 0); //false because null is not equal to 0
console.log(null > 0); //false because null is not greater than 0
console.log(null < 0); //false because null is not less than 0
console.log(null >= 0); //true because null is considered equal to 0 in this comparison
console.log(null <= 0); //true because null is considered equal to 0 in this comparison

//The reason is that an equality check == and comparison > < >= <= works differently.
//Comparisons convert null to a number, treating it as 0.
//That's why null >=0 is true and null > 0 is false.
