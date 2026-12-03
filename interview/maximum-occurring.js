//Find the maximum occurring character

function maxOccuringChar(str){
  let frequency = {}
    for (const item of str) {
       frequency[item] = (frequency[item] || 0) + 1 
    }
  let maxchar = "";
  let maxcount = 0;
    for (const char in frequency) {
        if(frequency[char] > maxcount){
            maxcount = frequency[char];
        maxchar = char;
        }
    }

    return {
        character: maxchar,
        count: maxcount
    }
   
}
console.log(maxOccuringChar("javascript"))