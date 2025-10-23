// No.1
document.getElementById("message").textContent = "Welcome!";

// No.2
let nameValue = document.getElementById("nameInput").value;
document.getElementById("result").textContent = nameValue;

// No.3
document.getElementById("colorBtn").addEventListener("click", function() {
  document.getElementById("container").style.backgroundColor = "lightblue";
});

// No.4
document.getElementById("mainTitle").style.color = "red";

// No.5
let number = document.getElementById("num1").value;
document.getElementById("output").textContent = number;

// No.6
document.querySelector(".submit-btn").addEventListener("click", function() {
  console.log("Button Clicked");
});

// No.7
let first = Number(document.getElementById("first").value);
let second = Number(document.getElementById("second").value);
let total = first + second;
document.getElementById("sum").textContent = total;

// No.8
document.querySelector(".description").textContent = "Updated successfully";

// No.9
let box = document.getElementById("box");
box.style.width = "200px";
box.style.backgroundColor = "green";

// No.10
let emailValue = document.getElementById("email").value;
console.log(emailValue);

// No.11
document.querySelector("p").style.fontSize = "24px";

// No.12
document.getElementById("greetBtn").addEventListener("click", function() {
  let name = document.getElementById("fullName").value;
  document.getElementById("greeting").textContent = "Hello, " + name;
});

// No.13
document.getElementById("profilePic").src = "https://via.placeholder.com/150";

// No.14
let highlights = document.querySelectorAll(".highlight");
highlights.forEach(function(item) {
  item.style.color = "orange";
});

// No.15
let checkbox = document.getElementById("agree");
let para = document.getElementById("agreeText");

if (checkbox.checked) {
  para.textContent = "Agreed";
} else {
  para.textContent = "Not Agreed";
}

// No.16
let selected = document.getElementById("options").value;
document.getElementById("selectedValue").textContent = selected;

// No.17
document.getElementById("dateBtn").addEventListener("click", function() {
  let now = new Date();
  document.getElementById("dateTime").textContent = now;
});

// No.18
document.getElementById("togglePara").style.display = "none";

// No.19
let age = Number(document.getElementById("age").value);
let message = age >= 18 ? "Eligible" : "Not Eligible";
document.getElementById("eligibility").textContent = message;

// No.20
document.getElementById("clearBtn").addEventListener("click", function() {
  document.getElementById("searchBox").value = "";
});
