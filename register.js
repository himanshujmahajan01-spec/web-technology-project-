// ===== PART 4: ONLINE REGISTRATION =====

// Show the registration form
function showRegister(id) {
  var c = findCamp(id);
  var html = '<h2>Register for ' + c.name + '</h2>' +
    '<p>Date: ' + c.date + ' | Venue: ' + c.venue + '</p>' +
    '<div class="box">' +
    '<label>Full Name</label><input id="rName">' +
    '<label>Age</label><input id="rAge" type="number">' +
    '<label>Mobile Number</label><input id="rPhone">' +
    '<label>Email</label><input id="rEmail">' +
    '<label>Gender</label><select id="rGender"><option>Male</option><option>Female</option><option>Other</option></select>' +
    '<label>Upload Identity Proof (Optional)</label><input type="file">' +
    '<label>Upload Medical Documents (Optional)</label><input type="file">' +
    '<label>Preferred Time Slot</label><select id="rSlot"><option>9:00 - 10:00</option><option>10:00 - 11:00</option><option>11:00 - 12:00</option><option>12:00 - 1:00</option></select>' +
    '<label><input type="checkbox" id="rTerms" style="width:auto"> I accept the Terms &amp; Conditions</label><br>' +
    '<p class="red" id="rError"></p>' +
    '<button onclick="submitForm(' + c.id + ')">Submit Registration</button> ' +
    '<button onclick="showDetails(' + c.id + ')">Cancel</button></div>';
  document.getElementById("register").innerHTML = html;
  showPage("register");
}

// Check the form, then confirm the registration
function submitForm(id) {
  var c = findCamp(id);
  var name = document.getElementById("rName").value;
  var age = document.getElementById("rAge").value;
  var phone = document.getElementById("rPhone").value;
  var email = document.getElementById("rEmail").value;
  var error = document.getElementById("rError");

  // Validation: stop at the first mistake
  if (name == "") { error.innerHTML = "Please enter your name."; return; }
  if (age == "" || age <= 0) { error.innerHTML = "Please enter a correct age."; return; }
  if (phone.length != 10 || isNaN(phone)) { error.innerHTML = "Mobile number must be 10 digits."; return; }
  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) { error.innerHTML = "Please enter a correct email."; return; }
  if (!document.getElementById("rTerms").checked) { error.innerHTML = "Please accept the Terms & Conditions."; return; }

  // All correct: reduce seats and make registration number
  c.seats = c.seats - 1;
  var regNo = "HC" + c.id + Math.floor(Math.random() * 9000 + 1000);

  var html = '<h2>Registration Confirmed</h2><div class="box">' +
    '<p>Thank you, <b>' + name + '</b>. You are registered.</p>' +
    '<p>Registration Number: <b>' + regNo + '</b></p>' +
    '<p>Camp: ' + c.name + '<br>Date: ' + c.date + '<br>Time Slot: ' + document.getElementById("rSlot").value +
    '<br>Venue: ' + c.venue + ', ' + c.city + '</p>' +
    '<p>Please bring: ' + c.docs + '</p>' +
    '<button onclick="window.print()">Print</button> <button onclick="showPage(\'home\')">Go to Home</button></div>';
  document.getElementById("register").innerHTML = html;
  window.scrollTo(0, 0);
}
