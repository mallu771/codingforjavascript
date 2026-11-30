//Count vowels in a string

function CountVowel(str){
     let count =0;
     let vowel = 'aeiou';

     for (const element of str) {
        if(vowel.includes(element)){
            count ++;
        }
     }
     return count;

}

console.log(CountVowel('JavaScript'))