//Implement throttle
//Throttling ensures a function executes at most once during a specified time interval.

//Used in:- Scroll events - Mouse movement- Resize events- Rate-limiting UI operations

function throttling(scrollEvent, delay){
 let lasttime = 0;
   return function(...args){
       const time = Date.now();
       if((time-lasttime)>= delay){
          lasttime = time;
        scrollEvent.apply(this, args)
       }
    }


}

function scrollEvent(query){
    console.log("scroll event", query)
}
const throttle = throttling(scrollEvent, 9000);


throttle("React Developer")