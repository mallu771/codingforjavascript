//Find the first non-repeating character

function NonrepeatingChar(str){
    const frequency = {};

    for (let element of str) {
        
        frequency[element] = (frequency[element] || 0)+ 1;
        
    }
  for (const element of str) {
    //console.log(frequency[element])
    if(frequency[element]=== 1){
        return element
    }
  }
return null;
}

console.log(NonrepeatingChar('aabbcddeff'))