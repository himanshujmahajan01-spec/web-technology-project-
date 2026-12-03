// ===== PART 1: HOME PAGE (banner slider + upcoming camps) =====

var slides = [
 ["Find a Health Camp Near You","Free check-ups by hospitals and NGOs. Register online."],
 ["Donate Blood, Save Life","Join our next blood donation camp."],
 ["Stay Healthy, Stay Happy","Regular check-ups keep diseases away."]
];
var slideNo = 0;

// Show the next banner slide (after the last one, go back to the first)
function nextSlide() {
  slideNo = (slideNo + 1) % slides.length;
  document.getElementById("bannerTitle").innerHTML = slides[slideNo][0];
  document.getElementById("bannerText").innerHTML = slides[slideNo][1];
}

// Show first 3 upcoming camps on the home page
function loadHome() {
  var html = "";
  var count = 0;
  for (var i = 0; i < camps.length; i++) {
    if (isUpcoming(camps[i]) && count < 3) {
      html += campBox(camps[i]);
      count++;
    }
  }
  document.getElementById("homeCamps").innerHTML = html;
  nextSlide(); nextSlide(); nextSlide();
}
