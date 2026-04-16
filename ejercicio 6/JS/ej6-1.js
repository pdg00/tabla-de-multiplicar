function Calcular() {

let x = document.getElementById("num1").value;


document.getElementById("output").innerHTML = ""
for (let i=0; i<=10; i++){

document.getElementById("output").innerHTML +=`${x} X ${i} = ${i * x} <br>`




}





}