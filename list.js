// ===== PART 2: CAMP LISTING (search + filters) =====

// Fill the Camp Type and Organizer drop-down boxes
function loadFilters() {
  var t = '<option value="">All</option>';
  for (var i = 0; i < categories.length; i++) {
    t += '<option>' + categories[i] + '</option>';
  }
  document.getElementById("fType").innerHTML = t;

  var o = '<option value="">All</option>';
  var seen = "";
  for (var j = 0; j < camps.length; j++) {
    if (seen.indexOf(camps[j].hospital) == -1) {
      o += '<option>' + camps[j].hospital + '</option>';
      seen += camps[j].hospital + ",";
    }
  }
  document.getElementById("fOrg").innerHTML = o;
}

// Show only the camps that match every filter
function showList() {
  var s = document.getElementById("fSearch").value.toLowerCase();
  var city = document.getElementById("fCity").value;
  var date = document.getElementById("fDate").value;
  var type = document.getElementById("fType").value;
  var org = document.getElementById("fOrg").value;
  var status = document.getElementById("fStatus").value;
  var html = "";
  var count = 0;

  for (var i = 0; i < camps.length; i++) {
    var c = camps[i];
    if (s != "" && c.name.toLowerCase().indexOf(s) == -1) continue;
    if (city != "" && c.city != city) continue;
    if (date != "" && c.date != date) continue;
    if (type != "" && c.type != type) continue;
    if (org != "" && c.hospital != org) continue;
    if (status == "up" && !isUpcoming(c)) continue;
    if (status == "done" && isUpcoming(c)) continue;
    html += campBox(c);
    count++;
  }
  if (count == 0) html = "<p>No camps found.</p>";
  document.getElementById("count").innerHTML = count + " camp(s) found";
  document.getElementById("campList").innerHTML = html;
}

// Clear all filters
function resetFilters() {
  document.getElementById("fSearch").value = "";
  document.getElementById("fCity").value = "";
  document.getElementById("fDate").value = "";
  document.getElementById("fType").value = "";
  document.getElementById("fOrg").value = "";
  document.getElementById("fStatus").value = "";
  showList();
}

// Used by the Categories page: show camps of one type
function listByType(type) {
  showPage("list");
  resetFilters();
  document.getElementById("fType").value = type;
  showList();
}
