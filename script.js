function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}

function divide(a,b){
    return a/b;
}

function multiply(a,b){
    return a*b;
}

let num1 = 1;
let num2 = 2;
let operator = "+";

function operate(a,b,c){
    if (a == "+"){
        return add(b,c);
    } else if (a == "-"){
        return subtract(b,c);
    } else if (a == "*"){
        return multiply(b,c);
    } else if (a == "/"){
        return divide(b,c)
    }
}

