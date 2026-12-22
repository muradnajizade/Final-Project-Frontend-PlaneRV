const translations = {
    en: {
        "ad.flights": "Flights",
        "ad.back": "Back to website",
        "ad.admin": "Admin"
    },
    az: {
        "ad.flights": "Reyslər",
        "ad.back": "Sayta qayıt",
        "ad.admin": "Admin"
    },
    ru: {
        "ad.flights": "Рейсы",
        "ad.back": "Назад на сайт",
        "ad.admin": "Админ"
    }
};

const languageLabels = { en: "English", az: "Azərbaycan", ru: "Русский" };

const langBox = document.getElementById("adLang");
const langToggle = document.getElementById("adLangToggle");
const langCurrent = document.getElementById("adLangCurrent");
const langOptions = document.querySelectorAll(".ad-lang-option");

let currentLang = loadLanguage();

function loadLanguage() {
    try {
        const saved = localStorage.getItem("jetwayLang");
        if (saved && translations[saved]) {
            return saved;
        }
    } catch (error) {
        return "en";
    }
    return "en";
}

function saveLanguage(lang) {
    try {
        localStorage.setItem("jetwayLang", lang);
    } catch (error) {
        return;
    }
}

function t(key, values) {
    let text = translations[currentLang][key] || translations.en[key] || key;
    if (values) {
        Object.keys(values).forEach(function (name) {
            text = text.replace("{" + name + "}", values[name]);
        });
    }
    return text;
}

function applyLanguage(lang) {
    currentLang = lang;
    saveLanguage(lang);
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
        element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    langCurrent.textContent = languageLabels[lang];
    langOptions.forEach(function (option) {
        option.classList.toggle("active", option.dataset.lang === lang);
    });
}

function toggleLangMenu(event) {
    event.stopPropagation();
    langBox.classList.toggle("open");
}

function closeLangMenu(event) {
    if (!langBox.contains(event.target)) {
        langBox.classList.remove("open");
    }
}

function chooseLanguage(event) {
    applyLanguage(event.currentTarget.dataset.lang);
    langBox.classList.remove("open");
}

langToggle.addEventListener("click", toggleLangMenu);
document.addEventListener("click", closeLangMenu);
langOptions.forEach(function (option) {
    option.addEventListener("click", chooseLanguage);
});

applyLanguage(currentLang);
