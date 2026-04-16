function choose(role){
  localStorage.setItem("role", role);
  window.location.href = "task.html";
}

function getRole(){
  return localStorage.getItem("role");
}

function checkAnswer(correct, inputId, nextText){
  let val = document.getElementById(inputId).value.toLowerCase();

  if(val.includes(correct)){
    localStorage.setItem("done", "true");
    document.getElementById("msg").innerText = nextText;
    setTimeout(()=>{
      window.location.href = "final.html";
    },1500);
  } else {
    document.getElementById("msg").innerText = "❌ Неверно. Попробуйте снова.";
  }
}
