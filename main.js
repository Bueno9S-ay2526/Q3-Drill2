function area(){
    let radius = Number(document.getElementById('rad').value);
    let answer = Math.PI * (Number(radius) * Number(radius));
    document.getElementById("result").value = "The area is " + answer;
}