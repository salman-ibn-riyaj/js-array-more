const statement = 'I am a hardworking person';
let words = statement.split(' ');
let newStatement = [];
for(let word of words){
    newStatement.unshift(word);
}
console.log(newStatement.join(' '));