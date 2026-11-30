
// palindrome 
function palindrome(str){

 const palin = str.toLowerCase().replace(/[^a-z0-9]/g,'');
   return palin === palin.split('').reverse().join('');


}

console.log(palindrome('madam,madam'));
console.log(palindrome("A man, a plan, a canal: Panama"));