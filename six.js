
const sumTotal = (numbers) => {
    // console.log(numbers)
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {

        sum = sum + numbers[i];

    }

    return sum;
    // console.log(singleNumberArray)
}
const result = sumTotal([1, 2, 3, 4]);
console.log(result)