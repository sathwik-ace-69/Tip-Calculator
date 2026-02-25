const bill = document.getElementById("bill");
const tip = document.getElementById("tip");
const btn = document.getElementById("btn");
const total = document.getElementById("span")

btn.addEventListener("click", calc)

function calc(){
    const billValue = Number(bill.value);
    const tipValue = Number(tip.value);

    const x = billValue + (tipValue*billValue)/100;
    span.innerText = `Total Amount: ₹${x.toFixed(2)}`
}