const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const flightsDropdown = document.getElementById("flightsDropdown");
const flightsToggle = document.getElementById("flightsToggle");

function toggleMenu() {
    navMenu.classList.toggle("open");
}

function toggleFlightsDropdown(event) {
    event.stopPropagation();
    flightsDropdown.classList.toggle("open");
}

function closeFlightsDropdown(event) {
    if (!flightsDropdown.contains(event.target)) {
        flightsDropdown.classList.remove("open");
    }
}

menuToggle.addEventListener("click", toggleMenu);
flightsToggle.addEventListener("click", toggleFlightsDropdown);
document.addEventListener("click", closeFlightsDropdown);

const support = document.getElementById("support");
const supportToggle = document.getElementById("supportToggle");
const supportClose = document.getElementById("supportClose");
const supportChat = document.getElementById("supportChat");
const supportQuestions = document.getElementById("supportQuestions");
const supportTabs = document.querySelectorAll(".support-tab");
const tabHelp = document.getElementById("tabHelp");
const tabMessage = document.getElementById("tabMessage");
const supportSuccess = document.getElementById("supportSuccess");

const supportAnswers = {
    baggage: {
        question: "What is the baggage allowance?",
        answer: "Economy tickets include one 23 kg checked bag and one 8 kg cabin bag. Extra baggage can be added from Manage Booking."
    },
    cancel: {
        question: "Can I cancel my booking?",
        answer: "Yes. Open My Trips, choose your booking and press Cancel booking. Refund rules depend on your fare."
    },
    change: {
        question: "How can I change my flight?",
        answer: "Go to Manage Booking, enter your PNR and last name, then pick a new date or flight."
    },
    payment: {
        question: "Is the payment secure?",
        answer: "Yes. All payments are encrypted and your card details are never stored on our servers."
    }
};

function toggleSupport() {
    support.classList.toggle("open");
}

function closeSupport() {
    support.classList.remove("open");
}

function addBubble(text, type) {
    const bubble = document.createElement("div");
    bubble.className = "bubble bubble-" + type;
    bubble.textContent = text;
    supportChat.appendChild(bubble);
    return bubble;
}

function askQuestion(event) {
    const chip = event.target.closest(".question-chip");
    if (!chip) {
        return;
    }
    const item = supportAnswers[chip.dataset.question];
    addBubble(item.question, "user");
    addBubble(item.answer, "bot").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function switchSupportTab(event) {
    const selected = event.currentTarget.dataset.tab;
    supportTabs.forEach(function (tab) {
        tab.classList.toggle("active", tab === event.currentTarget);
    });
    tabHelp.classList.toggle("hidden", selected !== "help");
    tabMessage.classList.toggle("hidden", selected !== "message");
}

function sendSupportMessage(event) {
    event.preventDefault();
    supportSuccess.classList.remove("hidden");
    tabMessage.reset();
}

supportToggle.addEventListener("click", toggleSupport);
supportClose.addEventListener("click", closeSupport);
supportQuestions.addEventListener("click", askQuestion);
supportTabs.forEach(function (tab) {
    tab.addEventListener("click", switchSupportTab);
});
tabMessage.addEventListener("submit", sendSupportMessage);

const preloader = document.getElementById("preloader");
const preloaderStart = Date.now();
const preloaderMinTime = 2200;

function hidePreloader() {
    preloader.classList.add("done");
    setTimeout(function () {
        preloader.remove();
    }, 700);
}

function finishPreloader() {
    const passed = Date.now() - preloaderStart;
    const wait = Math.max(preloaderMinTime - passed, 0);
    setTimeout(hidePreloader, wait);
}

window.addEventListener("load", finishPreloader);
