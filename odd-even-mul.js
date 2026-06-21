/*
//Simple version
function oddMultiply(a){
    let mul = 2;
    if(a % 2 !==0){
         a *= mul
    }return a;
}
let oddResult = oddMultiply(3);
console.log("the odd result is: "+oddResult);


function evenDivide(b){
    let div = 2;
    if (b % 2 === 0){
        b /= div;
    }return b;
}
let evenResult = evenDivide(8);
console.log("the even result is:"+evenResult); 
*/

//Complex version 
function processNumber (num){
    let factor = 2;
    let sector = 3;
    if(num % 2 !== 0){
        num *= factor;// odd
    }
    else{
        num = Math.floor(num /= sector);// even
    }
    return num;
}
let oddResult = processNumber(99);
console.log("The oddResult is:" + oddResult);

let evenResult = processNumber(100);
console.log("The evenResult is:" + evenResult);
