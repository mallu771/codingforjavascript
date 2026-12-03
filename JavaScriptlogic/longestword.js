//Find the longest word in a sentence

function longestWord(str){

    let word = str.split(" ");

   return word.reduce((longest,word)=> word.length > longest.length ? word: longest)
}




console.log(longestWord("JavaScript is a powerful programming language"));