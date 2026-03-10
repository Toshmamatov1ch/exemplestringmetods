// Uyga vazifa

// 1. Foydalanuvchi kiritgan matn ichidagi harflar sonini aniqlang. Misol: 'salom' → 5

// let userName = prompt(
//   "Matn kirting men nechta harf borligini aniqlab beraman:",
// );

// console.log(userName.length);

// >=======================================================================================

// 2. Matndagi oxirgi harfni chiqarib bering. Misol: 'hello' → o

// let text = prompt("Matn kirting: ");

// console.log(text.slice(-1));

// >====================================================================================\

//  3. Matndagi birinchi harfni katta harfga o‘tkazing. Misol: 'salom' → Salom

// let text = prompt("Matn krting: ");

// let firstletter =
//   text.charAt(0).toLocaleUpperCase() + text.toLocaleLowerCase().slice(1);

// console.log(firstletter);

// >==============================================================================================

// 4. Matn ichida nechta 'a' harfi borligini aniqlang. Misol: 'banana' → 3

// let text = prompt("Matn kiriting: ");

// let vowels = text.toLocaleLowerCase().split("a");

// let rest = vowels.length - 1;

// console.log(rest);

// >============================================================================================

// 5. Matndagi barcha harflarni katta harfga o‘tkazing. Misol: 'salom' → SALOM

// let text = prompt("Matn kiritng: ");

// console.log(text.toLocaleUpperCase());

// >================================================================================================

//  6. Matndagi barcha harflarni kichik harfga o‘tkazing. Misol: 'HELLO' → hello

// let text = prompt("Matn kiritng: ");

// console.log(text.toLocaleLowerCase());

// >===============================================================================================

// 7. Matnda 'js' so‘zi bor yoki yo‘qligini tekshiring. Misol: 'I love js' → true

// let text = "I love js";

// let rest = text.includes("js".toLocaleLowerCase());

// console.log(rest);

// 8. Matndan faqat birinchi 5 ta belgini chiqarib bering. Misol: 'javascript' → javas

// let text = "javascript";

// console.log(text.slice(0, 5));

// >=======================================================================================

//  9. Matndan oxirgi 3 ta belgini chiqarib bering. Misol: 'javascript' → ipt

// let text = "javacript";

// console.log(text.slice(-3));

// >========================================================================================

// 10. Matndagi bo‘sh joylar sonini aniqlang. Misol: 'hello world js' → 2

// let text = prompt("Matn kiritng: ");

// let rest = text.split(" ").length - 1;

// console.log(rest);

// >===========================================================================================

// 11. Matndagi unli harflar sonini aniqlang (a, e, i, o, u). Misol: 'hello' → 2
// let unlilar = "aioue";
// let matn = "hello javascript 2";
// let soni = 0;

// for (let i = 0; i < matn.length; i++) {
//   if (unlilar.includes(matn[i])) {
//     soni++;
//   }
// }
// console.log(soni);
// ===================================================================================================

// 12. Matndagi undosh harflar sonini aniqlang. Misol: 'hello' → 3
// let unlilar = "aioue";
// let matn = "javascript";
// let soni = 0;

// for (let i = 0; i < matn.length; i++) {
//   if (!unlilar.includes(matn[i])) {
//     soni++;
//   }
// }
// console.log(soni);

// >==============================================================================================

//  13. Matnni teskarisiga o‘girib chiqaring. Misol: 'hello' → olleh

// let matn = prompt("Matn kirting: ");
// let rest = "";

// for (let d = matn.length - 1; d >= 0; d--) {
//   rest += matn[d];
// }

// console.log(rest);

// >=====================================================================================================

// 14. Matn palindrom ekanligini tekshiring. Misol: 'level' → true

// let word = prompt("matn kirting:");
// let isPalindrom =
//   word.startsWith(word.charAt(word.length - 1)) &&
//   word.endsWith(word.charAt(0));

// console.log(isPalindrom);

// >=========================================================

//   15. Matndagi barcha 'a' harflarini '@' ga almashtiring. Misol: 'banana' → b@n@n@

// let text = prompt("Mant kirit: ");

// text = text.replaceAll("a", "@");

// console.log(text);

// >===================================================================================

//  16. Matnda 'javascript' so‘zi nechta ekanligini aniqlang. Misol: 'javascript is good javascript' → 2

// let text =
//   "javascript dasturlash tili javascript maslalar bilan ishlash blabla ";
// let soni = text.split("javascript").length - 1;

// console.log(soni);
// ==================================================

// // 17. Matndan faqat harflarni qoldirib, raqamlarni olib tashlang. Misol: 'js123code' → jscode
// let text = prompt("Matn kirting:");
// let num = "0123456789";
// let rest = "";

// for (let i = 0; i < text.length; i++) {
//   if (!num.includes(text[i])) {
//     rest += text[i];
//   }
// }

// console.log(rest);
// ===================================================================================================

// 18. Matndagi eng uzun so‘zni toping. Misol: 'I love javascript programming' → programming

// let text = "I love javascript programming blala";
// let words = text.split(" ");
// let long = "";

// for (let i = 0; i < words.length; i++) {
//   if (words[i].length > long.length) {
//     long = words[i];
//   }
// }

// console.log(long);

// ==================================================

// 19. Matndagi har bir harfni orasiga '-' qo‘shib chiqaring. Misol: 'hello' → h-e-l-l-o
// let matn = "Hello I am Cristino Ronlaldo";
// let natija = "";

// for (let i = 0; i < matn.length; i++) {
//   natija += matn[i];

//   if (i !== matn.length - 1) {
//     natija += "-";
//   }
// }

// console.log(natija);
// ==================================================

// 20. Matndagi har bir harfni tekshirib, agar unli bo‘lsa '*' bilan almashtiring. Misol: 'hello' → h*ll*
// let unlilar = "aioue";
// let matn = "hello";
// let natija = "";

// for (let i = 0; i < matn.length; i++) {
//   if (unlilar.includes(matn[i].toLowerCase())) {
//     natija += "*";
//   } else {
//     natija += matn[i];
//   }
// }
// console.log(natija);
