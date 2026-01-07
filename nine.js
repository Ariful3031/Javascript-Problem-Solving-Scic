
const factoritalNumber = (number) => {

    let result = 1;

    for (let i = 1; i <= number; i++) {
        result = result * i;
    }

    // console.log(result)
    return result;

}
const result = factoritalNumber(5);
console.log(result)