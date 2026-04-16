// сохраняем роль
function setRole(role){
  localStorage.setItem("role", role);
  alert("Роль выбрана: " + role);
}

// проверка роли перед входом в задания
function checkRoleAccess(){
  const role = localStorage.getItem("role");
  if(!role){
    alert("Сначала выбери роль!");
    window.location.href = "roles.html";
  }
}

// прогресс
function updateProgress(){
  let done = localStorage.getItem("done") || 0;
  document.getElementById("progress").innerText = done + "/4";
}

function completeTask(){
  let done = parseInt(localStorage.getItem("done") || 0);
  done++;
  localStorage.setItem("done", done);
  updateProgress();
}

// проверка завершения
function checkFinal(){
  let done = localStorage.getItem("done") || 0;
  if(done >= 4){
    window.location.href = "final.html";
  } else {
    alert("Сначала пройди все задания!");
  }
}