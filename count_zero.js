function count_zero(binary_string){
    let count = 0;
    for(let i = 0; i < binary_string.length; i++ ){
        if(binary_string[i] === '0'){
            count++;
        }
    }return count;
}
const str = "11001100100100";
const result = count_zero(str);

console.log("The number of zero in this string is:" + result);