const loginText = document.querySelector(".title-text .login");
const loginForm = document.querySelector("form.login");
const loginBtn = document.querySelector("label.login");
const signupBtn = document.querySelector("label.signup");
const signupLink = document.querySelector("form .signup-link a");


signupBtn.onclick = (()=>{
  loginForm.style.marginLeft = "-50%";
  loginText.style.marginLeft = "-50%";

  document.querySelector("#loginEmail").value = "";
  document.querySelector("#loginPassword").value = "";
});

loginBtn.onclick = (()=>{
  loginForm.style.marginLeft = "0%";
  loginText.style.marginLeft = "0%";
});

signupLink.onclick = (()=>{
  signupBtn.click();
  return false;
});

let forms = document.querySelectorAll("form");

forms[0].addEventListener("submit", login);
forms[1].addEventListener("submit", register);

function login(event){
  event.preventDefault();
  let mail = document.querySelector("#loginEmail").value;
  let pass = document.querySelector("#loginPassword").value;

  const data = {
    email: mail,
    password: pass
  };

  fetch("http://localhost:8080/safar/user/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(response => {
    if(response.ok){
      return response.json();
    } else {
      return response.json().then(err => {
        throw new Error(err.message || "Login failed");
      });
    }
  })
  .then(userData => {
    localStorage.setItem("userData", JSON.stringify(userData));
    document.querySelector("#success").classList.add("open-success");
    document.querySelector("#success p").innerText = "Login successful!";
    setTimeout(() => {
      window.location.href = "./home.html";
    }, 1000);
  })
  .catch(error => {
    document.querySelector("#error").classList.add("open-error");
    document.querySelector("#error p").innerText = error.message;
    console.error("Error:", error);
  });
}

function closeSuccess(){
  document.querySelector("#success").classList.remove("open-success");
}

function closeError(){
  document.querySelector("#error").classList.remove("open-error");
}

function register(event){
  event.preventDefault();
  let nameParts = document.querySelector("#signupName").value.split(" ");
  let firstName = nameParts[0];
  let lastName = nameParts.slice(1).join(" ") || "";
  let email = document.querySelector("#signupEmail").value;
  let mobile = document.querySelector("#signupMobile").value;
  let password = document.querySelector("#signupPassword").value;

  const data = {
    firstName: firstName,
    lastName: lastName,
    email: email,
    mobile: mobile,
    password: password
  };

  fetch("http://localhost:8080/safar/user/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(response => {
    if(response.ok){
      document.querySelector("#success").classList.add("open-success");
      document.querySelector("#success p").innerText = "Registration successful! Redirecting to login...";
      setTimeout(() => {
        closeSuccess();
        loginBtn.click();
      }, 2000);
    } else {
      return response.json().then(err => {
        throw new Error(err.message || "Registration failed");
      });
    }
  })
  .catch(error => {
    document.querySelector("#error").classList.add("open-error");
    document.querySelector("#error p").innerText = error.message || "Registration failed";
    console.error("Error:", error);
  });
}

