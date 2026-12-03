// ===== PART 3: CAMP DETAILS + CAMP CATEGORIES =====

// Show the 12 camp categories
function loadCategories() {
  var html = "";
  for (var i = 0; i < categories.length; i++) {
    html += '<div class="box"><b>' + categories[i] + '</b><br><br><button onclick="listByType(\'' + categories[i].replace("'", "\\'") + '\')">See Camps</button></div>';
  }
  document.getElementById("catList").innerHTML = html;
}

// Show full details of one camp
function showDetails(id) {
  var c = findCamp(id);
  var map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.venue + " " + c.city);

  // Register button only if camp is upcoming, has seats, and deadline is not over
  var button = "";
  if (isUpcoming(c) && c.seats > 0 && c.deadline >= today) {
    button = '<button onclick="showRegister(' + c.id + ')">Register Now</button>';
  } else {
    button = '<button disabled>Registration Closed</button>';
  }

  var html = '<h2>' + c.name + '</h2><p>' + c.desc + '</p><table>' +
    '<tr><th>Camp Name</th><td>' + c.name + '</td></tr>' +
    '<tr><th>Organizer Name</th><td>' + c.organizer + '</td></tr>' +
    '<tr><th>Hospital/NGO Name</th><td>' + c.hospital + '</td></tr>' +
    '<tr><th>Medical Services Offered</th><td>' + c.services + '</td></tr>' +
    '<tr><th>Date</th><td>' + c.date + '</td></tr>' +
    '<tr><th>Time</th><td>' + c.time + '</td></tr>' +
    '<tr><th>Venue</th><td>' + c.venue + ', ' + c.city + '</td></tr>' +
    '<tr><th>Google Map Location</th><td><a href="' + map + '" target="_blank">Click to open map</a></td></tr>' +
    '<tr><th>Available Seats</th><td>' + c.seats + '</td></tr>' +
    '<tr><th>Registration Deadline</th><td>' + c.deadline + '</td></tr>' +
    '<tr><th>Eligibility Criteria</th><td>' + c.eligible + '</td></tr>' +
    '<tr><th>Required Documents</th><td>' + c.docs + '</td></tr></table><br>' +
    button + ' <button onclick="showPage(\'list\')">Back</button>';
  document.getElementById("details").innerHTML = html;
  showPage("details");
}
