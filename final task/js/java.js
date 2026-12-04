
function welcome() {
    window.alert("أهلاً وسهلاً بك في موقعي! نتمنى لك تجربة ممتعة.");
}
function know() {
    let score = Number(document.getElementById("score").value);
    let result = document.getElementById("result")
    if (score >= 95) { result.innerHTML = "A+ ناجح" }
    else if(score>=90){ result.innerHTML="A ناجح"}
    else if(score>=85){ result.innerHTML="B+ ناجح"}
    else if(score>=80){ result.innerHTML="B ناجح"}
    else if(score>=75){ result.innerHTML="C+ ناجح"}
    else if(score>=70){ result.innerHTML="C ناجح"}
    else if(score>=50){ result.innerHTML="D مقبول"}
    else if(score<50){ result.innerHTML="F راسب"}
}
