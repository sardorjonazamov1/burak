// MITASK - L
//MASALA SHARTI
/* 
Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";
 */

//MASALA IZOHI:
function reverseSentence(str) {
  return str
    .split(" ")          
    .map((word) => word.split("").reverse().join(""))
    .join(" "); 
}

console.log(reverseSentence("we like coding!")); 