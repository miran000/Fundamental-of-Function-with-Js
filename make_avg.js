function make_avg(arr, size){
 let sum = 0;
 for(let i = 0; i < size; i++){
    sum += arr[i];
 }return sum /= size;

}
const number = [10, 20, 30, 40, 50];
const count  = number.length;

const result = make_avg(number, count);
console.log(result);