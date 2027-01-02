// console.log("Hello World");

// TASK Q

// Objectda berilgan string propertysi borligini tekshirsin.

// Masalan: hasProperty({name: "BMW"}, "name") return true

// function hasProperty(obj: any, prop: string): boolean {
// 	return prop in obj
// }

// console.log(hasProperty({ name: 'BMW', model: 'M4' }, 'model')) // true
// console.log(hasProperty({ name: 'BMW' }, 'age')) // false


/** Project standards:
   - loging standards
	 - Naming standards 
	 function, method, variable => CAMEL cass.  // goHome
	 Class => PASCAL                           // MemberService
	 Folder => KEBAB                          //
	 Css => SNAKE                            // button_style
	 - Error handling
 */
/** 
   Traditinal Api 
	 Rest Api
	 GraphQL Api
	 .....
 */

/** 
 * Traditional FD   => BSSR (Admin) => EJS
 * Modern FD        => SPA (User's application) => REACT
*/

// TASK P

// Objectni nested array sifatida convert qilib qaytarsin.
// Masalan: objectToArray({a: 10, b: 20}) return [["a", 10], ["b", 20]]

// function objectToArray(obj: any) {
// 	let result: any[] = []
// 	for (let key in obj) {
// 		result.push([key, obj[key]])
// 	}
// 	return result
// }
// console.log(objectToArray({ a: 10, b: 20 }))


// TASK O

// Array ichidagi har xil qiymatlardan faqat sonlar yig'indisini hisoblab qaytarsin.
// Masalan: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) return 45

// function calculateSumOfNumbers(input: any[]): number {
// 	let res = 0
// 	for (let i = 0; i < input.length; i++) {
// 		if (typeof input[i] === 'number') {
// 			res += input[i]
// 		}
// 	}
// 	return res
// }

// console.log(calculateSumOfNumbers([10, '10', { son: 10 }, true, 35]))

// TASK N

// Stringni palindrom ekanligini aniqlab true yoki false qaytarsin.

// Masalan: palindromCheck("dad") return true
// function palindromCheck(str: string): boolean {
// 	const a: string = str.slice(0, str.length)
// 	const b: string = a.split('').reverse().join('')

// 	// console.log(a, b);

// 	if (a === b) {
// 		return true
// 	} else {
// 		return false
// 	}
// }

// console.log(palindromCheck('dad')) // true
// console.log(palindromCheck('son')) // false

// function palindromCheck(str: string): boolean {
//   const reversedStr: string = str.split("").reverse().join("");
//   return str === reversedStr;
// }

// console.log(palindromCheck("dad")); // true
// console.log(palindromCheck("son")); // false


// TASK M

// Array ichidagi har bir raqam uchun raqamning o'zi va 
// uning kvadratidan tashkil topgan object hosil qilib qaytarsin.

// Masalan: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, ...]
// interface SquareNumber {
// 	number: number;
// 	square: number;
// }

// function getSquareNumbers(arr: number[]): SquareNumber[] {
// 	let result: SquareNumber[] = [];

// 	for (let item of arr) {
// 		console.log(`number:${item}, square: ${item * item}`);
// 		result.push({ number: item, square: item * item });
// 	}

// 	return result;
// }

// console.log(getSquareNumbers([1, 2, 3, 4]));


// TASK L

// So'zlarni ketma-ketligini buzmasdan
//  har bir so'zni alohida teskarisiga o'girib beradigan function tuzing.
// Masalan: reverseSentence("we like coding!") return "ew ekil !gnidoc"

// function reverseSentence(str: string): string {
//   const words: string[] = str.split(" ");
//   let newSentence: string = "";

//   for (const word of words) {
//     const reversedWord: string = word.split("").reverse().join("");
//     newSentence = newSentence ? `${newSentence} ${reversedWord}` : reversedWord;
//   }

//   return newSentence;
// }

// const result: string = reverseSentence("we like coding!");
// console.log(result); x