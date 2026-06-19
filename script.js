
function showWelcome() {
    alert("Welcome to Wanderly Tourism Guide!");
}

function darkMode() {
    document.body.classList.toggle("dark");
}
function searchCity() {
  let query = document.getElementById("search").value.toLowerCase().trim();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let city = card.id.toLowerCase();

    if (city.includes(query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
function topPage() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}