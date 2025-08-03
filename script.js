let statuss = document.querySelector(".status");
let weight = document.querySelector(".kg");
let height = document.querySelector(".m");
let cbtn = document.querySelector(".check");



function calc()
{
    let weightval= weight.value;
let heightval= height.value;
    heightval = heightval*heightval;
    let bmi = weightval/heightval;
    let ob;
 



     if (bmi < 18.5) {
    ob = "Underweight — may indicate nutritional deficiency or osteoporosis.";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    ob = "Normal weight — healthy range, low risk.";
  } else if (bmi >= 25 && bmi <= 29.9) {
    ob = "Overweight — risk of heart disease, stroke, diabetes.";
  } else if (bmi >= 30) {
    ob = "Obese — high risk of chronic conditions.";
  }

       statuss.textContent=ob;
}
