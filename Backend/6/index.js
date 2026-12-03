function delayfn(time){
    return new Promise((resolve)=>setTimeout(resolve,time));
}

console.log("promise started");

delayfn(2000).then(()=>{
    console.log("promise resolved after 2 seconds");
});
console.log("promise ended");



function divide(num1,num2){
    return new Promise((resolve, reject)=>{
        if(num2===0){
            reject("Error: Division by zero is not allowed");
        }else{
            resolve(num1/num2);
        }
    })
}

divide(10,0).then(result=>{
    console.log(`Result: ${result}`);
}).catch(error=>{
    console.log(error);
});