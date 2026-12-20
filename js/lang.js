const translations = {
    en: {
        "nav.home": "Home",
        "nav.flights": "Flights",
        "nav.searchFlights": "Search Flights",
        "nav.manageBooking": "Manage Booking",
        "nav.myTrips": "My Trips",
        "nav.about": "About",
        "nav.login": "Login",
        "nav.register": "Register",
        "preloader.text": "Preparing your journey...",
        "hero.badge": "Your Journey Starts Here",
        "hero.title": "Explore The World<br>With <span>JetWay</span>.",
        "hero.text": "Find your flight. Choose your seat. Enjoy your journey.",
        "search.from": "From",
        "search.to": "To",
        "search.date": "Departure Date",
        "search.passengers": "Passengers",
        "search.button": "Search Flights",
        "voice.tooltip": "Click to speak",
        "voice.hint": "Say: \"Baku to Istanbul tomorrow, 2 passengers\"",
        "voice.listening": "Listening... speak now",
        "voice.heard": "Heard: \"{text}\". Check the form and press Search.",
        "voice.notUnderstood": "Could not understand: \"{text}\". Try: \"Baku to Istanbul tomorrow, 2 passengers\"",
        "voice.same": "Heard: \"{text}\". From and To cannot be the same.",
        "voice.unsupported": "Voice search is not supported in this browser. Please use Chrome or Edge.",
        "voice.blocked": "Microphone access is blocked. Allow it in the browser and try again.",
        "voice.noSpeech": "No speech detected. Please try again.",
        "voice.error": "Voice search error. Please try again.",
        "manage.code": "Booking Code (PNR)",
        "manage.codePlaceholder": "e.g. JW4K9P",
        "manage.lastName": "Last Name",
        "manage.lastNamePlaceholder": "As on your booking",
        "manage.button": "Find Booking",
        "destinations.title": "Popular Destinations",
        "destinations.from": "From",
        "offers.title": "Special Offers",
        "offers.one.title": "Save up to 20% when you book early",
        "offers.one.text": "Book your flight at least 30 days in advance and get a special fare on selected routes. Available for all JetWay partner airlines.",
        "offers.two.title": "Travel together and pay less",
        "offers.two.text": "Booking for four or more passengers? Enjoy group discounts on the most popular routes, including Istanbul, Dubai and London.",
        "common.learnMore": "Learn more",
        "useful.title": "Useful Links",
        "useful.voice.title": "Voice Search",
        "useful.voice.text": "Just say where you want to fly. JetWay understands your request and fills in the search form for you.",
        "useful.seat.title": "Choose Your Seat",
        "useful.seat.text": "Pick your favourite seat on an interactive seat map and see the price of every seat before you book.",
        "useful.manage.title": "Manage Booking",
        "useful.manage.text": "Find your booking with your reservation code, review your trip details and manage your journey.",
        "footer.about": "Search, compare and book flights with ease. Choose your seat and travel with confidence.",
        "footer.company": "Company",
        "footer.aboutUs": "About Us",
        "footer.contact": "Contact",
        "footer.support": "Support",
        "footer.help": "Help Center",
        "footer.baggage": "Baggage Rules",
        "footer.cancellation": "Cancellation Policy",
        "footer.rights": "© 2026 JetWay. All rights reserved.",
        "footer.privacy": "Privacy Policy",
        "footer.terms": "Terms of Service",
        "support.title": "JetWay Support",
        "support.subtitle": "We usually reply in a few minutes",
        "support.tabHelp": "Quick help",
        "support.tabMessage": "Message us",
        "support.greeting": "Hi! How can we help you today?",
        "support.q.baggage": "What is the baggage allowance?",
        "support.q.cancel": "Can I cancel my booking?",
        "support.q.change": "How can I change my flight?",
        "support.q.payment": "Is the payment secure?",
        "support.a.baggage": "Economy tickets include one 23 kg checked bag and one 8 kg cabin bag. Extra baggage can be added from Manage Booking.",
        "support.a.cancel": "Yes. Open My Trips, choose your booking and press Cancel booking. Refund rules depend on your fare.",
        "support.a.change": "Go to Manage Booking, enter your PNR and last name, then pick a new date or flight.",
        "support.a.payment": "Yes. All payments are encrypted and your card details are never stored on our servers.",
        "support.name": "Name",
        "support.namePlaceholder": "Your name",
        "support.email": "Email",
        "support.message": "Message",
        "support.messagePlaceholder": "How can we help?",
        "support.send": "Send message",
        "support.success": "Thank you! Your message has been sent."
    },
    az: {
        "nav.home": "Ana səhifə",
        "nav.flights": "Uçuşlar",
        "nav.searchFlights": "Uçuş axtar",
        "nav.manageBooking": "Rezervasiyanı idarə et",
        "nav.myTrips": "Səfərlərim",
        "nav.about": "Haqqımızda",
        "nav.login": "Daxil ol",
        "nav.register": "Qeydiyyat",
        "preloader.text": "Səyahətiniz hazırlanır...",
        "hero.badge": "Səyahətiniz buradan başlayır",
        "hero.title": "Dünyanı Kəşf Et<br><span>JetWay</span> ilə.",
        "hero.text": "Uçuşunu tap. Yerini seç. Səyahətdən zövq al.",
        "search.from": "Haradan",
        "search.to": "Haraya",
        "search.date": "Uçuş tarixi",
        "search.passengers": "Sərnişinlər",
        "search.button": "Uçuş axtar",
        "voice.tooltip": "Danışmaq üçün bas",
        "voice.hint": "İngilis dilində de: \"Baku to Istanbul tomorrow, 2 passengers\"",
        "voice.listening": "Dinləyirəm... indi danışın",
        "voice.heard": "Eşidildi: \"{text}\". Formanı yoxlayın və Axtar düyməsinə basın.",
        "voice.notUnderstood": "Başa düşülmədi: \"{text}\". Bunu sınayın: \"Baku to Istanbul tomorrow, 2 passengers\"",
        "voice.same": "Eşidildi: \"{text}\". Haradan və Haraya eyni ola bilməz.",
        "voice.unsupported": "Səsli axtarış bu brauzerdə dəstəklənmir. Chrome və ya Edge istifadə edin.",
        "voice.blocked": "Mikrofona giriş bloklanıb. Brauzerdə icazə verin və yenidən cəhd edin.",
        "voice.noSpeech": "Səs aşkarlanmadı. Yenidən cəhd edin.",
        "voice.error": "Səsli axtarış xətası. Yenidən cəhd edin.",
        "manage.code": "Rezervasiya kodu (PNR)",
        "manage.codePlaceholder": "məs. JW4K9P",
        "manage.lastName": "Soyad",
        "manage.lastNamePlaceholder": "Rezervasiyada olduğu kimi",
        "manage.button": "Rezervasiyanı tap",
        "destinations.title": "Populyar istiqamətlər",
        "destinations.from": "Başlayan",
        "offers.title": "Xüsusi təkliflər",
        "offers.one.title": "Erkən sifarişlə 20%-dək qənaət edin",
        "offers.one.text": "Uçuşunuzu ən azı 30 gün əvvəldən sifariş edin və seçilmiş istiqamətlərdə xüsusi tarif əldə edin. Bütün JetWay tərəfdaş aviaşirkətləri üçün keçərlidir.",
        "offers.two.title": "Birlikdə səyahət edin, daha az ödəyin",
        "offers.two.text": "Dörd və daha çox sərnişinlə uçursunuz? İstanbul, Dubay və London daxil olmaqla ən populyar istiqamətlərdə qrup endirimlərindən yararlanın.",
        "common.learnMore": "Daha ətraflı",
        "useful.title": "Faydalı keçidlər",
        "useful.voice.title": "Səsli axtarış",
        "useful.voice.text": "Sadəcə hara uçmaq istədiyinizi deyin. JetWay sorğunuzu anlayır və axtarış formasını sizin üçün doldurur.",
        "useful.seat.title": "Yerinizi seçin",
        "useful.seat.text": "İnteraktiv oturacaq xəritəsində sevdiyiniz yeri seçin və sifarişdən əvvəl hər yerin qiymətini görün.",
        "useful.manage.title": "Rezervasiyanın idarə edilməsi",
        "useful.manage.text": "Rezervasiya kodunuzla sifarişinizi tapın, səfər təfərrüatlarına baxın və səyahətinizi idarə edin.",
        "footer.about": "Uçuşları rahatlıqla axtarın, müqayisə edin və sifariş edin. Yerinizi seçin və arxayın səyahət edin.",
        "footer.company": "Şirkət",
        "footer.aboutUs": "Haqqımızda",
        "footer.contact": "Əlaqə",
        "footer.support": "Dəstək",
        "footer.help": "Kömək mərkəzi",
        "footer.baggage": "Baqaj qaydaları",
        "footer.cancellation": "Ləğv siyasəti",
        "footer.rights": "© 2026 JetWay. Bütün hüquqlar qorunur.",
        "footer.privacy": "Məxfilik siyasəti",
        "footer.terms": "İstifadə şərtləri",
        "support.title": "JetWay Dəstək",
        "support.subtitle": "Adətən bir neçə dəqiqəyə cavab veririk",
        "support.tabHelp": "Tez kömək",
        "support.tabMessage": "Bizə yazın",
        "support.greeting": "Salam! Bu gün sizə necə kömək edə bilərik?",
        "support.q.baggage": "Baqaj norması nə qədərdir?",
        "support.q.cancel": "Rezervasiyamı ləğv edə bilərəmmi?",
        "support.q.change": "Uçuşumu necə dəyişə bilərəm?",
        "support.q.payment": "Ödəniş təhlükəsizdirmi?",
        "support.a.baggage": "Ekonom biletə bir 23 kq yoxlanılan baqaj və bir 8 kq kabin baqajı daxildir. Əlavə baqajı Rezervasiyanın idarə edilməsi bölməsindən əlavə etmək olar.",
        "support.a.cancel": "Bəli. Səfərlərim bölməsini açın, rezervasiyanı seçin və Rezervasiyanı ləğv et düyməsinə basın. Geri ödəmə qaydaları tarifdən asılıdır.",
        "support.a.change": "Rezervasiyanın idarə edilməsi bölməsinə keçin, PNR və soyadınızı daxil edin, sonra yeni tarix və ya uçuş seçin.",
        "support.a.payment": "Bəli. Bütün ödənişlər şifrələnir və kart məlumatlarınız serverlərimizdə saxlanılmır.",
        "support.name": "Ad",
        "support.namePlaceholder": "Adınız",
        "support.email": "E-poçt",
        "support.message": "Mesaj",
        "support.messagePlaceholder": "Sizə necə kömək edə bilərik?",
        "support.send": "Mesaj göndər",
        "support.success": "Təşəkkürlər! Mesajınız göndərildi."
    },
    ru: {
        "nav.home": "Главная",
        "nav.flights": "Рейсы",
        "nav.searchFlights": "Поиск рейсов",
        "nav.manageBooking": "Управление бронированием",
        "nav.myTrips": "Мои поездки",
        "nav.about": "О нас",
        "nav.login": "Войти",
        "nav.register": "Регистрация",
        "preloader.text": "Готовим ваше путешествие...",
        "hero.badge": "Ваше путешествие начинается здесь",
        "hero.title": "Открой мир<br>вместе с <span>JetWay</span>.",
        "hero.text": "Найди рейс. Выбери место. Наслаждайся полётом.",
        "search.from": "Откуда",
        "search.to": "Куда",
        "search.date": "Дата вылета",
        "search.passengers": "Пассажиры",
        "search.button": "Найти рейсы",
        "voice.tooltip": "Нажмите и говорите",
        "voice.hint": "Скажите по-английски: \"Baku to Istanbul tomorrow, 2 passengers\"",
        "voice.listening": "Слушаю... говорите",
        "voice.heard": "Услышано: \"{text}\". Проверьте форму и нажмите «Найти рейсы».",
        "voice.notUnderstood": "Не удалось понять: \"{text}\". Попробуйте: \"Baku to Istanbul tomorrow, 2 passengers\"",
        "voice.same": "Услышано: \"{text}\". Пункты отправления и назначения не могут совпадать.",
        "voice.unsupported": "Голосовой поиск не поддерживается в этом браузере. Используйте Chrome или Edge.",
        "voice.blocked": "Доступ к микрофону заблокирован. Разрешите его в браузере и повторите попытку.",
        "voice.noSpeech": "Речь не обнаружена. Попробуйте ещё раз.",
        "voice.error": "Ошибка голосового поиска. Попробуйте ещё раз.",
        "manage.code": "Код бронирования (PNR)",
        "manage.codePlaceholder": "напр. JW4K9P",
        "manage.lastName": "Фамилия",
        "manage.lastNamePlaceholder": "Как в бронировании",
        "manage.button": "Найти бронирование",
        "destinations.title": "Популярные направления",
        "destinations.from": "От",
        "offers.title": "Специальные предложения",
        "offers.one.title": "Экономьте до 20% при раннем бронировании",
        "offers.one.text": "Забронируйте рейс минимум за 30 дней и получите специальный тариф на выбранных направлениях. Действует для всех авиакомпаний-партнёров JetWay.",
        "offers.two.title": "Путешествуйте вместе — платите меньше",
        "offers.two.text": "Бронируете для четырёх и более пассажиров? Пользуйтесь групповыми скидками на самые популярные направления, включая Стамбул, Дубай и Лондон.",
        "common.learnMore": "Подробнее",
        "useful.title": "Полезные ссылки",
        "useful.voice.title": "Голосовой поиск",
        "useful.voice.text": "Просто скажите, куда хотите лететь. JetWay поймёт запрос и заполнит форму поиска за вас.",
        "useful.seat.title": "Выбор места",
        "useful.seat.text": "Выберите любимое место на интерактивной схеме салона и увидите цену каждого места до бронирования.",
        "useful.manage.title": "Управление бронированием",
        "useful.manage.text": "Найдите бронирование по коду, посмотрите детали поездки и управляйте путешествием.",
        "footer.about": "Ищите, сравнивайте и бронируйте рейсы легко. Выбирайте место и путешествуйте уверенно.",
        "footer.company": "Компания",
        "footer.aboutUs": "О нас",
        "footer.contact": "Контакты",
        "footer.support": "Поддержка",
        "footer.help": "Центр помощи",
        "footer.baggage": "Правила провоза багажа",
        "footer.cancellation": "Правила отмены",
        "footer.rights": "© 2026 JetWay. Все права защищены.",
        "footer.privacy": "Политика конфиденциальности",
        "footer.terms": "Условия использования",
        "support.title": "Поддержка JetWay",
        "support.subtitle": "Обычно отвечаем в течение нескольких минут",
        "support.tabHelp": "Быстрая помощь",
        "support.tabMessage": "Написать нам",
        "support.greeting": "Привет! Чем мы можем вам помочь?",
        "support.q.baggage": "Какая норма багажа?",
        "support.q.cancel": "Можно ли отменить бронирование?",
        "support.q.change": "Как изменить рейс?",
        "support.q.payment": "Безопасна ли оплата?",
        "support.a.baggage": "В билет эконом-класса входит одно место багажа до 23 кг и одно место ручной клади до 8 кг. Дополнительный багаж можно добавить в разделе «Управление бронированием».",
        "support.a.cancel": "Да. Откройте «Мои поездки», выберите бронирование и нажмите «Отменить бронирование». Условия возврата зависят от тарифа.",
        "support.a.change": "Перейдите в «Управление бронированием», введите PNR и фамилию, затем выберите новую дату или рейс.",
        "support.a.payment": "Да. Все платежи шифруются, а данные вашей карты не хранятся на наших серверах.",
        "support.name": "Имя",
        "support.namePlaceholder": "Ваше имя",
        "support.email": "Эл. почта",
        "support.message": "Сообщение",
        "support.messagePlaceholder": "Чем мы можем помочь?",
        "support.send": "Отправить сообщение",
        "support.success": "Спасибо! Ваше сообщение отправлено."
    }
};

const languageLabels = {
    az: "Azərbaycan",
    en: "English",
    ru: "Русский"
};

const cityLabels = {
    en: { GYD: "Baku", IST: "Istanbul", DXB: "Dubai", LHR: "London", TBS: "Tbilisi", CDG: "Paris", FCO: "Rome", SVO: "Moscow", JFK: "New York", AYT: "Antalya", BER: "Berlin", ALA: "Almaty", DOH: "Doha" },
    az: { GYD: "Bakı", IST: "İstanbul", DXB: "Dubay", LHR: "London", TBS: "Tbilisi", CDG: "Paris", FCO: "Roma", SVO: "Moskva", JFK: "Nyu-York", AYT: "Antalya", BER: "Berlin", ALA: "Almatı", DOH: "Doha" },
    ru: { GYD: "Баку", IST: "Стамбул", DXB: "Дубай", LHR: "Лондон", TBS: "Тбилиси", CDG: "Париж", FCO: "Рим", SVO: "Москва", JFK: "Нью-Йорк", AYT: "Анталья", BER: "Берлин", ALA: "Алматы", DOH: "Доха" }
};

const countryLabels = {
    en: { IST: "Türkiye", DXB: "UAE", LHR: "UK", TBS: "Georgia", CDG: "France", FCO: "Italy", SVO: "Russia", JFK: "USA", AYT: "Türkiye", BER: "Germany", ALA: "Kazakhstan", DOH: "Qatar" },
    az: { IST: "Türkiyə", DXB: "BƏƏ", LHR: "Böyük Britaniya", TBS: "Gürcüstan", CDG: "Fransa", FCO: "İtaliya", SVO: "Rusiya", JFK: "ABŞ", AYT: "Türkiyə", BER: "Almaniya", ALA: "Qazaxıstan", DOH: "Qətər" },
    ru: { IST: "Турция", DXB: "ОАЭ", LHR: "Великобритания", TBS: "Грузия", CDG: "Франция", FCO: "Италия", SVO: "Россия", JFK: "США", AYT: "Турция", BER: "Германия", ALA: "Казахстан", DOH: "Катар" }
};

const langSwitcher = document.getElementById("langSwitcher");
const langToggle = document.getElementById("langToggle");
const langCurrent = document.getElementById("langCurrent");
const langOptions = document.querySelectorAll(".lang-option");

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

function formatAdults(count) {
    if (currentLang === "az") {
        return count + " Böyük";
    }
    if (currentLang === "ru") {
        return count === 1 ? "1 взрослый" : count + " взрослых";
    }
    return count === 1 ? "1 Adult" : count + " Adults";
}

function translateCities() {
    document.querySelectorAll("#fromCity option, #toCity option").forEach(function (option) {
        option.textContent = cityLabels[currentLang][option.value] + " (" + option.value + ")";
    });
    document.querySelectorAll(".destination-card").forEach(function (card) {
        const code = card.dataset.code;
        card.querySelector("h3").textContent = cityLabels[currentLang][code];
        card.querySelector("p span").textContent = countryLabels[currentLang][code];
    });
    document.querySelectorAll("#passengers option").forEach(function (option) {
        option.textContent = formatAdults(parseInt(option.value, 10));
    });
}

function applyLanguage(lang) {
    currentLang = lang;
    saveLanguage(lang);
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
        element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (element) {
        element.innerHTML = t(element.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    translateCities();
    langCurrent.textContent = languageLabels[lang];
    langOptions.forEach(function (option) {
        option.classList.toggle("active", option.dataset.lang === lang);
    });
}

function toggleLangMenu(event) {
    event.stopPropagation();
    langSwitcher.classList.toggle("open");
}

function closeLangMenu(event) {
    if (!langSwitcher.contains(event.target)) {
        langSwitcher.classList.remove("open");
    }
}

function chooseLanguage(event) {
    applyLanguage(event.currentTarget.dataset.lang);
    langSwitcher.classList.remove("open");
}

langToggle.addEventListener("click", toggleLangMenu);
document.addEventListener("click", closeLangMenu);
langOptions.forEach(function (option) {
    option.addEventListener("click", chooseLanguage);
});

applyLanguage(currentLang);
