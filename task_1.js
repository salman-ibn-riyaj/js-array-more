const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

let reverse = [];
for(let i = 0; i<colors.length; i++){
    const color = colors[i];
    reverse.unshift(color);
}
console.log(reverse);