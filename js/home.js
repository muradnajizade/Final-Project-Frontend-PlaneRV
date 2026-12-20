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

const tabFlights = document.getElementById("tabFlights");
const tabManage = document.getElementById("tabManage");
const manageForm = document.getElementById("manageForm");

function showFlightsTab() {
    tabFlights.classList.add("active");
    tabManage.classList.remove("active");
    searchForm.classList.remove("hidden");
    manageForm.classList.add("hidden");
}

function showManageTab() {
    tabManage.classList.add("active");
    tabFlights.classList.remove("active");
    manageForm.classList.remove("hidden");
    searchForm.classList.add("hidden");
}

function submitManageForm(event) {
    event.preventDefault();
}

tabFlights.addEventListener("click", showFlightsTab);
tabManage.addEventListener("click", showManageTab);
manageForm.addEventListener("submit", submitManageForm);

const voiceBtn = document.getElementById("voiceBtn");
const voiceBox = document.querySelector(".voice");
const voiceHint = document.querySelector(".voice-hint");
const voiceHintText = voiceHint.querySelector("span");
const defaultHintText = voiceHintText.textContent;
const passengersSelect = document.getElementById("passengers");
let hintTimer;

const cityNames = {
    "baku": "GYD",
    "istanbul": "IST",
    "dubai": "DXB",
    "london": "LHR",
    "tbilisi": "TBS",
    "paris": "CDG",
    "rome": "FCO",
    "moscow": "SVO",
    "new york": "JFK",
    "antalya": "AYT",
    "berlin": "BER",
    "almaty": "ALA",
    "doha": "DOH"
};

const numberWords = {
    "one": 1, "two": 2, "three": 3, "four": 4, "five": 5,
    "six": 6, "seven": 7, "eight": 8, "nine": 9
};

const monthNames = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december"
];

const weekdayNames = [
    "sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"
];

function addDays(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date;
}

function findCities(text) {
    const found = [];
    Object.keys(cityNames).forEach(function (name) {
        const index = text.indexOf(name);
        if (index !== -1) {
            found.push({ code: cityNames[name], index: index });
        }
    });
    found.sort(function (a, b) {
        return a.index - b.index;
    });
    return found;
}

function parseCities(text) {
    const found = findCities(text);
    const result = { from: null, to: null };
    if (found.length >= 2) {
        result.from = found[0].code;
        result.to = found[1].code;
    } else if (found.length === 1) {
        const before = text.slice(0, found[0].index);
        if (/from\s*$/.test(before)) {
            result.from = found[0].code;
        } else {
            result.to = found[0].code;
        }
    }
    return result;
}

function parsePassengers(text) {
    const match = text.match(/(\d+|one|two|three|four|five|six|seven|eight|nine)\s*(passengers?|people|persons?|adults?|travell?ers?|tickets?)/);
    if (!match) {
        return null;
    }
    const count = numberWords[match[1]] || parseInt(match[1], 10);
    return Math.min(Math.max(count, 1), 9);
}

function parseDate(text) {
    if (text.includes("day after tomorrow")) {
        return addDays(2);
    }
    if (text.includes("tomorrow")) {
        return addDays(1);
    }
    if (text.includes("today")) {
        return addDays(0);
    }
    const inDays = text.match(/in\s+(\d+|one|two|three|four|five|six|seven|eight|nine)\s+days?/);
    if (inDays) {
        return addDays(numberWords[inDays[1]] || parseInt(inDays[1], 10));
    }
    if (text.includes("next week")) {
        return addDays(7);
    }
    for (let i = 0; i < monthNames.length; i++) {
        const monthFirst = text.match(new RegExp(monthNames[i] + "\\s+(\\d{1,2})"));
        const dayFirst = text.match(new RegExp("(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?" + monthNames[i]));
        const day = monthFirst ? monthFirst[1] : dayFirst ? dayFirst[1] : null;
        if (day) {
            const date = new Date();
            date.setMonth(i, parseInt(day, 10));
            if (date < new Date()) {
                date.setFullYear(date.getFullYear() + 1);
            }
            return date;
        }
    }
    for (let i = 0; i < weekdayNames.length; i++) {
        if (text.includes(weekdayNames[i])) {
            const today = new Date().getDay();
            const diff = (i - today + 7) % 7 || 7;
            return addDays(diff);
        }
    }
    return null;
}

function parseSpeech(text) {
    const lower = text.toLowerCase();
    const cities = parseCities(lower);
    return {
        from: cities.from,
        to: cities.to,
        date: parseDate(lower),
        passengers: parsePassengers(lower)
    };
}

function showHint(message) {
    clearTimeout(hintTimer);
    voiceHintText.textContent = message;
    voiceHint.classList.add("has-status");
    hintTimer = setTimeout(function () {
        voiceHintText.textContent = defaultHintText;
        voiceHint.classList.remove("has-status");
    }, 7000);
}

function applySpeech(text) {
    const result = parseSpeech(text);
    let filled = 0;
    if (result.from) {
        fromCity.value = result.from;
        filled++;
    }
    if (result.to) {
        toCity.value = result.to;
        filled++;
    }
    if (result.date) {
        departDate.value = formatDate(result.date);
        filled++;
    }
    if (result.passengers) {
        passengersSelect.value = String(result.passengers);
        filled++;
    }
    if (filled === 0) {
        showHint('Could not understand: "' + text + '". Try: "Baku to Istanbul tomorrow, 2 passengers"');
    } else if (fromCity.value === toCity.value) {
        showHint('Heard: "' + text + '". From and To cannot be the same.');
    } else {
        showHint('Heard: "' + text + '". Check the form and press Search.');
    }
}

function startVoiceSearch() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        showHint("Voice search is not supported in this browser. Please use Chrome or Edge.");
        return;
    }
    showFlightsTab();
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = function () {
        voiceBtn.classList.add("listening");
        voiceBox.classList.add("is-listening");
        showHint("Listening... speak now");
    };
    recognition.onresult = function (event) {
        applySpeech(event.results[0][0].transcript);
    };
    recognition.onerror = function (event) {
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
            showHint("Microphone access is blocked. Allow it in the browser and try again.");
        } else if (event.error === "no-speech") {
            showHint("No speech detected. Please try again.");
        } else {
            showHint("Voice search error. Please try again.");
        }
    };
    recognition.onend = function () {
        voiceBtn.classList.remove("listening");
        voiceBox.classList.remove("is-listening");
    };
    recognition.start();
}

voiceBtn.addEventListener("click", startVoiceSearch);

const seatGrid = document.getElementById("seatGrid");
const seatSelected = document.getElementById("seatSelected");
const seatLetters = ["A", "B", "C", "D", "E", "F"];
const seatRows = 9;
const occupiedSeats = ["1A", "1B", "2C", "3D", "3E", "4A", "5B", "5F", "6C", "6D", "7A", "8E", "8F", "9B"];
let chosenSeat = null;

function selectSeat(event) {
    const seat = event.currentTarget;
    if (chosenSeat === seat) {
        seat.classList.remove("selected");
        chosenSeat = null;
        seatSelected.textContent = "None";
        return;
    }
    if (chosenSeat) {
        chosenSeat.classList.remove("selected");
    }
    seat.classList.add("selected");
    chosenSeat = seat;
    seatSelected.textContent = seat.dataset.seat;
}

function createSeat(code) {
    const seat = document.createElement("button");
    seat.type = "button";
    seat.className = "seat";
    seat.dataset.seat = code;
    seat.setAttribute("aria-label", "Seat " + code);
    if (occupiedSeats.includes(code)) {
        seat.classList.add("occupied");
        seat.disabled = true;
    } else {
        seat.addEventListener("click", selectSeat);
    }
    return seat;
}

function buildSeatMap() {
    for (let row = 1; row <= seatRows; row++) {
        const rowElement = document.createElement("div");
        rowElement.className = "seat-row";
        for (let i = 0; i < seatLetters.length; i++) {
            if (i === 3) {
                const number = document.createElement("span");
                number.className = "seat-number";
                number.textContent = row;
                rowElement.appendChild(number);
            }
            rowElement.appendChild(createSeat(row + seatLetters[i]));
        }
        seatGrid.appendChild(rowElement);
    }
}

buildSeatMap();
