const isPalindrome = (data) => {

if (typeof (data) !== "string") {
    return "invalid String"
}

let reversedData = "";
for (let i = data.length -1; i >= 0; i--) {
    reversedData = reversedData + data[i];
}

if(data===reversedData){
    return true;
}
else{
    return false;
}

}
const result =isPalindrome("hello");


console.log(result)
