window.addEventListener("load", function () {
  let f_Error = document.querySelector(".F_Error");
  let L_Error = document.querySelector(".LError");
  let e_Error = document.querySelector(".e_Error");
  let p_Error = document.querySelector(".p_Error");
  let submitButton = document.getElementById("submit");
  let result = document.getElementById("result");
  let pass = document.querySelector('input[name="password"]');
  if (pass) {
    pass.addEventListener("focus", function () {
      this.placeholder = "password must be between 6 to 8 characters";
    });
    pass.addEventListener("blur", function () {
      this.placeholder = "Password";
    });
  }
  submitButton.addEventListener("click", function (evt) {
    evt.preventDefault();

    // Clear previous error messages
    f_Error.innerHTML = "";
    L_Error.innerHTML = "";
    e_Error.innerHTML = "";
    p_Error.innerHTML = "";
    let hasError = false;
    fname = document.getElementById("fname").value;
    lname = document.getElementById("lname").value;
    email = document.getElementById("email").value;
    password = document.getElementById("password").value;

    if (!fname.trim()) {
      f_Error.innerHTML = "First Name cannot be empty";
      hasError = true;
    }
    if (!lname.trim()) {
      L_Error.innerHTML = "Last Name cannot be empty";
      hasError = true;
    }
    if (!password.trim()) {
      p_Error.innerHTML = "Password cannot be empty";
      hasError = true;
    }
    if (!email.trim()) {
      e_Error.innerHTML = "Email cannot be empty";
      hasError = true;
    }
    if (hasError) return;

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      e_Error.innerHTML = "Looks like this is not an email";
    }
    if (password.length < 8) {
      p_Error.innerHTML = "Password must be at least 8 characters long";
      return;
    }
    //Just for testing purpose
    // else {
    //   result.innerHTML = `First Name: ${fname} <br> Last Name: ${lname} <br> Email: ${email} <br>`;
    //   result.style.color = "green";
    // }
  });
});
