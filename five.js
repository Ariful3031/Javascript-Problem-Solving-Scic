
const isDuplicate =(numbers)=>{
    // console.log(numbers)
    let singleNumberArray = [];
    for (let i = 0; i < numbers.length; i++) {
        if(!singleNumberArray.includes(numbers[i])){
            singleNumberArray.push(numbers[i]);
        }
        
    }
   
return singleNumberArray;
// console.log(singleNumberArray)
}
const result = isDuplicate([1, 2, 2, 3, 4, 4]);
console.log(result)