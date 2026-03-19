function isDivisibleByThree(num){
    return num % 3 == 0;
}

for(let i = 20; i<=40; i++){
    console.log(i, isDivisibleByThree(i));
}