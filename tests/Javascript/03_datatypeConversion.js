let score = 'Nancy' //try 22, '22', 'Nancy', null, undefined, true, false, {}, [], function(){} and see the output of typeof score and typeof(Number(score))

console.log(typeof score);
console.log(typeof(score));

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber); //NaN -> Not a Number


// after conversion the score will be converted to valueInNumber wil be shown as shown below:
//22 -> 22
//'22' -> 22
//'Nancy' -> NaN
//null -> 0
//undefined -> NaN
//true -> 1
//false -> 0
//{} -> NaN
//[] -> 0
//function(){} -> NaN

let isLog = 1 //try empty string (''), 1, 0, '1', '0', 'Nancy', null, undefined, true, false, {}, [], function(){} and see the output of typeof isLog and typeof(Boolean(isLog))
let isLogInBool = Boolean(isLog);
console.log(typeof isLogInBool);
console.log(isLogInBool); //true

