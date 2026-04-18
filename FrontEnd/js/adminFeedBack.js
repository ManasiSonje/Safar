let loginData = JSON.parse(localStorage.getItem("adminData"))

fetch(`http://localhost:8080/safar/feedback/all`)
  .then(response => response.json())
  .then(data => {
    
    data.forEach(element => {
        let dateStr = element.feedbackDateTime ? element.feedbackDateTime.slice(0, 10) : '';
        document.querySelector(".UserData").innerHTML += `
        <tr>
            <td class="column1">${element.feedBackId}</td>
            <td class="column2">${element.user ? element.user.userID : 'N/A'}</td>
            <td class="column3">${element.bus ? element.bus.busId : 'N/A'}</td>
            <td class="column4">${element.driverRating || 0}</td>
            <td class="column5">${element.serviceRating || 0}</td>
            <td class="column6">${element.overallRating || 0}</td>
            <td class="column7">${dateStr}</td>
            <td id="btn" class="column8">
                <i class="fi fi-rs-trash"></i>
            </td>
        </tr>
        `
    });
  })
  .catch(error => {
    console.log('Error:', error);
  });