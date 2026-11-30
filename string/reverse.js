function reverse(name){

    return name.split('').reverse().join('')
}

//console.log(reverse('mallu'));

//without using  biult-in reverse method

function reverseString(str){
    let result = "";
       for(let i=str.length-1; i>=0; i--){
          result += str[i];
       }
        return result;
}

console.log(reverseString('manjunath'))

