const createBtn = document.getElementById("createBtn");
const backBtn = document.getElementById("back");

createBtn.addEventListener("click", function(e) {
  login.style.display = "none";
  createaccount.style.display = "block";
}); 

backBtn.addEventListener("click", function(e){
  login.style.display = "block";
  createaccount.style.display = "none";
}); 

