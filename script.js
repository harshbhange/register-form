const form = document.getElementById("form");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const email = form.elements["email"].value;
  const password = form.elements["password"].value;
  const confirm_password = form.elements["confirm_password"].value;
  if (!email) {
    alert("Pleas Enter Valid Email");
  } else if (!password) {
    alert("Pleas Enter Valid Password");
  } else if (!confirm_password) {
    alert("Pleas Enter Valid Confirm Password");
  } else if (confirm_password !== password) {
    alert("Pleas Enter Valid Confirm Password did`t match with Password");
  } else {
    alert("Register Successfully");
  }
});
