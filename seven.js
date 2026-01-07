
const isEvenNumber = (numbers) => {
    let evenNumber = [];
    for (const number of numbers) {
        // console.log(number);
        if (number % 2 === 0) {
            // console.log(number)
            evenNumber.push(number);
        }

    }
  return evenNumber;

}
const result = isEvenNumber([1, 2, 3, 4, 5, 6]);
console.log(result);