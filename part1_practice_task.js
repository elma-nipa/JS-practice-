// let numbers = [5,6,11,12,98, 5];
// let cnt=0;

// function countnumbers(numbers,find)
// {
//     for(let num of numbers)
//     {
//         if(num===find)
//         {
//             cnt++;
//         }
//     }

//     return cnt;
// }

// console.log(countnumbers(numbers,25));

// const string="i am vowel hihi";

// let cnt=0;

// function countvowels(string)
// {
//     for(let char of string)
//     {
//         if(char==='a' || char==='e' || char==='i' || char==='o' || char==='u')
//         {
//             cnt++;
//         }

//     }

//     return cnt;
// }

// console.log(countvowels(string));

// const string="I am learning Programming to become a programmer";

// let words=string.split(" ");

// let longest="";

// function longestword(words)
// {
//     for(let word of words)
//     {
//         if(word.length>longest.length)
//         {
//             longest=word;
//         }
//     }

//     return longest;
// }

// console.log(longestword(words));

let max=20;
let min=10;

let randomnumber= Math.floor(Math.random()* (max-min+1))+min;

console.log(randomnumber);