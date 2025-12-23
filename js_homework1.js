//1
let result1 = 'number' + 3 + 3; //рядок + число → число перетворюється на рядок, далі знак "+" між рядком та числом
// дає конкатенацію.
console.log(result1); // number33


// 2
let result2 = null + 3; // null у числовому контексті → 0. тому 0+3=3
console.log(result2); // 3

//3
let result3 = 5 && "qwerty"; // && повертає перше false-значення або останнє true тому
// "qwerty" → true тому ще не є порожній рядок
// 5 → true
// тому повертається останнє значення → "qwerty"
console.log(result3); // qwerty

//4
let result4 = +'40' + +'2' + "hillel"; // +'40' → 40 (перетворення в число)
// +'2' → 2 як число
// 40 + 2 = 42 чисто математичне додавання
// 42 + "hillel" → конкатенація
console.log(result4); // 42hillel

//5
let result5 = '10' - 5 === 6; // '10' - 5 → рядок перетворюється на число тобто 10-5=5
// 5 === 6 → false
console.log(result5); // false

//6
let result6 = true + false; // true→1, false→0. тому 1+0=1
console.log(result6);  // 1

//7
let result7 = '4px' - 3; //'4px' не може бути перетворений у число значить воно є NaN, тому NaN - 3 = NaN
console.log(result7); // NaN

//8
let result8 = '4' - 3; // '4' перетворюється в число а значить 4-3=1
console.log(result8); // 1

//9
let result9 = '6' + 3 ** 0;; // / спочатку по пріоритету рахуємо 3 в 0вому ступеню=1. 
// '6' + 1 → конкатенація
console.log(result9); // 61

//10
let result10 = 12 / '6'; // просте ділення двух чисел тому що '6' прирівнюється до числа. 12/6=2
console.log(result10);  //2

//11

let result11 = '10' + (5 === 6); // спочату по приорітету рахується те що в дужках 5 === 6 → false (5 НЕ є більше 6)
// '10' + false → конкатенація
console.log(result11); // 10false

//12
let result12 = null == ''; // '' — це порожній рядок, але це НЕ “нічого”. 
//null — значення навмисно зробили порожнім, до того ж null НЕ дорівнює пустому рядку''
// тому результат → false
console.log(result12); // false

//13
let result13 = 3 ** (9 / 3); // спочатку те що в дужках (9/3=3), далі 3 в третій степені=27
console.log(result13); // 27

//14
let result14 = !!'false' == !!'true'; // два знака оклику дають спочатку одне навпаки а потім ще одне.
// 'false' → непорожній рядок → true
// !!true = true
// 'true' → також true
// true == true → true
console.log(result14); // true

//15
let result15 = 0 || '0' && 1; // && має вищий пріоритет тому спочатку '0' → true
// '0' && 1 → 1
// 0 || 1 → 1
console.log(result15);  // 1

//16
let result16 =(+null == false) < 1; // cпочатку рахуємо те що в дужках (+null) → 0
// та 0 == false → true, а значить true → 1
// потім те що за дужками вже 1 < 1 → false
console.log(result16); // false

//17
let result17 =false && true || true; // && має вищий пріоритет і повертає перше false тому false && true → false
//потім  повертає перше true або останнє значення, якщо true немає тому false || true → true
console.log(result17); // true

//18
let result18 =false && (false || true); // те що в дужках спершу. Операнд || (АБО) повертає перше true
//або останнє значення, якщо true немає тому (false || true) → true
// далі false && true → false бо && повертає перше false або останнє значення, якщо false немає
console.log(result18); // false

//19
let result19 =(+null == false) < 1 ** 5; // спочатку те що в дужках тому +null → 0
// далі 0 == false → true
// потім те що за дужками 1 в п'ятій степені 1 ** 5 = 1 а ще true → 1
// тому 1 < 1 → false
console.log(result19); // false











