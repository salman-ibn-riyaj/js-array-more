const numbers = [12, 98, 5, 41, 23, 78, 46];

let i = 0;
let even = [];
while(i<numbers.length){
    const num = numbers[i];
    i++;
    if(num%2===0){
        even.push(num);
    }
    

}
console.log(even);