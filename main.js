document.getElementById("jobForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const password = document.getElementById("password");
  const experience = document.getElementById("experience");
  const salary = document.getElementById("salary");
  const terms = document.getElementById("terms");

  function showInvalid(input, msg) {
    input.classList.remove("valid");
    input.classList.add("invalid");
    alert(msg);
    valid = false;
  }

  function showValid(input) {
    input.classList.remove("invalid");
    input.classList.add("valid");
  }

  if (!/^[a-zA-Z]{3,}$/.test(name.value.trim())) {
    showInvalid(name, "Name must be at least 3 letters.");
  } else {
    showValid(name);
  }

  if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
    showInvalid(email, "Invalid email format.");
  } else {
    showValid(email);
  }

  if (!/^\d{11}$/.test(phone.value.trim())) {
    showInvalid(phone, "Phone must be exactly 11 digits.");
  } else {
    showValid(phone);
  }

  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password.value)) {
    showInvalid(
      password,
      "Password must include uppercase, lowercase, number & 8+ chars."
    );
  } else {
    showValid(password);
  }

  if (experience.value === "") {
    showInvalid(experience, "Please select experience level.");
  } else {
    showValid(experience);
  }

  if (salary.value <= 0 || isNaN(salary.value)) {
    showInvalid(salary, "Salary must be a positive number.");
  } else {
    showValid(salary);
  }

  if (!terms.checked) {
    alert("Please accept terms & conditions.");
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
  }
  setTimeout(() => {
    location.reload();
  }, 3000);
});
