//Check whether two strings are anagrams

function isAnagram(str1, str2){

    let anagram = str=> str.toLowerCase().replace(/\s/g,"").split('').sort().join('')
    
   return anagram(str1) === anagram(str2)
}

console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("hello", "world")); // false