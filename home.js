const numbers=document.querySelectorAll('.num');
const displayNumber=document.getElementById('outputField');
const equals=document.querySelector('#equals');
const operators=document.querySelectorAll('.operator')
const clear=document.querySelector('#clear');
const allClear=document.querySelector('#reset');
let firstNumber,secondNumber,operator;
numbers.forEach(button=>{
    button.addEventListener('click',()=>{
        if(displayNumber.value==="0"){
            displayNumber.value=button.dataset.value;
        }
       else{
        const numberToAppend=button.dataset.value;
        displayNumber.value+=numberToAppend;
       }
    });
});
    operators.forEach(button=>{
        button.addEventListener('click',()=>{
            firstNumber=parseFloat(displayNumber.value);
            operator=button.dataset.operation;
            displayNumber.value='';
        })
    })
equals.addEventListener('click',()=>{
    secondNumber=parseFloat(displayNumber.value);
    result=operate(operator,firstNumber, secondNumber);
    firstNumber=result;
    secondNumber=null;
    operator=null;
    displayNumber.value=result;
})
clear.addEventListener('click',()=>{
    displayNumber.value=displayNumber.value.slice(0,-1)||"0";
});
allClear.addEventListener('click',()=>{
    displayNumber.value=0;
    firstNumber=0
    secondNumber=0

})
function operate(operator,a,b){
    if(operator==="+")
        return add(a,b);
    if(operator==="-")
        return subtract(a,b);
    if(operator==="*")
        return multiply(a,b);
    if(operator==="/"){
        if(b===0) return "Can't divide by 0";
        return divide(a,b);

    }
}
function add(a,b){
return a+b;
}
function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    return a/b;
}

