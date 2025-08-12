'use strict';
let arr = []
//for
for (let i = 1; i < 10; i++){
	arr.push(i);
}
console.log(arr);

//slice
let sliceArr = arr.slice(3, 6);
console.log(sliceArr);

//splice
let spliceArr = [...arr];
spliceArr.splice(3);
spliceArr.splice(1, 0, 5);

console.log(spliceArr);

//map (не изменяет оригинал)
let mapArr = arr.map(x => x + 1);
mapArr = mapArr.map(String);
console.log(mapArr);

//foreach (изменяет оригинал)
let foreachArr = [...arr];
foreachArr.forEach((element, index) => {
	 foreachArr[index] = String(++element);
});
console.log(foreachArr);

//filter
let filterArr = arr.filter(element => (element % 2 == 0 && element > 4));
console.log(filterArr);

//reduce
//find max using reduce
let maxFromArr = arr.reduce((max, currentValue) => currentValue > max ? currentValue : max, arr[0]);
console.log(maxFromArr);

//count elements only if even
let elementCount = arr.reduce((acc, curr) => curr % 2 == 0 ? ++acc : acc, 0);
console.log(elementCount);

//count elements and give object
let randomNumbers = []
for (let i = 0; i < 100; i++){
	randomNumbers.push(Math.floor(Math.random() * 10 + 1));
}
console.log(randomNumbers);
let randomNumbersCount = randomNumbers.reduce((acc, number) => {acc[number] = (acc[number] || 0) + 1; return acc}, {});
console.log(randomNumbersCount);

//sort
//numbers
let randomNumbersSorted = randomNumbers.sort((a, b) => a - b);
console.log(randomNumbersSorted);

//words/letters
let words = ["b", "c", "f", "d", "A", "a", "B"];
let wordsSorted =  words.sort((a, b) => a.charCodeAt(0) - b.charCodeAt(0)); //или a.localeCompare(b);
console.log(wordsSorted);

//some
//every
let nums = [1, 2, -3, 4];
let hasNegative = nums.some(n => n < 0);
console.log(hasNegative);

let allPositive = nums.every(n => n > 0);
console.log(allPositive); 

nums = [1, 2, 3, 4];
hasNegative = nums.some(n => n < 0);
console.log(hasNegative);

allPositive = nums.every(n => n > 0);
console.log(allPositive); 