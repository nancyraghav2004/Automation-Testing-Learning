// Why string to number?

let value = 3
let negValue = -value
// console.log(negValue) //-3

// console.log(2+2) //4
// console.log(2-2) //0
// console.log(2*2) //4
// console.log(2/2) //1 it is quotient of division
// console.log(2%2) //0 it is remainder of division
// console.log(2**2) //4 it is exponentiation

let str1 = "hello"
let str2 = " world"
let str3 = str1 + str2
// console.log(str3) //hello world

// console.log(2 + "2") //22 because of string concatenation

// console.log(2 - "2") //0 because of string to number conversion
// console.log(2 * "2") //4 because of string to number conversion
// console.log(2 / "2") //1 because of string to number conversion
// console.log(2 % "2") //0 because of string to number conversion
// console.log(2 ** "2") //4 because of string to number conversion

// console.log(2 + "2" + 2) //222 because of string concatenation
// console.log(2 + 2 + "2") //42 because of string concatenation
// console.log("2" + 2 + 2 + 2 ) //2222 because of string concatenation


console.log(true) //true 
console.log(+true) //1 because of boolean to number conversion
console.log(true+1) //2 because of boolean to number conversion
console.log(true+true) //2 because of boolean to number conversion
console.log(true+false) //1 because of boolean to number conversion
// console.log(true+) //error