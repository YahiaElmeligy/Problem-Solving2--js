// Q19
function reverseString(string){
    return string.split(" ").reverse().join(" ")
}
console.log(reverseString("I am here"));
//------------------------------------------------------------

// Q20
function liters(time){
    return Math.floor(time * 0.5);
}
console.log(liters(7));
//-------------------------------------------------------------

// Q21
function numtostri(num){
    return num.toString();
}
console.log(numtostri(187));
console.log( typeof(numtostri(187)));
//-------------------------------------------------------------

// Q22
function cal_average(array){
    return array.reduce((acc , current)=> acc + current ,0)/ array.length; 
}
console.log(cal_average([3,2,1]));