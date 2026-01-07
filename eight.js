
const capitalizedWord = (words) => {
    const splitWords = words.split(" ");

    let firstCapitalWords = [];
    // console.log(splitWords);

    for (const word of splitWords) {
        let capitalized = word[0].toUpperCase() + word.slice(1);
        firstCapitalWords.push(capitalized)
        // console.log(capitalized)

    }

    const capitalWord = firstCapitalWords.join(" ")
    // console.log(typeof(capitalWoed))
    // console.log(capitalWoed)
    return capitalWord


}
const result = capitalizedWord("hello world");
console.log(result);