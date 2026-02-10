function area(){
    let radius = document.getElementById('r').value;
    let answer = Math.PI * (Number(radius) * Number(radius));
    document.getElementById("result").value = "The area is " + answer;
}