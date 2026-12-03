//Find the longest substring without repeating characters
function Substring(str){
   const map = new Map();

   let left = 0;
   let maxlength = 0;
   let longest = "";
   for (let right = 0; right < str.length; right++) {
      let char = str[right];
      if(map.has(char) && map.get(char)>=left){
        left = map.get(char) + 1;
      }
      map.set(char, right)
      if(right - left + 1 > maxlength){
        maxlength = right -left + 1;
        longest = str.slice(left , right + 1)
      }
   }
   return {
    substring : longest,
    count: maxlength
   }
}

const str = "ababcdbb";

console.log(Substring(str))