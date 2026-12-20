const departDate = document.getElementById("departDate");
const fromCity = document.getElementById("fromCity");
const toCity = document.getElementById("toCity");
const searchForm = document.getElementById("searchForm");

function formatDate(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
}

function setDefaultDate() {
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);
    departDate.min = formatDate(today);
    departDate.value = formatDate(nextWeek);
}

function checkCities(event) {
    if (fromCity.value === toCity.value) {
        event.preventDefault();
        toCity.focus();
    }
}

setDefaultDate();
searchForm.addEventListener("submit", checkCities);

const destTrack = document.getElementById("destTrack");
const destPrev = document.getElementById("destPrev");
const destNext = document.getElementById("destNext");
const destinationCards = document.querySelectorAll(".destination-card");

function getSlideStep() {
    const card = destTrack.querySelector(".destination-card");
    return card.offsetWidth + 20;
}

function slidePrev() {
    destTrack.scrollBy({ left: -getSlideStep() * 2 });
}

function slideNext() {
    destTrack.scrollBy({ left: getSlideStep() * 2 });
}

function chooseDestination(event) {
    const code = event.currentTarget.dataset.code;
    if (code !== fromCity.value) {
        toCity.value = code;
    }
    searchForm.scrollIntoView({ behavior: "smooth", block: "center" });
}

destPrev.addEventListener("click", slidePrev);
destNext.addEventListener("click", slideNext);
destinationCards.forEach(function (card) {
    card.addEventListener("click", chooseDestination);
});
