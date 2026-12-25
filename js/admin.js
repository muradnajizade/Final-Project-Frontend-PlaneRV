const translations = {
    en: {
        "ad.flights": "Flights",
        "ad.back": "Back to website",
        "ad.admin": "Admin",
        "ad.routes": "Routes",
        "ad.schedules": "Schedules",
        "ad.seats": "Seat inventory",
        "ad.dashboard": "Dashboard",
        "db.days7": "7 days",
        "db.days30": "30 days",
        "db.days90": "90 days",
        "db.sample": "Include sample data",
        "db.revenueTitle": "Revenue over time",
        "db.routesTitle": "Top routes by bookings",
        "db.paxTitle": "Passengers by type",
        "db.recentTitle": "Recent bookings",
        "db.pnr": "PNR",
        "db.travellers": "Travellers",
        "db.created": "Booked",
        "db.total": "Total",
        "db.noBookings": "No bookings in this period.",
        "db.revenue": "Revenue",
        "db.bookings": "Bookings",
        "db.passengers": "Passengers",
        "db.avg": "Average booking",
        "db.vsPrev": "vs previous {n} days",
        "db.activeFlights": "Active flights",
        "db.activeRoutes": "Active routes",
        "db.activeSchedules": "Active schedules",
        "db.ofTotal": "of {n} total",
        "db.noChange": "No change",
        "db.adults": "Adults",
        "db.children": "Children",
        "db.infants": "Infants",
        "db.confirmed": "Confirmed",
        "db.sampleTag": "Sample",
        "se.summary": "Seat summary",
        "se.fees": "Seat fees",
        "se.preferred": "Preferred",
        "se.legroom": "Extra legroom",
        "se.standard": "Standard",
        "se.blocked": "Blocked",
        "se.available": "Available",
        "se.total": "Total seats",
        "se.unblockAll": "Unblock all seats",
        "se.errFee": "Enter a fee of 0 or more.",
        "se.feesSaved": "Seat fees saved.",
        "se.unblocked": "All seats unblocked.",
        "se.hint": "Click a seat to block or unblock it.",
        "se.noFlights": "No flights available.",
        "sc.search": "Search by flight number or city",
        "sc.add": "Add schedule",
        "sc.days": "Days",
        "sc.times": "Times",
        "sc.period": "Valid period",
        "sc.empty": "No schedules found.",
        "sc.unknown": "Deleted flight",
        "sc.d1": "Mon",
        "sc.d2": "Tue",
        "sc.d3": "Wed",
        "sc.d4": "Thu",
        "sc.d5": "Fri",
        "sc.d6": "Sat",
        "sc.d7": "Sun",
        "sc.addTitle": "Add schedule",
        "sc.editTitle": "Edit schedule",
        "sc.dep": "Departure",
        "sc.arr": "Arrival",
        "sc.validFrom": "Valid from",
        "sc.validTo": "Valid to",
        "sc.errFlight": "Select a flight.",
        "sc.errDays": "Choose at least one day.",
        "sc.errTime": "Enter a time.",
        "sc.errSameTime": "Departure and arrival times cannot be the same.",
        "sc.errDate": "Choose a date.",
        "sc.errRange": "End date cannot be before start date.",
        "sc.added": "Schedule added.",
        "sc.updated": "Schedule updated.",
        "sc.deleted": "Schedule deleted.",
        "sc.deleteTitle": "Delete schedule?",
        "sc.deleteText": "The schedule of flight {number} will be removed permanently.",
        "rt.empty": "No routes found.",
        "rt.search": "Search by city or airport code",
        "rt.add": "Add route",
        "rt.distance": "Distance",
        "rt.duration": "Duration",
        "rt.active": "Active",
        "rt.inactive": "Inactive",
        "rt.addTitle": "Add route",
        "rt.editTitle": "Edit route",
        "rt.errDistance": "Enter a distance greater than 0.",
        "rt.errDuration": "Enter a duration greater than 0.",
        "rt.errUsed": "This route already exists.",
        "rt.added": "Route added.",
        "rt.updated": "Route updated.",
        "rt.deleted": "Route deleted.",
        "rt.deleteTitle": "Delete route?",
        "rt.deleteText": "Route {from} → {to} will be removed permanently.",
        "fl.number": "Flight",
        "fl.airline": "Airline",
        "fl.route": "Route",
        "fl.aircraft": "Aircraft",
        "fl.price": "Base price",
        "fl.status": "Status",
        "fl.actions": "Actions",
        "fl.empty": "No flights found.",
        "fl.active": "Active",
        "fl.cancelled": "Cancelled",
        "fl.edit": "Edit",
        "fl.delete": "Delete",
        "fl.search": "Search by flight, airline or city",
        "fl.all": "All statuses",
        "fl.add": "Add flight",
        "fl.addTitle": "Add flight",
        "fl.editTitle": "Edit flight",
        "fl.from": "From",
        "fl.to": "To",
        "ad.cancel": "Cancel",
        "ad.save": "Save",
        "fl.errNumber": "Enter a flight number like JW 101.",
        "fl.errNumberUsed": "This flight number already exists.",
        "fl.errAircraft": "Enter the aircraft model.",
        "fl.errPrice": "Enter a price greater than 0.",
        "fl.errSame": "Origin and destination cannot be the same.",
        "fl.deleteTitle": "Delete flight?",
        "fl.deleteText": "Flight {number} ({from} → {to}) and its schedules will be removed permanently.",
        "fl.added": "Flight added.",
        "fl.updated": "Flight updated.",
        "fl.deleted": "Flight deleted."
    },
    az: {
        "ad.flights": "Reyslər",
        "ad.back": "Sayta qayıt",
        "ad.admin": "Admin",
        "ad.routes": "Marşrutlar",
        "ad.schedules": "Cədvəllər",
        "ad.seats": "Oturacaq inventarı",
        "ad.dashboard": "Panel",
        "db.days7": "7 gün",
        "db.days30": "30 gün",
        "db.days90": "90 gün",
        "db.sample": "Nümunə datanı daxil et",
        "db.revenueTitle": "Zamana görə gəlir",
        "db.routesTitle": "Bronlara görə top marşrutlar",
        "db.paxTitle": "Növlərə görə sərnişinlər",
        "db.recentTitle": "Son bronlar",
        "db.pnr": "PNR",
        "db.travellers": "Sərnişinlər",
        "db.created": "Bron tarixi",
        "db.total": "Cəmi",
        "db.noBookings": "Bu dövrdə bron yoxdur.",
        "db.revenue": "Gəlir",
        "db.bookings": "Bronlar",
        "db.passengers": "Sərnişinlər",
        "db.avg": "Orta bron məbləği",
        "db.vsPrev": "əvvəlki {n} günlə müqayisədə",
        "db.activeFlights": "Aktiv reyslər",
        "db.activeRoutes": "Aktiv marşrutlar",
        "db.activeSchedules": "Aktiv cədvəllər",
        "db.ofTotal": "cəmi {n}-dən",
        "db.noChange": "Dəyişiklik yoxdur",
        "db.adults": "Böyüklər",
        "db.children": "Uşaqlar",
        "db.infants": "Körpələr",
        "db.confirmed": "Təsdiqlənib",
        "db.sampleTag": "Nümunə",
        "se.summary": "Oturacaq xülasəsi",
        "se.fees": "Oturacaq haqqı",
        "se.preferred": "Üstünlük verilən",
        "se.legroom": "Əlavə ayaq yeri",
        "se.standard": "Standart",
        "se.blocked": "Bloklanıb",
        "se.available": "Boş",
        "se.total": "Cəmi oturacaq",
        "se.unblockAll": "Bütün oturacaqları blokdan çıxar",
        "se.errFee": "0 və ya daha böyük haqq daxil edin.",
        "se.feesSaved": "Oturacaq haqları yadda saxlanıldı.",
        "se.unblocked": "Bütün oturacaqlar blokdan çıxarıldı.",
        "se.hint": "Oturacağı bloklamaq və ya blokdan çıxarmaq üçün üzərinə klikləyin.",
        "se.noFlights": "Reys yoxdur.",
        "sc.search": "Reys nömrəsi və ya şəhər üzrə axtar",
        "sc.add": "Cədvəl əlavə et",
        "sc.days": "Günlər",
        "sc.times": "Saatlar",
        "sc.period": "Qüvvədə olma müddəti",
        "sc.empty": "Cədvəl tapılmadı.",
        "sc.unknown": "Silinmiş reys",
        "sc.d1": "B.e",
        "sc.d2": "Ç.a",
        "sc.d3": "Çər",
        "sc.d4": "C.a",
        "sc.d5": "Cümə",
        "sc.d6": "Şən",
        "sc.d7": "Baz",
        "sc.addTitle": "Cədvəl əlavə et",
        "sc.editTitle": "Cədvəli redaktə et",
        "sc.dep": "Yola düşmə",
        "sc.arr": "Gəliş",
        "sc.validFrom": "Başlanğıc tarixi",
        "sc.validTo": "Bitmə tarixi",
        "sc.errFlight": "Reys seçin.",
        "sc.errDays": "Ən azı bir gün seçin.",
        "sc.errTime": "Saatı daxil edin.",
        "sc.errSameTime": "Yola düşmə və gəliş saatı eyni ola bilməz.",
        "sc.errDate": "Tarix seçin.",
        "sc.errRange": "Bitmə tarixi başlanğıc tarixindən əvvəl ola bilməz.",
        "sc.added": "Cədvəl əlavə edildi.",
        "sc.updated": "Cədvəl yeniləndi.",
        "sc.deleted": "Cədvəl silindi.",
        "sc.deleteTitle": "Cədvəl silinsin?",
        "sc.deleteText": "{number} reysinin cədvəli həmişəlik silinəcək.",
        "rt.empty": "Marşrut tapılmadı.",
        "rt.search": "Şəhər və ya hava limanı kodu ilə axtar",
        "rt.add": "Marşrut əlavə et",
        "rt.distance": "Məsafə",
        "rt.duration": "Müddət",
        "rt.active": "Aktiv",
        "rt.inactive": "Passiv",
        "rt.addTitle": "Marşrut əlavə et",
        "rt.editTitle": "Marşrutu redaktə et",
        "rt.errDistance": "0-dan böyük məsafə daxil edin.",
        "rt.errDuration": "0-dan böyük müddət daxil edin.",
        "rt.errUsed": "Bu marşrut artıq mövcuddur.",
        "rt.added": "Marşrut əlavə edildi.",
        "rt.updated": "Marşrut yeniləndi.",
        "rt.deleted": "Marşrut silindi.",
        "rt.deleteTitle": "Marşrut silinsin?",
        "rt.deleteText": "Marşrut {from} → {to} həmişəlik silinəcək.",
        "fl.number": "Reys",
        "fl.airline": "Aviaşirkət",
        "fl.route": "Marşrut",
        "fl.aircraft": "Təyyarə",
        "fl.price": "Baza qiyməti",
        "fl.status": "Status",
        "fl.actions": "Əməliyyatlar",
        "fl.empty": "Reys tapılmadı.",
        "fl.active": "Aktiv",
        "fl.cancelled": "Ləğv edilib",
        "fl.edit": "Redaktə et",
        "fl.delete": "Sil",
        "fl.search": "Reys, aviaşirkət və ya şəhər üzrə axtar",
        "fl.all": "Bütün statuslar",
        "fl.add": "Reys əlavə et",
        "fl.addTitle": "Reys əlavə et",
        "fl.editTitle": "Reysi redaktə et",
        "fl.from": "Haradan",
        "fl.to": "Hara",
        "ad.cancel": "Ləğv et",
        "ad.save": "Yadda saxla",
        "fl.errNumber": "Reys nömrəsini JW 101 formatında daxil edin.",
        "fl.errNumberUsed": "Bu reys nömrəsi artıq mövcuddur.",
        "fl.errAircraft": "Təyyarə modelini daxil edin.",
        "fl.errPrice": "0-dan böyük qiymət daxil edin.",
        "fl.errSame": "Haradan və Hara eyni ola bilməz.",
        "fl.deleteTitle": "Reys silinsin?",
        "fl.deleteText": "Reys {number} ({from} → {to}) və onun cədvəlləri həmişəlik silinəcək.",
        "fl.added": "Reys əlavə edildi.",
        "fl.updated": "Reys yeniləndi.",
        "fl.deleted": "Reys silindi."
    },
    ru: {
        "ad.flights": "Рейсы",
        "ad.back": "Назад на сайт",
        "ad.admin": "Админ",
        "ad.routes": "Маршруты",
        "ad.schedules": "Расписание",
        "ad.seats": "Инвентарь мест",
        "ad.dashboard": "Панель",
        "db.days7": "7 дней",
        "db.days30": "30 дней",
        "db.days90": "90 дней",
        "db.sample": "Включить пример данных",
        "db.revenueTitle": "Выручка по времени",
        "db.routesTitle": "Топ маршрутов по бронированиям",
        "db.paxTitle": "Пассажиры по типам",
        "db.recentTitle": "Последние бронирования",
        "db.pnr": "PNR",
        "db.travellers": "Пассажиры",
        "db.created": "Дата брони",
        "db.total": "Итого",
        "db.noBookings": "Нет бронирований за этот период.",
        "db.revenue": "Выручка",
        "db.bookings": "Бронирования",
        "db.passengers": "Пассажиры",
        "db.avg": "Средний чек",
        "db.vsPrev": "по сравнению с пред. {n} дн.",
        "db.activeFlights": "Активные рейсы",
        "db.activeRoutes": "Активные маршруты",
        "db.activeSchedules": "Активные расписания",
        "db.ofTotal": "из {n} всего",
        "db.noChange": "Без изменений",
        "db.adults": "Взрослые",
        "db.children": "Дети",
        "db.infants": "Младенцы",
        "db.confirmed": "Подтверждено",
        "db.sampleTag": "Пример",
        "se.summary": "Сводка по местам",
        "se.fees": "Плата за места",
        "se.preferred": "Предпочтительные",
        "se.legroom": "Больше места для ног",
        "se.standard": "Стандартные",
        "se.blocked": "Заблокировано",
        "se.available": "Свободно",
        "se.total": "Всего мест",
        "se.unblockAll": "Разблокировать все места",
        "se.errFee": "Введите плату 0 или больше.",
        "se.feesSaved": "Плата за места сохранена.",
        "se.unblocked": "Все места разблокированы.",
        "se.hint": "Нажмите на место, чтобы заблокировать или разблокировать его.",
        "se.noFlights": "Нет рейсов.",
        "sc.search": "Поиск по номеру рейса или городу",
        "sc.add": "Добавить расписание",
        "sc.days": "Дни",
        "sc.times": "Время",
        "sc.period": "Срок действия",
        "sc.empty": "Расписания не найдены.",
        "sc.unknown": "Удалённый рейс",
        "sc.d1": "Пн",
        "sc.d2": "Вт",
        "sc.d3": "Ср",
        "sc.d4": "Чт",
        "sc.d5": "Пт",
        "sc.d6": "Сб",
        "sc.d7": "Вс",
        "sc.addTitle": "Добавить расписание",
        "sc.editTitle": "Изменить расписание",
        "sc.dep": "Вылет",
        "sc.arr": "Прилёт",
        "sc.validFrom": "Действует с",
        "sc.validTo": "Действует до",
        "sc.errFlight": "Выберите рейс.",
        "sc.errDays": "Выберите хотя бы один день.",
        "sc.errTime": "Введите время.",
        "sc.errSameTime": "Время вылета и прилёта не может совпадать.",
        "sc.errDate": "Выберите дату.",
        "sc.errRange": "Дата окончания не может быть раньше даты начала.",
        "sc.added": "Расписание добавлено.",
        "sc.updated": "Расписание обновлено.",
        "sc.deleted": "Расписание удалено.",
        "sc.deleteTitle": "Удалить расписание?",
        "sc.deleteText": "Расписание рейса {number} будет удалено безвозвратно.",
        "rt.empty": "Маршруты не найдены.",
        "rt.search": "Поиск по городу или коду аэропорта",
        "rt.add": "Добавить маршрут",
        "rt.distance": "Расстояние",
        "rt.duration": "Время в пути",
        "rt.active": "Активен",
        "rt.inactive": "Неактивен",
        "rt.addTitle": "Добавить маршрут",
        "rt.editTitle": "Изменить маршрут",
        "rt.errDistance": "Введите расстояние больше 0.",
        "rt.errDuration": "Введите время больше 0.",
        "rt.errUsed": "Такой маршрут уже существует.",
        "rt.added": "Маршрут добавлен.",
        "rt.updated": "Маршрут обновлён.",
        "rt.deleted": "Маршрут удалён.",
        "rt.deleteTitle": "Удалить маршрут?",
        "rt.deleteText": "Маршрут {from} → {to} будет удалён безвозвратно.",
        "fl.number": "Рейс",
        "fl.airline": "Авиакомпания",
        "fl.route": "Маршрут",
        "fl.aircraft": "Самолёт",
        "fl.price": "Базовая цена",
        "fl.status": "Статус",
        "fl.actions": "Действия",
        "fl.empty": "Рейсы не найдены.",
        "fl.active": "Активен",
        "fl.cancelled": "Отменён",
        "fl.edit": "Изменить",
        "fl.delete": "Удалить",
        "fl.search": "Поиск по рейсу, авиакомпании или городу",
        "fl.all": "Все статусы",
        "fl.add": "Добавить рейс",
        "fl.addTitle": "Добавить рейс",
        "fl.editTitle": "Изменить рейс",
        "fl.from": "Откуда",
        "fl.to": "Куда",
        "ad.cancel": "Отмена",
        "ad.save": "Сохранить",
        "fl.errNumber": "Введите номер рейса, например JW 101.",
        "fl.errNumberUsed": "Такой номер рейса уже существует.",
        "fl.errAircraft": "Введите модель самолёта.",
        "fl.errPrice": "Введите цену больше 0.",
        "fl.errSame": "Пункты вылета и прилёта не могут совпадать.",
        "fl.deleteTitle": "Удалить рейс?",
        "fl.deleteText": "Рейс {number} ({from} → {to}) и его расписания будут удалены безвозвратно.",
        "fl.added": "Рейс добавлен.",
        "fl.updated": "Рейс обновлён.",
        "fl.deleted": "Рейс удалён."
    }
};

const cityLabels = {
    en: { GYD: "Baku", IST: "Istanbul", DXB: "Dubai", LHR: "London", TBS: "Tbilisi", CDG: "Paris", FCO: "Rome", SVO: "Moscow", JFK: "New York", AYT: "Antalya", BER: "Berlin", ALA: "Almaty", DOH: "Doha" },
    az: { GYD: "Bakı", IST: "İstanbul", DXB: "Dubay", LHR: "London", TBS: "Tbilisi", CDG: "Paris", FCO: "Roma", SVO: "Moskva", JFK: "Nyu-York", AYT: "Antalya", BER: "Berlin", ALA: "Almatı", DOH: "Doha" },
    ru: { GYD: "Баку", IST: "Стамбул", DXB: "Дубай", LHR: "Лондон", TBS: "Тбилиси", CDG: "Париж", FCO: "Рим", SVO: "Москва", JFK: "Нью-Йорк", AYT: "Анталья", BER: "Берлин", ALA: "Алматы", DOH: "Доха" }
};

const languageLabels = { en: "English", az: "Azərbaycan", ru: "Русский" };

const flightRows = document.getElementById("flightRows");
const flightEmpty = document.getElementById("flightEmpty");
const routeRows = document.getElementById("routeRows");
const routeEmpty = document.getElementById("routeEmpty");
const routeSearch = document.getElementById("routeSearch");
const routeFilter = document.getElementById("routeFilter");
const addRouteBtn = document.getElementById("addRouteBtn");
const routeModal = document.getElementById("routeModal");
const routeModalTitle = document.getElementById("routeModalTitle");
const routeForm = document.getElementById("routeForm");
const closeRouteModalBtn = document.getElementById("closeRouteModal");
const cancelRouteModalBtn = document.getElementById("cancelRouteModal");
const rFrom = document.getElementById("rFrom");
const rTo = document.getElementById("rTo");
const rDistance = document.getElementById("rDistance");
const rDuration = document.getElementById("rDuration");
const rStatus = document.getElementById("rStatus");
const scheduleRows = document.getElementById("scheduleRows");
const scheduleEmpty = document.getElementById("scheduleEmpty");
const scheduleSearch = document.getElementById("scheduleSearch");
const scheduleFilter = document.getElementById("scheduleFilter");
const addScheduleBtn = document.getElementById("addScheduleBtn");
const scheduleModal = document.getElementById("scheduleModal");
const scheduleModalTitle = document.getElementById("scheduleModalTitle");
const scheduleForm = document.getElementById("scheduleForm");
const closeScheduleModalBtn = document.getElementById("closeScheduleModal");
const cancelScheduleModalBtn = document.getElementById("cancelScheduleModal");
const sFlight = document.getElementById("sFlight");
const sDays = document.getElementById("sDays");
const sDep = document.getElementById("sDep");
const sArr = document.getElementById("sArr");
const sFrom = document.getElementById("sFrom");
const sTo = document.getElementById("sTo");
const sStatus = document.getElementById("sStatus");
const seatFlight = document.getElementById("seatFlight");
const seatMap = document.getElementById("seatMap");
const seatLegend = document.getElementById("seatLegend");
const seatSummary = document.getElementById("seatSummary");
const feeForm = document.getElementById("feeForm");
const feePreferred = document.getElementById("feePreferred");
const feeLegroom = document.getElementById("feeLegroom");
const unblockAllBtn = document.getElementById("unblockAllBtn");
const dashKpis = document.getElementById("dashKpis");
const revenueChart = document.getElementById("revenueChart");
const routeChart = document.getElementById("routeChart");
const paxChart = document.getElementById("paxChart");
const recentRows = document.getElementById("recentRows");
const recentEmpty = document.getElementById("recentEmpty");
const dashTip = document.getElementById("dashTip");
const sampleToggle = document.getElementById("sampleToggle");
const rangeButtons = document.querySelectorAll(".ad-range-btn");
const flightSearch = document.getElementById("flightSearch");
const flightFilter = document.getElementById("flightFilter");
const addFlightBtn = document.getElementById("addFlightBtn");
const flightModal = document.getElementById("flightModal");
const flightModalTitle = document.getElementById("flightModalTitle");
const flightForm = document.getElementById("flightForm");
const closeFlightModalBtn = document.getElementById("closeFlightModal");
const cancelFlightModalBtn = document.getElementById("cancelFlightModal");
const fNumber = document.getElementById("fNumber");
const fAirline = document.getElementById("fAirline");
const fFrom = document.getElementById("fFrom");
const fTo = document.getElementById("fTo");
const fAircraft = document.getElementById("fAircraft");
const fPrice = document.getElementById("fPrice");
const fStatus = document.getElementById("fStatus");
const menuItems = document.querySelectorAll(".ad-menu-item");
const adTitle = document.getElementById("adTitle");
const adPanels = document.querySelectorAll(".ad-panel");
const adSidebar = document.getElementById("adSidebar");
const adBackdrop = document.getElementById("adBackdrop");
const adBurger = document.getElementById("adBurger");
const adToast = document.getElementById("adToast");
const deleteModal = document.getElementById("deleteModal");
const deleteTitle = document.getElementById("deleteTitle");
const deleteText = document.getElementById("deleteText");
const cancelDeleteBtn = document.getElementById("cancelDelete");
const confirmDeleteBtn = document.getElementById("confirmDelete");

let toastTimer = null;
let editingId = null;
let editingRouteId = null;
let editingScheduleId = null;
let deletingId = null;
let deletingKind = "flight";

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
    renderCityOptions();
    renderFlights();
    renderRoutes();
    renderSchedules();
    renderSeats();
    renderDashboard();
    if (!flightModal.classList.contains("hidden")) {
        flightModalTitle.textContent = t(editingId === null ? "fl.addTitle" : "fl.editTitle");
        refreshErrors();
    }
    if (!scheduleModal.classList.contains("hidden")) {
        scheduleModalTitle.textContent = t(editingScheduleId === null ? "sc.addTitle" : "sc.editTitle");
        fillFlightOptions(Number(sFlight.value));
        refreshErrors();
    }
    if (!routeModal.classList.contains("hidden")) {
        routeModalTitle.textContent = t(editingRouteId === null ? "rt.addTitle" : "rt.editTitle");
        refreshErrors();
    }
    if (!deleteModal.classList.contains("hidden")) {
        fillDeleteText();
    }
}

const defaultFlights = [
    { id: 1, number: "JW 101", airline: "JetWay Air", from: "GYD", to: "IST", aircraft: "Airbus A320", price: 150, status: "active" },
    { id: 2, number: "JW 102", airline: "JetWay Air", from: "IST", to: "GYD", aircraft: "Airbus A320", price: 150, status: "active" },
    { id: 3, number: "CW 305", airline: "Caspian Wings", from: "GYD", to: "TBS", aircraft: "Embraer E190", price: 95, status: "active" },
    { id: 4, number: "GS 212", airline: "Gulf Stream Air", from: "GYD", to: "DXB", aircraft: "Boeing 737-800", price: 330, status: "active" },
    { id: 5, number: "SR 410", airline: "Silk Road Airways", from: "GYD", to: "ALA", aircraft: "Airbus A321", price: 260, status: "cancelled" },
    { id: 6, number: "AJ 520", airline: "Anatolia Jet", from: "GYD", to: "AYT", aircraft: "Boeing 737-700", price: 210, status: "active" },
    { id: 7, number: "JW 640", airline: "JetWay Air", from: "GYD", to: "LHR", aircraft: "Boeing 787-8", price: 520, status: "active" },
    { id: 8, number: "GS 733", airline: "Gulf Stream Air", from: "GYD", to: "DOH", aircraft: "Airbus A330", price: 380, status: "active" }
];

let flights = loadFlights();

function loadFlights() {
    try {
        const saved = JSON.parse(localStorage.getItem("jetwayAdminFlights"));
        if (Array.isArray(saved)) {
            return saved;
        }
    } catch (error) {
        return defaultFlights.slice();
    }
    return defaultFlights.slice();
}

function saveFlights() {
    try {
        localStorage.setItem("jetwayAdminFlights", JSON.stringify(flights));
    } catch (error) {
        return;
    }
}

function getVisibleFlights() {
    const labels = cityLabels[currentLang];
    const query = flightSearch.value.trim().toLowerCase();
    const status = flightFilter.value;
    return flights.filter(function (flight) {
        if (status !== "all" && flight.status !== status) {
            return false;
        }
        const text = [flight.number, flight.airline, flight.from, flight.to, labels[flight.from], labels[flight.to]].join(" ").toLowerCase();
        return text.indexOf(query) !== -1;
    });
}

const defaultRoutes = [
    { id: 1, from: "GYD", to: "IST", distance: 1830, duration: 185, status: "active" },
    { id: 2, from: "IST", to: "GYD", distance: 1830, duration: 190, status: "active" },
    { id: 3, from: "GYD", to: "TBS", distance: 480, duration: 60, status: "active" },
    { id: 4, from: "GYD", to: "DXB", distance: 2350, duration: 230, status: "active" },
    { id: 5, from: "GYD", to: "ALA", distance: 2960, duration: 285, status: "inactive" },
    { id: 6, from: "GYD", to: "AYT", distance: 2120, duration: 215, status: "active" },
    { id: 7, from: "GYD", to: "LHR", distance: 4120, duration: 390, status: "active" },
    { id: 8, from: "GYD", to: "DOH", distance: 2260, duration: 225, status: "active" }
];

let routes = loadRoutes();

function loadRoutes() {
    try {
        const saved = JSON.parse(localStorage.getItem("jetwayAdminRoutes"));
        if (Array.isArray(saved)) {
            return saved;
        }
    } catch (error) {
        return defaultRoutes.slice();
    }
    return defaultRoutes.slice();
}

function saveRoutes() {
    try {
        localStorage.setItem("jetwayAdminRoutes", JSON.stringify(routes));
    } catch (error) {
        return;
    }
}

function formatDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const rest = String(minutes % 60).padStart(2, "0");
    return hours + "h " + rest + "m";
}

function formatDistance(km) {
    return Number(km).toLocaleString("en-US") + " km";
}

function getVisibleRoutes() {
    const labels = cityLabels[currentLang];
    const query = routeSearch.value.trim().toLowerCase();
    const status = routeFilter.value;
    return routes.filter(function (route) {
        if (status !== "all" && route.status !== status) {
            return false;
        }
        const text = [route.from, route.to, labels[route.from], labels[route.to]].join(" ").toLowerCase();
        return text.indexOf(query) !== -1;
    });
}

function renderRoutes() {
    const labels = cityLabels[currentLang];
    const visible = getVisibleRoutes();
    routeRows.innerHTML = "";
    visible.forEach(function (route) {
        const row = document.createElement("tr");
        row.innerHTML =
            '<td><div class="ad-route"><span>' + labels[route.from] + ' <small>' + route.from + '</small></span><i class="fa-solid fa-arrow-right"></i><span>' + labels[route.to] + ' <small>' + route.to + "</small></span></div></td>" +
            '<td class="ad-strong">' + formatDistance(route.distance) + "</td>" +
            "<td>" + formatDuration(route.duration) + "</td>" +
            '<td><span class="ad-chip ' + (route.status === "active" ? "active" : "cancelled") + '">' + t("rt." + route.status) + "</span></td>" +
            '<td><div class="ad-actions">' +
                '<button type="button" class="ad-icon-btn" data-edit-route="' + route.id + '" title="' + t("fl.edit") + '"><i class="fa-solid fa-pen"></i></button>' +
                '<button type="button" class="ad-icon-btn danger" data-delete-route="' + route.id + '" title="' + t("fl.delete") + '"><i class="fa-solid fa-trash"></i></button>' +
            "</div></td>";
        routeRows.appendChild(row);
    });
    routeEmpty.classList.toggle("hidden", visible.length > 0);
}

const defaultSchedules = [
    { id: 1, flightId: 1, days: [1, 2, 3, 4, 5, 6, 7], dep: "09:15", arr: "11:40", validFrom: "2026-01-01", validTo: "2026-12-31", status: "active" },
    { id: 2, flightId: 2, days: [1, 2, 3, 4, 5, 6, 7], dep: "13:00", arr: "15:30", validFrom: "2026-01-01", validTo: "2026-12-31", status: "active" },
    { id: 3, flightId: 3, days: [1, 3, 5, 7], dep: "08:00", arr: "09:05", validFrom: "2026-01-01", validTo: "2026-12-31", status: "active" },
    { id: 4, flightId: 4, days: [2, 4, 6], dep: "03:10", arr: "06:55", validFrom: "2026-01-01", validTo: "2026-12-31", status: "active" },
    { id: 5, flightId: 5, days: [5], dep: "21:45", arr: "02:30", validFrom: "2026-03-01", validTo: "2026-10-31", status: "inactive" },
    { id: 6, flightId: 6, days: [1, 4, 6, 7], dep: "07:20", arr: "10:55", validFrom: "2026-05-01", validTo: "2026-10-15", status: "active" },
    { id: 7, flightId: 7, days: [3, 6], dep: "02:15", arr: "06:45", validFrom: "2026-01-01", validTo: "2026-12-31", status: "active" }
];

let schedules = loadSchedules();

function loadSchedules() {
    try {
        const saved = JSON.parse(localStorage.getItem("jetwayAdminSchedules"));
        if (Array.isArray(saved)) {
            return saved;
        }
    } catch (error) {
        return defaultSchedules.slice();
    }
    return defaultSchedules.slice();
}

function saveSchedules() {
    try {
        localStorage.setItem("jetwayAdminSchedules", JSON.stringify(schedules));
    } catch (error) {
        return;
    }
}

function formatShortDate(value) {
    const parts = value.split("-");
    return parts[2] + "." + parts[1] + "." + parts[0];
}

function findFlight(id) {
    return flights.find(function (flight) { return flight.id === id; });
}

function getVisibleSchedules() {
    const labels = cityLabels[currentLang];
    const query = scheduleSearch.value.trim().toLowerCase();
    const status = scheduleFilter.value;
    return schedules.filter(function (schedule) {
        if (status !== "all" && schedule.status !== status) {
            return false;
        }
        const flight = findFlight(schedule.flightId);
        const text = flight ? [flight.number, flight.from, flight.to, labels[flight.from], labels[flight.to]].join(" ").toLowerCase() : "";
        return text.indexOf(query) !== -1;
    });
}

function renderDays(days) {
    let html = '<div class="ad-days">';
    for (let day = 1; day <= 7; day++) {
        html += '<span class="ad-day' + (days.indexOf(day) !== -1 ? " on" : "") + '">' + t("sc.d" + day) + "</span>";
    }
    return html + "</div>";
}

function renderSchedules() {
    const labels = cityLabels[currentLang];
    const visible = getVisibleSchedules();
    scheduleRows.innerHTML = "";
    visible.forEach(function (schedule) {
        const flight = findFlight(schedule.flightId);
        const number = flight ? flight.number : t("sc.unknown");
        const route = flight ? labels[flight.from] + ' <i class="fa-solid fa-arrow-right"></i> ' + labels[flight.to] : "-";
        const row = document.createElement("tr");
        row.innerHTML =
            '<td class="ad-strong">' + number + "</td>" +
            '<td><div class="ad-route"><span>' + route + "</span></div></td>" +
            "<td>" + renderDays(schedule.days) + "</td>" +
            '<td><div class="ad-time"><span>' + schedule.dep + '</span><i class="fa-solid fa-arrow-right"></i><span>' + schedule.arr + "</span></div></td>" +
            '<td class="ad-muted">' + formatShortDate(schedule.validFrom) + " – " + formatShortDate(schedule.validTo) + "</td>" +
            '<td><span class="ad-chip ' + (schedule.status === "active" ? "active" : "cancelled") + '">' + t("rt." + schedule.status) + "</span></td>" +
            '<td><div class="ad-actions">' +
                '<button type="button" class="ad-icon-btn" data-edit-schedule="' + schedule.id + '" title="' + t("fl.edit") + '"><i class="fa-solid fa-pen"></i></button>' +
                '<button type="button" class="ad-icon-btn danger" data-delete-schedule="' + schedule.id + '" title="' + t("fl.delete") + '"><i class="fa-solid fa-trash"></i></button>' +
            "</div></td>";
        scheduleRows.appendChild(row);
    });
    scheduleEmpty.classList.toggle("hidden", visible.length > 0);
}

const seatColumns = ["A", "B", "C", "D", "E", "F"];
const seatRows = 28;
const exitSeatRows = [12, 13];
const preferredSeatRows = [1, 2, 3];
const defaultSeatFees = { preferred: 10, legroom: 20 };

let seatData = loadSeatData();
let seatFlightId = 0;

function loadSeatData() {
    try {
        const saved = JSON.parse(localStorage.getItem("jetwayAdminSeats"));
        if (saved && typeof saved === "object" && !Array.isArray(saved)) {
            return saved;
        }
    } catch (error) {
        return {};
    }
    return {};
}

function saveSeatData() {
    try {
        localStorage.setItem("jetwayAdminSeats", JSON.stringify(seatData));
    } catch (error) {
        return;
    }
}

function getSeatEntry(flightId) {
    if (!seatData[flightId]) {
        seatData[flightId] = { blocked: [], fees: { preferred: defaultSeatFees.preferred, legroom: defaultSeatFees.legroom } };
    }
    return seatData[flightId];
}

function getSeatKind(row) {
    if (exitSeatRows.indexOf(row) !== -1) {
        return "legroom";
    }
    if (preferredSeatRows.indexOf(row) !== -1) {
        return "preferred";
    }
    return "standard";
}

function fillSeatFlightOptions() {
    const labels = cityLabels[currentLang];
    const previous = seatFlightId;
    seatFlight.innerHTML = "";
    flights.forEach(function (flight) {
        const option = document.createElement("option");
        option.value = flight.id;
        option.textContent = flight.number + " · " + labels[flight.from] + " → " + labels[flight.to];
        seatFlight.appendChild(option);
    });
    if (flights.length === 0) {
        seatFlightId = 0;
        return;
    }
    seatFlightId = previous && findFlight(previous) ? previous : flights[0].id;
    seatFlight.value = seatFlightId;
}

function renderSeatLegend(entry) {
    seatLegend.innerHTML =
        '<li><span class="ad-legend-box standard"></span>' + t("se.standard") + "</li>" +
        '<li><span class="ad-legend-box preferred"></span>' + t("se.preferred") + " · +₼" + entry.fees.preferred + "</li>" +
        '<li><span class="ad-legend-box legroom"></span>' + t("se.legroom") + " · +₼" + entry.fees.legroom + "</li>" +
        '<li><span class="ad-legend-box blocked"></span>' + t("se.blocked") + "</li>";
}

function renderSeatSummary(entry) {
    const total = seatRows * seatColumns.length;
    const blocked = entry.blocked.length;
    const counts = { standard: 0, preferred: 0, legroom: 0 };
    for (let row = 1; row <= seatRows; row++) {
        counts[getSeatKind(row)] += seatColumns.length;
    }
    seatSummary.innerHTML =
        '<div class="ad-stat"><span>' + t("se.total") + "</span><strong>" + total + "</strong></div>" +
        '<div class="ad-stat"><span>' + t("se.available") + "</span><strong>" + (total - blocked) + "</strong></div>" +
        '<div class="ad-stat"><span>' + t("se.blocked") + '</span><strong class="red">' + blocked + "</strong></div>" +
        '<div class="ad-stat"><span>' + t("se.standard") + "</span><strong>" + counts.standard + "</strong></div>" +
        '<div class="ad-stat"><span>' + t("se.preferred") + "</span><strong>" + counts.preferred + "</strong></div>" +
        '<div class="ad-stat"><span>' + t("se.legroom") + "</span><strong>" + counts.legroom + "</strong></div>";
}

function renderSeatMap(entry) {
    let html = '<p class="ad-seat-hint">' + t("se.hint") + "</p><div class=\"ad-seat-head\"><span></span>";
    seatColumns.forEach(function (letter, index) {
        html += (index === 3 ? '<span class="ad-aisle"></span>' : "") + "<span>" + letter + "</span>";
    });
    html += "</div>";
    for (let row = 1; row <= seatRows; row++) {
        const kind = getSeatKind(row);
        html += '<div class="ad-seat-row ' + kind + '"><span class="ad-row-no">' + row + "</span>";
        seatColumns.forEach(function (letter, index) {
            const id = row + letter;
            const blocked = entry.blocked.indexOf(id) !== -1;
            html += (index === 3 ? '<span class="ad-aisle"></span>' : "") +
                '<button type="button" class="ad-seat ' + kind + (blocked ? " blocked" : "") + '" data-seat="' + id + '" title="' + id + '">' + letter + "</button>";
        });
        html += "</div>";
    }
    seatMap.innerHTML = html;
}

function renderSeats() {
    setFeeError("preferred", "");
    setFeeError("legroom", "");
    fillSeatFlightOptions();
    if (!seatFlightId) {
        seatMap.innerHTML = '<p class="ad-seat-hint">' + t("se.noFlights") + "</p>";
        seatSummary.innerHTML = "";
        seatLegend.innerHTML = "";
        return;
    }
    const entry = getSeatEntry(seatFlightId);
    feePreferred.value = entry.fees.preferred;
    feeLegroom.value = entry.fees.legroom;
    renderSeatLegend(entry);
    renderSeatSummary(entry);
    renderSeatMap(entry);
}

function chooseSeatFlight() {
    seatFlightId = Number(seatFlight.value);
    renderSeats();
}

function toggleSeat(event) {
    const button = event.target.closest("[data-seat]");
    if (!button || !seatFlightId) {
        return;
    }
    const entry = getSeatEntry(seatFlightId);
    const id = button.dataset.seat;
    const index = entry.blocked.indexOf(id);
    if (index === -1) {
        entry.blocked.push(id);
    } else {
        entry.blocked.splice(index, 1);
    }
    saveSeatData();
    button.classList.toggle("blocked", index === -1);
    renderSeatSummary(entry);
}

const dayMs = 24 * 60 * 60 * 1000;
const sampleRoutes = [
    { to: "IST", number: "JW 101", price: 150, weight: 28 },
    { to: "DXB", number: "GS 212", price: 330, weight: 18 },
    { to: "TBS", number: "CW 305", price: 95, weight: 14 },
    { to: "LHR", number: "JW 640", price: 520, weight: 12 },
    { to: "AYT", number: "AJ 520", price: 210, weight: 10 },
    { to: "DOH", number: "GS 733", price: 380, weight: 8 },
    { to: "ALA", number: "SR 410", price: 260, weight: 5 }
];

let dashDays = 30;

function createSeeded(seed) {
    let value = seed;
    return function () {
        value = (value * 1664525 + 1013904223) % 4294967296;
        return value / 4294967296;
    };
}

function pickWeighted(random) {
    const total = sampleRoutes.reduce(function (sum, route) { return sum + route.weight; }, 0);
    let point = random() * total;
    for (let i = 0; i < sampleRoutes.length; i++) {
        point -= sampleRoutes[i].weight;
        if (point <= 0) {
            return sampleRoutes[i];
        }
    }
    return sampleRoutes[0];
}

function buildSampleBookings() {
    const random = createSeeded(20261225);
    const list = [];
    const now = Date.now();
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    for (let back = 190; back >= 0; back--) {
        const perDay = Math.floor(random() * (2 + (190 - back) / 70)) + (random() < 0.5 ? 1 : 0);
        for (let i = 0; i < perDay; i++) {
            const route = pickWeighted(random);
            const adults = 1 + Math.floor(random() * 3);
            const children = random() < 0.25 ? 1 : 0;
            const infants = random() < 0.1 ? 1 : 0;
            const seatFee = Math.floor(random() * 7) * 10;
            const fare = adults * route.price + children * route.price * 0.75 + infants * route.price * 0.1;
            let pnr = "";
            for (let k = 0; k < 6; k++) {
                pnr += letters[Math.floor(random() * letters.length)];
            }
            const created = new Date(now - back * dayMs - Math.floor(random() * dayMs));
            const departure = new Date(created.getTime() + (3 + Math.floor(random() * 40)) * dayMs);
            list.push({
                pnr: pnr,
                createdAt: created.toISOString(),
                status: "confirmed",
                sample: true,
                flight: { number: route.number, airline: "JetWay Air", from: "GYD", to: route.to, date: departure.toISOString().slice(0, 10), dep: "09:00", arr: "12:00", stops: 0 },
                counts: { adults: adults, children: children, infants: infants },
                fares: { total: Math.round(fare + seatFee) }
            });
        }
    }
    return list;
}

function loadSampleBookings() {
    try {
        const saved = JSON.parse(localStorage.getItem("jetwayAdminSampleBookings"));
        if (Array.isArray(saved) && saved.length > 0) {
            return saved;
        }
    } catch (error) {
        return buildSampleBookings();
    }
    const built = buildSampleBookings();
    try {
        localStorage.setItem("jetwayAdminSampleBookings", JSON.stringify(built));
    } catch (error) {
        return built;
    }
    return built;
}

function loadRealBookings() {
    try {
        const saved = JSON.parse(localStorage.getItem("jetwayBookings"));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function getDashBookings() {
    const list = loadRealBookings();
    return sampleToggle.checked ? list.concat(loadSampleBookings()) : list;
}

function getPeriodBookings(list, days, offset) {
    const end = Date.now() - offset * days * dayMs;
    const start = end - days * dayMs;
    return list.filter(function (booking) {
        const time = new Date(booking.createdAt).getTime();
        return time > start && time <= end;
    });
}

function formatMoney(value) {
    return "₼ " + Math.round(value).toLocaleString("en-US");
}

function countTravellers(booking) {
    return booking.counts.adults + booking.counts.children + booking.counts.infants;
}

function summarize(list) {
    const revenue = list.reduce(function (sum, booking) { return sum + booking.fares.total; }, 0);
    const travellers = list.reduce(function (sum, booking) { return sum + countTravellers(booking); }, 0);
    return { revenue: revenue, bookings: list.length, travellers: travellers, average: list.length ? revenue / list.length : 0 };
}

function formatDelta(current, previous) {
    if (!previous) {
        return '<span class="ad-delta flat">-</span>';
    }
    const change = (current - previous) / previous * 100;
    if (Math.abs(change) < 0.05) {
        return '<span class="ad-delta flat">' + t("db.noChange") + "</span>";
    }
    const up = change > 0;
    return '<span class="ad-delta ' + (up ? "up" : "down") + '"><i class="fa-solid fa-arrow-' + (up ? "up" : "down") + '"></i> ' +
        Math.abs(change).toFixed(1) + "%</span> <span class=\"ad-delta-note\">" + t("db.vsPrev", { n: dashDays }) + "</span>";
}

function buildKpi(label, value, deltaHtml, hero) {
    return '<div class="ad-card ad-kpi' + (hero ? " hero" : "") + '"><span class="ad-kpi-label">' + label + '</span><strong class="ad-kpi-value">' + value + '</strong><div class="ad-delta-row">' + deltaHtml + "</div></div>";
}

function buildMiniKpi(label, active, total) {
    return '<div class="ad-card ad-kpi mini"><span class="ad-kpi-label">' + label + '</span><strong class="ad-kpi-value">' + active + '</strong><span class="ad-delta-note">' + t("db.ofTotal", { n: total }) + "</span></div>";
}

function renderKpis(all) {
    const now = summarize(getPeriodBookings(all, dashDays, 0));
    const before = summarize(getPeriodBookings(all, dashDays, 1));
    const activeFlights = flights.filter(function (flight) { return flight.status === "active"; }).length;
    const activeRoutes = routes.filter(function (route) { return route.status === "active"; }).length;
    const activeSchedules = schedules.filter(function (schedule) { return schedule.status === "active"; }).length;
    dashKpis.innerHTML = '<div class="ad-kpis">' +
        buildKpi(t("db.revenue"), formatMoney(now.revenue), formatDelta(now.revenue, before.revenue), true) +
        buildKpi(t("db.bookings"), now.bookings.toLocaleString("en-US"), formatDelta(now.bookings, before.bookings), false) +
        buildKpi(t("db.passengers"), now.travellers.toLocaleString("en-US"), formatDelta(now.travellers, before.travellers), false) +
        buildKpi(t("db.avg"), formatMoney(now.average), formatDelta(now.average, before.average), false) +
        '</div><div class="ad-kpis minis">' +
        buildMiniKpi(t("db.activeFlights"), activeFlights, flights.length) +
        buildMiniKpi(t("db.activeRoutes"), activeRoutes, routes.length) +
        buildMiniKpi(t("db.activeSchedules"), activeSchedules, schedules.length) + "</div>";
}

const dateLocales = { en: "en-GB", az: "az", ru: "ru" };

function formatChartDate(date) {
    return new Intl.DateTimeFormat(dateLocales[currentLang], { day: "numeric", month: "short" }).format(date);
}

function niceMax(value) {
    if (value <= 0) {
        return 10;
    }
    const power = Math.pow(10, Math.floor(Math.log10(value)));
    const steps = [1, 2, 2.5, 5, 10];
    for (let i = 0; i < steps.length; i++) {
        if (steps[i] * power >= value) {
            return steps[i] * power;
        }
    }
    return 10 * power;
}

function formatCompact(value) {
    if (value >= 1000) {
        return "₼ " + (value / 1000).toFixed(value % 1000 === 0 ? 0 : 1) + "k";
    }
    return "₼ " + value;
}

function buildBins(list) {
    const binDays = dashDays === 90 ? 7 : 1;
    const count = Math.round(dashDays / binDays) + (dashDays === 90 ? 1 : 0);
    const binMs = binDays * dayMs;
    const end = Date.now();
    const bins = [];
    for (let i = 0; i < count; i++) {
        const to = end - (count - 1 - i) * binMs;
        bins.push({ from: to - binMs, to: to, revenue: 0, bookings: 0 });
    }
    list.forEach(function (booking) {
        const time = new Date(booking.createdAt).getTime();
        for (let i = 0; i < bins.length; i++) {
            if (time > bins[i].from && time <= bins[i].to) {
                bins[i].revenue += booking.fares.total;
                bins[i].bookings += 1;
                break;
            }
        }
    });
    return bins;
}

function renderRevenueChart(all) {
    const list = getPeriodBookings(all, dashDays === 90 ? 91 : dashDays, 0);
    const bins = buildBins(list);
    const max = niceMax(Math.max.apply(null, bins.map(function (bin) { return bin.revenue; })));
    let cols = "";
    bins.forEach(function (bin, index) {
        const height = bin.revenue > 0 ? Math.max(bin.revenue / max * 100, 1.5) : 0;
        const label = formatChartDate(new Date(bin.to)) + ": " + formatMoney(bin.revenue) + ", " + bin.bookings + " " + t("db.bookings").toLowerCase();
        cols += '<button type="button" class="ad-col" data-bin="' + index + '" aria-label="' + label + '"><span class="ad-bar" style="height:' + height + '%"></span></button>';
    });
    const first = formatChartDate(new Date(bins[0].to));
    const middle = formatChartDate(new Date(bins[Math.floor(bins.length / 2)].to));
    const last = formatChartDate(new Date(bins[bins.length - 1].to));
    revenueChart.innerHTML =
        '<div class="ad-chart">' +
            '<div class="ad-yaxis"><span>' + formatCompact(max) + "</span><span>" + formatCompact(max / 2) + "</span><span>" + formatCompact(0) + "</span></div>" +
            '<div class="ad-plot"><div class="ad-grid g0"></div><div class="ad-grid g50"></div><div class="ad-grid g100"></div><div class="ad-cols">' + cols + "</div></div>" +
        "</div>" +
        '<div class="ad-xaxis"><span>' + first + "</span><span>" + middle + "</span><span>" + last + "</span></div>";
    revenueChart.dataset.bins = JSON.stringify(bins);
}

function renderRouteChart(all) {
    const list = getPeriodBookings(all, dashDays, 0);
    const labels = cityLabels[currentLang];
    const totals = {};
    list.forEach(function (booking) {
        const key = booking.flight.from + "-" + booking.flight.to;
        if (!totals[key]) {
            totals[key] = { from: booking.flight.from, to: booking.flight.to, bookings: 0, revenue: 0 };
        }
        totals[key].bookings += 1;
        totals[key].revenue += booking.fares.total;
    });
    const top = Object.keys(totals).map(function (key) { return totals[key]; }).sort(function (a, b) { return b.bookings - a.bookings; }).slice(0, 5);
    if (top.length === 0) {
        routeChart.innerHTML = '<p class="ad-chart-empty">' + t("db.noBookings") + "</p>";
        return;
    }
    const max = top[0].bookings;
    let html = '<ul class="ad-hbars">';
    top.forEach(function (item) {
        const name = (labels[item.from] || item.from) + " → " + (labels[item.to] || item.to);
        const label = name + ": " + item.bookings + " " + t("db.bookings").toLowerCase() + ", " + formatMoney(item.revenue);
        html += '<li class="ad-hbar" tabindex="0" aria-label="' + label + '" data-tip="' + name + "|" + item.bookings + "|" + item.revenue + '">' +
            '<span class="ad-hbar-name">' + name + "</span>" +
            '<span class="ad-hbar-track"><span class="ad-hbar-fill" style="width:' + (item.bookings / max * 100) + '%"></span></span>' +
            '<span class="ad-hbar-value">' + item.bookings + "</span></li>";
    });
    routeChart.innerHTML = html + "</ul>";
}

function renderPaxChart(all) {
    const list = getPeriodBookings(all, dashDays, 0);
    const totals = { adults: 0, children: 0, infants: 0 };
    list.forEach(function (booking) {
        totals.adults += booking.counts.adults;
        totals.children += booking.counts.children;
        totals.infants += booking.counts.infants;
    });
    const sum = totals.adults + totals.children + totals.infants;
    if (sum === 0) {
        paxChart.innerHTML = '<p class="ad-chart-empty">' + t("db.noBookings") + "</p>";
        return;
    }
    const kinds = ["adults", "children", "infants"];
    let bar = '<div class="ad-segbar">';
    let legend = '<ul class="ad-seglist">';
    kinds.forEach(function (kind, index) {
        const share = totals[kind] / sum * 100;
        if (totals[kind] > 0) {
            bar += '<span class="ad-seg s' + (index + 1) + '" style="flex:' + totals[kind] + '" title="' + t("db." + kind) + ": " + totals[kind] + '"></span>';
        }
        legend += '<li><span class="ad-seg-swatch s' + (index + 1) + '"></span><span class="ad-seg-name">' + t("db." + kind) + '</span><strong>' + totals[kind].toLocaleString("en-US") + '</strong><span class="ad-seg-share">' + share.toFixed(1) + "%</span></li>";
    });
    paxChart.innerHTML = bar + "</div>" + legend + "</ul>";
}

function renderRecent(all) {
    const list = getPeriodBookings(all, dashDays, 0).sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
    }).slice(0, 6);
    const labels = cityLabels[currentLang];
    recentRows.innerHTML = "";
    list.forEach(function (booking) {
        const row = document.createElement("tr");
        const tag = booking.sample ? ' <span class="ad-tag">' + t("db.sampleTag") + "</span>" : "";
        row.innerHTML =
            '<td class="ad-strong">' + booking.pnr + tag + "</td>" +
            '<td><div class="ad-route"><span>' + (labels[booking.flight.from] || booking.flight.from) + '</span><i class="fa-solid fa-arrow-right"></i><span>' + (labels[booking.flight.to] || booking.flight.to) + "</span></div></td>" +
            "<td>" + countTravellers(booking) + "</td>" +
            '<td class="ad-muted">' + formatChartDate(new Date(booking.createdAt)) + "</td>" +
            '<td class="ad-strong">' + formatMoney(booking.fares.total) + "</td>" +
            '<td><span class="ad-chip active">' + t("db.confirmed") + "</span></td>";
        recentRows.appendChild(row);
    });
    recentEmpty.classList.toggle("hidden", list.length > 0);
}

function showRouteTip(event) {
    const row = event.target.closest(".ad-hbar");
    if (!row) {
        return;
    }
    const parts = row.dataset.tip.split("|");
    const box = row.getBoundingClientRect();
    showTip("<strong>" + parts[0] + "</strong><span>" + t("db.bookings") + ": " + parts[1] + "</span><span>" + t("db.revenue") + ": " + formatMoney(Number(parts[2])) + "</span>", box.left + box.width / 2, box.top);
}

function showTip(html, x, y) {
    dashTip.innerHTML = html;
    dashTip.classList.add("show");
    const width = dashTip.offsetWidth;
    const left = Math.min(Math.max(x - width / 2, 8), window.innerWidth - width - 8);
    dashTip.style.left = left + "px";
    dashTip.style.top = Math.max(y - dashTip.offsetHeight - 14, 8) + "px";
}

function hideTip() {
    dashTip.classList.remove("show");
}

function showRevenueTip(event) {
    const column = event.target.closest(".ad-col");
    if (!column) {
        return;
    }
    const bins = JSON.parse(revenueChart.dataset.bins);
    const bin = bins[Number(column.dataset.bin)];
    const box = column.getBoundingClientRect();
    const title = dashDays === 90
        ? formatChartDate(new Date(bin.from + dayMs)) + " – " + formatChartDate(new Date(bin.to))
        : formatChartDate(new Date(bin.to));
    showTip("<strong>" + title + "</strong><span>" + t("db.revenue") + ": " + formatMoney(bin.revenue) + "</span><span>" + t("db.bookings") + ": " + bin.bookings + "</span>", box.left + box.width / 2, box.top + box.height - (box.height * bin.revenue / niceMax(Math.max.apply(null, bins.map(function (item) { return item.revenue; })))) );
}

function renderDashboard() {
    const all = getDashBookings();
    renderKpis(all);
    renderRevenueChart(all);
    renderRouteChart(all);
    renderPaxChart(all);
    renderRecent(all);
}

function chooseRange(event) {
    dashDays = Number(event.currentTarget.dataset.days);
    rangeButtons.forEach(function (button) {
        button.classList.toggle("active", button === event.currentTarget);
    });
    renderDashboard();
}

function setFeeError(name, key) {
    const box = document.querySelector('.ad-error[data-for="fee-' + name + '"]');
    box.parentElement.classList.toggle("invalid", Boolean(key));
    if (key) {
        box.dataset.i18n = key;
        box.textContent = t(key);
    } else {
        delete box.dataset.i18n;
        box.textContent = "";
    }
}

function isValidFee(value) {
    return value !== "" && Number(value) >= 0 && isFinite(Number(value));
}

function submitFees(event) {
    event.preventDefault();
    if (!seatFlightId) {
        return;
    }
    setFeeError("preferred", "");
    setFeeError("legroom", "");
    let valid = true;
    if (!isValidFee(feePreferred.value)) {
        setFeeError("preferred", "se.errFee");
        valid = false;
    }
    if (!isValidFee(feeLegroom.value)) {
        setFeeError("legroom", "se.errFee");
        valid = false;
    }
    if (!valid) {
        return;
    }
    const entry = getSeatEntry(seatFlightId);
    entry.fees.preferred = Math.round(Number(feePreferred.value));
    entry.fees.legroom = Math.round(Number(feeLegroom.value));
    saveSeatData();
    renderSeatLegend(entry);
    feePreferred.value = entry.fees.preferred;
    feeLegroom.value = entry.fees.legroom;
    showToast("se.feesSaved");
}

function unblockAllSeats() {
    if (!seatFlightId) {
        return;
    }
    const entry = getSeatEntry(seatFlightId);
    entry.blocked = [];
    saveSeatData();
    renderSeatSummary(entry);
    renderSeatMap(entry);
    showToast("se.unblocked");
}

function setScheduleError(name, key) {
    const box = document.querySelector('.ad-error[data-for="schedule-' + name + '"]');
    box.parentElement.classList.toggle("invalid", Boolean(key));
    if (key) {
        box.dataset.i18n = key;
        box.textContent = t(key);
    } else {
        delete box.dataset.i18n;
        box.textContent = "";
    }
}

function clearScheduleErrors() {
    ["flight", "days", "dep", "arr", "from", "to"].forEach(function (name) {
        setScheduleError(name, "");
    });
}

function fillFlightOptions(selectedId) {
    const labels = cityLabels[currentLang];
    sFlight.innerHTML = "";
    flights.forEach(function (flight) {
        const option = document.createElement("option");
        option.value = flight.id;
        option.textContent = flight.number + " · " + labels[flight.from] + " → " + labels[flight.to];
        sFlight.appendChild(option);
    });
    if (selectedId && findFlight(selectedId)) {
        sFlight.value = selectedId;
    }
}

function getPickedDays() {
    const picked = [];
    sDays.querySelectorAll("input").forEach(function (box) {
        if (box.checked) {
            picked.push(Number(box.value));
        }
    });
    return picked;
}

function openScheduleModal(schedule) {
    clearScheduleErrors();
    editingScheduleId = schedule ? schedule.id : null;
    scheduleModalTitle.textContent = t(schedule ? "sc.editTitle" : "sc.addTitle");
    fillFlightOptions(schedule ? schedule.flightId : 0);
    sDays.querySelectorAll("input").forEach(function (box) {
        box.checked = schedule ? schedule.days.indexOf(Number(box.value)) !== -1 : false;
    });
    sDep.value = schedule ? schedule.dep : "";
    sArr.value = schedule ? schedule.arr : "";
    sFrom.value = schedule ? schedule.validFrom : "";
    sTo.value = schedule ? schedule.validTo : "";
    sStatus.value = schedule ? schedule.status : "active";
    scheduleModal.classList.remove("hidden");
    sFlight.focus();
}

function closeScheduleModal() {
    scheduleModal.classList.add("hidden");
    editingScheduleId = null;
}

function validateSchedule() {
    clearScheduleErrors();
    let valid = true;
    if (!sFlight.value || !findFlight(Number(sFlight.value))) {
        setScheduleError("flight", "sc.errFlight");
        valid = false;
    }
    if (getPickedDays().length === 0) {
        setScheduleError("days", "sc.errDays");
        sDays.classList.add("invalid");
        valid = false;
    } else {
        sDays.classList.remove("invalid");
    }
    if (!sDep.value) {
        setScheduleError("dep", "sc.errTime");
        valid = false;
    }
    if (!sArr.value) {
        setScheduleError("arr", "sc.errTime");
        valid = false;
    } else if (sDep.value && sDep.value === sArr.value) {
        setScheduleError("arr", "sc.errSameTime");
        valid = false;
    }
    if (!sFrom.value) {
        setScheduleError("from", "sc.errDate");
        valid = false;
    }
    if (!sTo.value) {
        setScheduleError("to", "sc.errDate");
        valid = false;
    } else if (sFrom.value && sTo.value < sFrom.value) {
        setScheduleError("to", "sc.errRange");
        valid = false;
    }
    return valid;
}

function submitSchedule(event) {
    event.preventDefault();
    if (!validateSchedule()) {
        return;
    }
    const data = {
        flightId: Number(sFlight.value),
        days: getPickedDays(),
        dep: sDep.value,
        arr: sArr.value,
        validFrom: sFrom.value,
        validTo: sTo.value,
        status: sStatus.value
    };
    const message = editingScheduleId === null ? "sc.added" : "sc.updated";
    if (editingScheduleId === null) {
        const nextId = schedules.reduce(function (max, schedule) { return Math.max(max, schedule.id); }, 0) + 1;
        schedules.push(Object.assign({ id: nextId }, data));
    } else {
        schedules = schedules.map(function (schedule) {
            return schedule.id === editingScheduleId ? Object.assign({ id: editingScheduleId }, data) : schedule;
        });
    }
    saveSchedules();
    closeScheduleModal();
    renderSchedules();
    showToast(message);
}

function handleScheduleRowClick(event) {
    const deleteButton = event.target.closest("[data-delete-schedule]");
    if (deleteButton) {
        openDeleteModal("schedule", Number(deleteButton.dataset.deleteSchedule));
        return;
    }
    const editButton = event.target.closest("[data-edit-schedule]");
    if (editButton) {
        const id = Number(editButton.dataset.editSchedule);
        openScheduleModal(schedules.find(function (schedule) { return schedule.id === id; }));
    }
}

function setRouteError(name, key) {
    const box = document.querySelector('.ad-error[data-for="route-' + name + '"]');
    box.parentElement.classList.toggle("invalid", Boolean(key));
    if (key) {
        box.dataset.i18n = key;
        box.textContent = t(key);
    } else {
        delete box.dataset.i18n;
        box.textContent = "";
    }
}

function clearRouteErrors() {
    ["from", "to", "distance", "duration"].forEach(function (name) {
        setRouteError(name, "");
    });
}

function openRouteModal(route) {
    clearRouteErrors();
    editingRouteId = route ? route.id : null;
    routeModalTitle.textContent = t(route ? "rt.editTitle" : "rt.addTitle");
    rFrom.value = route ? route.from : "GYD";
    rTo.value = route ? route.to : "IST";
    rDistance.value = route ? route.distance : "";
    rDuration.value = route ? route.duration : "";
    rStatus.value = route ? route.status : "active";
    routeModal.classList.remove("hidden");
    rFrom.focus();
}

function closeRouteModal() {
    routeModal.classList.add("hidden");
    editingRouteId = null;
}

function validateRoute() {
    clearRouteErrors();
    let valid = true;
    if (rFrom.value === rTo.value) {
        setRouteError("to", "fl.errSame");
        valid = false;
    } else if (routes.some(function (route) { return route.from === rFrom.value && route.to === rTo.value && route.id !== editingRouteId; })) {
        setRouteError("to", "rt.errUsed");
        valid = false;
    }
    if (!rDistance.value || !(Number(rDistance.value) > 0)) {
        setRouteError("distance", "rt.errDistance");
        valid = false;
    }
    if (!rDuration.value || !(Number(rDuration.value) > 0)) {
        setRouteError("duration", "rt.errDuration");
        valid = false;
    }
    return valid;
}

function submitRoute(event) {
    event.preventDefault();
    if (!validateRoute()) {
        return;
    }
    const data = {
        from: rFrom.value,
        to: rTo.value,
        distance: Math.round(Number(rDistance.value)),
        duration: Math.round(Number(rDuration.value)),
        status: rStatus.value
    };
    const message = editingRouteId === null ? "rt.added" : "rt.updated";
    if (editingRouteId === null) {
        const nextId = routes.reduce(function (max, route) { return Math.max(max, route.id); }, 0) + 1;
        routes.push(Object.assign({ id: nextId }, data));
    } else {
        routes = routes.map(function (route) {
            return route.id === editingRouteId ? Object.assign({ id: editingRouteId }, data) : route;
        });
    }
    saveRoutes();
    closeRouteModal();
    renderRoutes();
    showToast(message);
}

function handleRouteRowClick(event) {
    const deleteButton = event.target.closest("[data-delete-route]");
    if (deleteButton) {
        openDeleteModal("route", Number(deleteButton.dataset.deleteRoute));
        return;
    }
    const editButton = event.target.closest("[data-edit-route]");
    if (editButton) {
        const id = Number(editButton.dataset.editRoute);
        openRouteModal(routes.find(function (route) { return route.id === id; }));
    }
}

function renderCityOptions() {
    const labels = cityLabels[currentLang];
    [fFrom, fTo, rFrom, rTo].forEach(function (select) {
        select.querySelectorAll("option").forEach(function (option) {
            option.textContent = labels[option.value] + " (" + option.value + ")";
        });
    });
}

function setError(name, key) {
    const box = document.querySelector('.ad-error[data-for="' + name + '"]');
    box.parentElement.classList.toggle("invalid", Boolean(key));
    if (key) {
        box.dataset.i18n = key;
        box.textContent = t(key);
    } else {
        delete box.dataset.i18n;
        box.textContent = "";
    }
}

function refreshErrors() {
    document.querySelectorAll(".ad-error[data-i18n]").forEach(function (box) {
        box.textContent = t(box.dataset.i18n);
    });
}

function clearErrors() {
    ["number", "airline", "from", "to", "aircraft", "price"].forEach(function (name) {
        setError(name, "");
    });
}

function openFlightModal(flight) {
    clearErrors();
    editingId = flight ? flight.id : null;
    flightModalTitle.textContent = t(flight ? "fl.editTitle" : "fl.addTitle");
    fNumber.value = flight ? flight.number : "";
    fAirline.value = flight ? flight.airline : fAirline.options[0].value;
    fFrom.value = flight ? flight.from : "GYD";
    fTo.value = flight ? flight.to : "IST";
    fAircraft.value = flight ? flight.aircraft : "";
    fPrice.value = flight ? flight.price : "";
    fStatus.value = flight ? flight.status : "active";
    flightModal.classList.remove("hidden");
    fNumber.focus();
}

function closeFlightModal() {
    flightModal.classList.add("hidden");
    editingId = null;
}

function normalizeNumber(value) {
    const clean = value.trim().toUpperCase().replace(/\s+/g, "");
    const match = clean.match(/^([A-Z0-9]{2})(\d{1,4})$/);
    return match ? match[1] + " " + match[2] : "";
}

function validateFlight() {
    clearErrors();
    let valid = true;
    const number = normalizeNumber(fNumber.value);
    if (!number) {
        setError("number", "fl.errNumber");
        valid = false;
    } else if (flights.some(function (flight) { return flight.number === number && flight.id !== editingId; })) {
        setError("number", "fl.errNumberUsed");
        valid = false;
    }
    if (fFrom.value === fTo.value) {
        setError("to", "fl.errSame");
        valid = false;
    }
    if (fAircraft.value.trim().length < 2) {
        setError("aircraft", "fl.errAircraft");
        valid = false;
    }
    const price = Number(fPrice.value);
    if (!fPrice.value || !(price > 0)) {
        setError("price", "fl.errPrice");
        valid = false;
    }
    return valid;
}

function submitFlight(event) {
    event.preventDefault();
    if (!validateFlight()) {
        return;
    }
    const data = {
        number: normalizeNumber(fNumber.value),
        airline: fAirline.value,
        from: fFrom.value,
        to: fTo.value,
        aircraft: fAircraft.value.trim(),
        price: Math.round(Number(fPrice.value)),
        status: fStatus.value
    };
    const message = editingId === null ? "fl.added" : "fl.updated";
    if (editingId === null) {
        const nextId = flights.reduce(function (max, flight) { return Math.max(max, flight.id); }, 0) + 1;
        flights.push(Object.assign({ id: nextId }, data));
    } else {
        flights = flights.map(function (flight) {
            return flight.id === editingId ? Object.assign({ id: editingId }, data) : flight;
        });
    }
    saveFlights();
    closeFlightModal();
    renderFlights();
    renderSeats();
    showToast(message);
}

function showToast(key) {
    adToast.innerHTML = '<i class="fa-solid fa-circle-check"></i><span>' + t(key) + "</span>";
    adToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        adToast.classList.remove("show");
    }, 2500);
}

function fillDeleteText() {
    if (deletingKind === "schedule") {
        const schedule = schedules.find(function (item) { return item.id === deletingId; });
        const flight = schedule ? findFlight(schedule.flightId) : null;
        deleteTitle.textContent = t("sc.deleteTitle");
        if (schedule) {
            deleteText.textContent = t("sc.deleteText", { number: flight ? flight.number : t("sc.unknown") });
        }
        return;
    }
    if (deletingKind === "route") {
        const route = routes.find(function (item) { return item.id === deletingId; });
        deleteTitle.textContent = t("rt.deleteTitle");
        if (route) {
            deleteText.textContent = t("rt.deleteText", { from: route.from, to: route.to });
        }
        return;
    }
    const flight = flights.find(function (item) { return item.id === deletingId; });
    deleteTitle.textContent = t("fl.deleteTitle");
    if (flight) {
        deleteText.textContent = t("fl.deleteText", { number: flight.number, from: flight.from, to: flight.to });
    }
}

function openDeleteModal(kind, id) {
    deletingKind = kind;
    deletingId = id;
    fillDeleteText();
    deleteModal.classList.remove("hidden");
}

function closeDeleteModal() {
    deleteModal.classList.add("hidden");
    deletingId = null;
}

function confirmDelete() {
    if (deletingKind === "schedule") {
        schedules = schedules.filter(function (schedule) { return schedule.id !== deletingId; });
        saveSchedules();
        closeDeleteModal();
        renderSchedules();
        showToast("sc.deleted");
        return;
    }
    if (deletingKind === "route") {
        routes = routes.filter(function (route) { return route.id !== deletingId; });
        saveRoutes();
        closeDeleteModal();
        renderRoutes();
        showToast("rt.deleted");
        return;
    }
    flights = flights.filter(function (flight) { return flight.id !== deletingId; });
    schedules = schedules.filter(function (schedule) { return schedule.flightId !== deletingId; });
    delete seatData[deletingId];
    saveFlights();
    saveSchedules();
    saveSeatData();
    closeDeleteModal();
    renderFlights();
    renderSchedules();
    renderSeats();
    showToast("fl.deleted");
}

function handleRowClick(event) {
    const deleteButton = event.target.closest("[data-delete]");
    if (deleteButton) {
        openDeleteModal("flight", Number(deleteButton.dataset.delete));
        return;
    }
    const editButton = event.target.closest("[data-edit]");
    if (editButton) {
        const id = Number(editButton.dataset.edit);
        openFlightModal(flights.find(function (flight) { return flight.id === id; }));
    }
}

function renderFlights() {
    const labels = cityLabels[currentLang];
    const visible = getVisibleFlights();
    flightRows.innerHTML = "";
    visible.forEach(function (flight) {
        const row = document.createElement("tr");
        row.innerHTML =
            '<td class="ad-strong">' + flight.number + "</td>" +
            "<td>" + flight.airline + "</td>" +
            '<td><div class="ad-route"><span>' + labels[flight.from] + ' <small>' + flight.from + '</small></span><i class="fa-solid fa-arrow-right"></i><span>' + labels[flight.to] + ' <small>' + flight.to + "</small></span></div></td>" +
            "<td>" + flight.aircraft + "</td>" +
            '<td class="ad-strong">₼ ' + flight.price + "</td>" +
            '<td><span class="ad-chip ' + flight.status + '">' + t("fl." + flight.status) + "</span></td>" +
            '<td><div class="ad-actions">' +
                '<button type="button" class="ad-icon-btn" data-edit="' + flight.id + '" title="' + t("fl.edit") + '"><i class="fa-solid fa-pen"></i></button>' +
                '<button type="button" class="ad-icon-btn danger" data-delete="' + flight.id + '" title="' + t("fl.delete") + '"><i class="fa-solid fa-trash"></i></button>' +
            "</div></td>";
        flightRows.appendChild(row);
    });
    flightEmpty.classList.toggle("hidden", visible.length > 0);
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

function showSection(name) {
    menuItems.forEach(function (item) {
        item.classList.toggle("active", item.dataset.section === name);
    });
    adPanels.forEach(function (panel) {
        panel.classList.toggle("hidden", panel.dataset.panel !== name);
    });
    adTitle.dataset.i18n = "ad." + name;
    adTitle.textContent = t("ad." + name);
}

function chooseSection(event) {
    showSection(event.currentTarget.dataset.section);
    closeSidebar();
}

menuItems.forEach(function (item) {
    item.addEventListener("click", chooseSection);
});

function toggleSidebar() {
    const open = adSidebar.classList.toggle("open");
    adBackdrop.classList.toggle("show", open);
}

function closeSidebar() {
    adSidebar.classList.remove("open");
    adBackdrop.classList.remove("show");
}

adBurger.addEventListener("click", toggleSidebar);
adBackdrop.addEventListener("click", closeSidebar);
addFlightBtn.addEventListener("click", function () {
    openFlightModal(null);
});
closeFlightModalBtn.addEventListener("click", closeFlightModal);
cancelFlightModalBtn.addEventListener("click", closeFlightModal);
flightModal.addEventListener("click", function (event) {
    if (event.target === flightModal) {
        closeFlightModal();
    }
});
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeFlightModal();
        closeRouteModal();
        closeScheduleModal();
        closeDeleteModal();
    }
});
cancelDeleteBtn.addEventListener("click", closeDeleteModal);
confirmDeleteBtn.addEventListener("click", confirmDelete);
deleteModal.addEventListener("click", function (event) {
    if (event.target === deleteModal) {
        closeDeleteModal();
    }
});
flightForm.addEventListener("submit", submitFlight);
flightRows.addEventListener("click", handleRowClick);
addRouteBtn.addEventListener("click", function () {
    openRouteModal(null);
});
closeRouteModalBtn.addEventListener("click", closeRouteModal);
cancelRouteModalBtn.addEventListener("click", closeRouteModal);
routeModal.addEventListener("click", function (event) {
    if (event.target === routeModal) {
        closeRouteModal();
    }
});
routeForm.addEventListener("submit", submitRoute);
routeRows.addEventListener("click", handleRouteRowClick);
addScheduleBtn.addEventListener("click", function () {
    openScheduleModal(null);
});
closeScheduleModalBtn.addEventListener("click", closeScheduleModal);
cancelScheduleModalBtn.addEventListener("click", closeScheduleModal);
scheduleModal.addEventListener("click", function (event) {
    if (event.target === scheduleModal) {
        closeScheduleModal();
    }
});
scheduleForm.addEventListener("submit", submitSchedule);
scheduleRows.addEventListener("click", handleScheduleRowClick);
feeForm.addEventListener("submit", submitFees);
unblockAllBtn.addEventListener("click", unblockAllSeats);
routeChart.addEventListener("mouseover", showRouteTip);
routeChart.addEventListener("focusin", showRouteTip);
routeChart.addEventListener("mouseleave", hideTip);
routeChart.addEventListener("focusout", hideTip);
revenueChart.addEventListener("mouseover", showRevenueTip);
revenueChart.addEventListener("focusin", showRevenueTip);
revenueChart.addEventListener("mouseleave", hideTip);
revenueChart.addEventListener("focusout", hideTip);
sampleToggle.addEventListener("change", renderDashboard);
rangeButtons.forEach(function (button) {
    button.addEventListener("click", chooseRange);
});
seatFlight.addEventListener("change", chooseSeatFlight);
seatMap.addEventListener("click", toggleSeat);
scheduleSearch.addEventListener("input", renderSchedules);
scheduleFilter.addEventListener("change", renderSchedules);
routeSearch.addEventListener("input", renderRoutes);
routeFilter.addEventListener("change", renderRoutes);
flightSearch.addEventListener("input", renderFlights);
flightFilter.addEventListener("change", renderFlights);

applyLanguage(currentLang);
