// ===== PART 5: COMMON FUNCTIONS + START OF WEBSITE =====

// Show one page and hide all others
function showPage(name) {
  var pages = document.getElementsByClassName("page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].className = "page";
  }
  document.getElementById(name).className = "page show";
  window.scrollTo(0, 0);
}

// Is the camp date today or in the future?
function isUpcoming(c) {
  return c.date >= today;
}

// Find a camp using its id
function findCamp(id) {
  for (var i = 0; i < camps.length; i++) {
    if (camps[i].id == id) return camps[i];
  }
}

// Small box for one camp (used on Home page and Listing page)
function campBox(c) {
  var status = "";
  if (isUpcoming(c)) {
    status = "Seats left: " + c.seats;
  } else {
    status = "Completed";
  }
  return '<div class="box"><h3>' + c.name + '</h3>' +
    'Date: ' + c.date + '<br>City: ' + c.city + '<br>Type: ' + c.type + '<br>' + status +
    '<br><br><button onclick="showDetails(' + c.id + ')">View Details</button></div>';
}

// ---------- START ----------
loadHome();
loadFilters();
loadCategories();
showList();
