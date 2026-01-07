const reversedString = (data) => {

if (typeof (data) !== "string") {
    return "invalid String"
}

let reversed = "";

for (let i = data.length -1; i >= 0; i--) {
    reversed = reversed + data[i];
}
return reversed;

}
const result =reversedString("hello");


console.log(result)
