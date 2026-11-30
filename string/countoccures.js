//Count occurrences of each character

function CountOccurence(str){
    const frequency = {};
    for (const element of str) {
        frequency[element] = (frequency[element] || 0) + 1;
    } 
     return frequency
}

console.log(CountOccurence('Malli'))