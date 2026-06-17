console.log("A")
setTimeout(()=>{
    console.log("D")

}, 2000)
setTimeout(()=>{
    console.log("B")
}, 0)
console.log("C")

function example(){
    console.log("Hi")
}
const example1=()=>{
    console.log("Hello")
}

const promise =new Promise ((resolve , reject)=> {
    setTimeout(example,2000)
    setTimeout(example1,3200)
    // if(success){
    //     console.log("done")
    // }
    // else{
    //     console.log("fail")
    // }
})

promise.then(res=>{console.log(res)})
.catch(err=>console.log(err))

