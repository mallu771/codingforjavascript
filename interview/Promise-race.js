//Implement Promise.race()
//problem:  Return the result of the first promise that settles, whether fulfilled or rejected.

function promiseRace(promises){
    return new Promise((resolve, reject)=>{
        for (const promise of promises) {
            Promise.resolve(promise).then(resolve,reject)
        }
     });
}
const p1 = new Promise(resolve=>
    setTimeout(()=>resolve("first"),1500)
)
const p2 = new Promise(resolve=>
    setTimeout(()=>resolve("second"),1000)
)
const p3 = new Promise(resolve=>
    setTimeout(()=>resolve("third"),500)
)
const p4= new Promise(resolve=>
    setTimeout(()=>resolve("four"),2500)
)

promiseRace([p1,p2,p3,p4]).then(console.log).catch(console.error)