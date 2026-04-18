// Check if admin is logged in
let loginData = JSON.parse(localStorage.getItem("adminData"))
if(!loginData || !loginData.aid){
    window.location.href = "./adminLogin.html";
}

// =-=--=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=--=-=-=-=

fetch('http://localhost:8080/safar/bus/count')
  .then(response => response.json())
  .then(data => {
    document.querySelector("#buses").innerHTML = data
  })
  .catch(error => {
    console.log('Error:', error);
  });


fetch('http://localhost:8080/safar/user/count')
  .then(response => response.json())
  .then(data => {
    document.querySelector("#users").innerHTML = data
  })
  .catch(error => {
    console.log('Error:', error);
  });


fetch('http://localhost:8080/safar/reservation/count')
  .then(response => response.json())
  .then(data => {
    document.querySelector("#reservation").innerHTML = data
  })
  .catch(error => {
    console.log('Error:', error);
  });


fetch('http://localhost:8080/safar/feedback/count')
  .then(response => response.json())
  .then(data => {
    document.querySelector("#feedback").innerHTML = data
  })
  .catch(error => {
    console.log('Error:', error);
  });

  
fetch('http://localhost:8080/safar/route/count')
  .then(response => response.json())
  .then(data => {
    document.querySelector("#route").innerHTML = data
  })
  .catch(error => {
    console.log('Error:', error);
  });


  // =-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=

if(loginData && loginData.adminID){
  fetch(`http://localhost:8080/safar/admin/${loginData.adminID}`)
    .then(res => res.json())
    .then(admin => {
      document.querySelector("#admin").innerHTML = admin.name || "Admin"
    })
    .catch(() => {
      document.querySelector("#admin").innerHTML = "Admin"
    })
}
