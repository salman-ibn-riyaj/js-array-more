const numbers = [12, 13, 14, 151, 61, 71,];
// const reversed = numbers.reverse();
// console.log(reversed);
// let reversed = [];
// for (let num of numbers){
//     reversed.unshift(num);
// }
// console.log(reversed);

// let reversed = [];
// for(let i = 0; i<numbers.length; i++){
//     const num = numbers[i];
//     reversed.unshift[num];
// }
// console.log(reversed);

let reversed = [];
for(let i = numbers.length - 1; i>=0; i--){
    console.log(i);
    const num = numbers[i];
    reversed.push(num);
}
console.log(reversed);