//Implement debounce
//Debouncing delays execution until a specified period has passed since the last function call.
//Used in:- Search input- API calls- Form validation- Window resize

function delay(fn,dalay){
let timer;
return function(...args){
    clearTimeout(timer);
    setTimeout(()=>{
     fn.apply(this,args)
    },dalay)
}

}
function searchInput(query){
    console.log("searching..",query)
}

const debouncequery = delay(searchInput, 5000);

debouncequery("React");
debouncequery("React Js");
debouncequery("React developer")


//Only the last search executes after the delay.