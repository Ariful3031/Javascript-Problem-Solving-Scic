const vowelCount = (word) => {

    // if (typeof (word) !== "string") {
    //     return "invalid String"
    // }

    const data = word.toLowerCase();
    let count = 0;
    const vowels = "aeiou";

    for (let i = 0; i < data.length; i++) {
        // console.log(data[i]);
        if (vowels.includes(data[i])) {
            // console.log(data[i])
            count++;
        }

    }

// console.log(count)
return count;

}
const result = vowelCount("programming");


console.log(result)
