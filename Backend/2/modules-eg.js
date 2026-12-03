function sum(num1,num2){
    return num1+num2;
}

function sub(num1,num2){
    return num1-num2;
}

function div(num1,num2){
    if(num2==0){
        throw new Error("Division by zero is not allowed");
    }
    return num1/num2;
}

module.exports={
    sum,sub,div
}