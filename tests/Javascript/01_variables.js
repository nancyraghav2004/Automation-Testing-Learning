const accId = 123
let accEmail = 'user@example.com'
var accPassword = 'password-placeholder'
accCity = 'Delhi'
let accState

// accId = 2 //not allowed as we wrote const before in front of accID
// console.log(accId) // TypeError: Assignment to constant variable.

accEmail = 'updated@example.com' // allowed as we wrote let before in front of accEmail
// console.log(accEmail) 

accPassword = 'updated-password-placeholder' // allowed as we wrote var before in front of accPassword
// console.log(accPassword)

accCity = 'Mumbai' // allowed as we did not write any keyword before in front of accCity
// console.log(accCity)

//let, var can be reassigned but const cannot be reassigned because const is a constant variable and it cannot be changed once it is assigned a value.

console.table([accId, accEmail, accPassword, accCity, accState])

//In js, we can decalre variable using 'let' and 'var', but we do not use var anymore because it is an old way of declaring variable.
//var is function scoped and let is block scoped. So, we use let instead of var.
//const is also block scoped but cannot be reassigned once it is assigned a value.
