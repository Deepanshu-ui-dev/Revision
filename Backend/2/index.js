//module.exports
//require

const egmodule=require('./modules-eg.js');


console.log(egmodule.sum(5,10));
console.log(egmodule.sub(10,5));
console.log(egmodule.div(10,2));

try{
    console.log(egmodule.div(10,0));
    console.log("This will not be printed");
} catch (error) {
    console.log("Error caught:", error.message);
}