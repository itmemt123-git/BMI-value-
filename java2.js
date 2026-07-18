function reveal() {

    let weight = Number(prompt("Enter the weight (kg):"));
    let height = Number(prompt("Enter the height (cm):"));

    height = height / 100;

    let BMI = weight / (height * height);

    
let result = ""    
    
    if (BMI < 18.5) {
    result = "Underweight";
}
else if (BMI >= 18.5 && BMI <= 24.9) {
    result = "Healthy weight";
}
else if (BMI >= 25 && BMI <= 29.9) {
    result = "Overweight";
}
else {
    result = "Obesity";
}

document.getElementById("result").innerHTML =
        `Your BMI is: ${BMI.toFixed(2)}
        <br>status: ${result}`;
    
}