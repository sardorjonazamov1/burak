// TASK Q:
//MASALA SHARTI:
/* 
Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, objectning
biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
 */
//MASALA IZOHI:

function hasProperty(obj: object, str: string): boolean {
  return Object.keys(obj).includes(str);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));

console.log(hasProperty({ name: "BMW", model: "M3" }, "color"));




// TASK P:
//MASALA SHARTI
//Parametr sifatida yagona object qabul qiladigan function yozing.
//Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

//MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

//MASALA IZOHI:
/* 
function objectToArray<T>(obj: Record<string, T>): [string, T][] {
  const result: [string, T][] = [];

  for (const key of Object.keys(obj)) {
    result.push([key, obj[key]]);
  }

  return result;
};

console.log(objectToArray( {a: 10, b: 20}));  
 */
// MITASK - O
//MASALA SHARTI

/* 
Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45
*/
/* function calculateSumOfNumbers(value: any[]): number {
    let num = 0;
    value.forEach((item) => {
        if(typeof item === "number"){
            num = num + item;
        }
    })
    return num;
}
console.log(calculateSumOfNumbers([10, "10", {son: 10}, true, 35, 20])); */
// MITASK - N
//MASALA SHARTI

// Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;


//MASALA IZOHI:
/* interface Palindrom {
    str: string;
} */
/* function palindromCheck(str:string):boolean{
    return str === str.split("").reverse().join("");
}
console.log(palindromCheck("dad"));  
console.log(palindromCheck("son"));  
console.log(palindromCheck("mom"));  
 */


// MITASK - L
//MASALA SHARTI

/* Shunday function yozing, u raqamlardan tashkil topgan array qabul 
qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}]; */


/* //MASALA IZOHI:
interface SquareN {
    number: number;
    square: number;
}

function getSquareNumbers(nums: number[]):
SquareN[] {
   return nums.map((num) => ({number: num, square: num* num}));
    
}
console.log(getSquareNumbers([1, 2, 3]));

 */