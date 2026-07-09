//1
const numbers = [2, 5, 8]
numbers[1] = 10;
console.log(numbers); 
//2
const words = ["яблуко", "банан", "груша"];
words.push("апельсин");
console.log(words);
//3
const numbers2 =[2,3,6,8];
let sum = 0;
for (let i = 0; i < numbers2.length; i++) {
    sum += numbers2[i];
}
console.log(sum);
//4
const numbers3 = [1, 2, 3, 4, 5];  

for(let i = 0; i < numbers3.length; i++) {
    console.log(numbers3[i]);
}
//5
const words2 = ["яблуко", "кіт", "банан", "дім", "апельсин"];
for(let i = 0; i < words2.length; i++) {
    if (words2[i].length > 5) {
        console.log(words2[i]);
    }   
}
//6
const numbers4 = [3, 15, 7, 22, 8, 10, 1, 19, 5, 12];
let max = numbers4[0];
for(let i = 0; i < numbers4.length; i++) {
    if (numbers4[i] > max) {
        max = numbers4[i];
    }
}
console.log(max);
//7
const numbers5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < numbers5.length; i++) {
    if (numbers5[i] % 2 === 0) {
        console.log(numbers5[i]);
    }
}