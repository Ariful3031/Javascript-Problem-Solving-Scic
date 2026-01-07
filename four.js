
const maximumNumber =(numbers)=>{
    // console.log(numbers)
    let max = numbers[0]
    // console.log(max)
    for (const number of numbers) {
        if(number>max){
            max= number
        }
        // console.log(number)
        
    }
    // console.log(max)
    return max;

}
const result = maximumNumber([5, 1, 9, 3]);
console.log(result)