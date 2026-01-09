function subscribe() {
  alert("Thank you for subscribing!");
}

function addClass(className) {
  let classes = JSON.parse(sessionStorage.getItem("classes")) || [];
  classes.push(className);
  sessionStorage.setItem("classes", JSON.stringify(classes));
  alert(className + " added!");
}

function viewClasses() {
  let classes = JSON.parse(sessionStorage.getItem("classes")) || [];
  alert("Selected Classes: " + classes.join(", "));
}

function saveContact() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("contactEmail").value;
  let message = document.getElementById("message").value;

  let contact = { name, email, message };
  localStorage.setItem("contactInfo", JSON.stringify(contact));

  alert("Thank you for your message, " + name + "!");
}