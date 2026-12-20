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
let autoSlideTimer;
let isSliding = false;
const destinationCards = document.querySelectorAll(".destination-card");

function getSlideStep() {
    const cards = destTrack.querySelectorAll(".destination-card");
    return cards[1].offsetLeft - cards[0].offsetLeft;
}

function jumpTo(position) {
    destTrack.style.scrollBehavior = "auto";
    destTrack.scrollLeft = position;
    destTrack.style.scrollBehavior = "";
}

function slideNext() {
    if (isSliding) {
        return;
    }
    isSliding = true;
    const step = getSlideStep();
    destTrack.scrollBy({ left: step });
    setTimeout(function () {
        destTrack.appendChild(destTrack.firstElementChild);
        jumpTo(destTrack.scrollLeft - step);
        isSliding = false;
    }, 700);
}

function slidePrev() {
    if (isSliding) {
        return;
    }
    isSliding = true;
    const step = getSlideStep();
    destTrack.insertBefore(destTrack.lastElementChild, destTrack.firstElementChild);
    jumpTo(destTrack.scrollLeft + step);
    destTrack.scrollBy({ left: -step });
    setTimeout(function () {
        isSliding = false;
    }, 700);
}

function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(slideNext, 3000);
}

function stopAutoSlide() {
    clearInterval(autoSlideTimer);
}

function manualPrev() {
    slidePrev();
    startAutoSlide();
}

function manualNext() {
    slideNext();
    startAutoSlide();
}

function chooseDestination(event) {
    const code = event.currentTarget.dataset.code;
    if (code !== fromCity.value) {
        toCity.value = code;
    }
    searchForm.scrollIntoView({ behavior: "smooth", block: "center" });
}

destPrev.addEventListener("click", manualPrev);
destNext.addEventListener("click", manualNext);
destTrack.addEventListener("mouseenter", stopAutoSlide);
destTrack.addEventListener("mouseleave", startAutoSlide);
startAutoSlide();
destinationCards.forEach(function (card) {
    card.addEventListener("click", chooseDestination);
});
