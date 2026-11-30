/* =========================
   CONFIGURATION
========================= */

const API_BASE_URL =
    "https://none-store-api.morteza-morteza-afg88.workers.dev";


/* =========================
   TRANSLATIONS
========================= */

const translations = {

    fa: {
        nav_home: "خانه",
        nav_apps: "اپلیکیشن‌ها",
        nav_categories: "دسته‌بندی‌ها",
        nav_about: "درباره ما",

        hero_badge: "دنیای دیجیتال، یک قدم نزدیک‌تر",
        hero_title: "اپلیکیشن‌های مورد علاقه‌ات",
        hero_highlight: "اینجا هستند.",
        hero_description: "مجموعه‌ای از اپلیکیشن‌ها، ابزارها و تجربه‌های دیجیتال؛ همه در یک مکان.",
        search_placeholder: "جستجوی اپلیکیشن...",
        hero_meta: "ساده، سریع و همیشه در دسترس",

        stat_apps: "اپلیکیشن",
        stat_languages: "زبان",
        stat_possibilities: "امکانات",

        category_eyebrow: "EXPLORE",
        categories_title: "دسته‌بندی‌ها",

        cat_all: "همه",
        cat_tools: "ابزارها",
        cat_games: "بازی‌ها",
        cat_social: "اجتماعی",
        cat_productivity: "بهره‌وری",

        apps_eyebrow: "COLLECTION",
        apps_title: "اپلیکیشن‌ها",

        empty_title: "چیزی پیدا نشد!",
        empty_description: "عبارت دیگری را جستجو کنید.",

        about_eyebrow: "ABOUT NONE",
        about_title: "فراتر از یک فروشگاه اپلیکیشن.",
        about_description: "None Store فضایی برای معرفی و انتشار اپلیکیشن‌ها و ابزارهای دیجیتال است.",

        footer_description: "دنیای اپلیکیشن‌ها در یک مکان.",
        footer_rights: "تمامی حقوق محفوظ است.",

        download: "دانلود",
        version: "نسخه",

        loading: "در حال دریافت اپلیکیشن‌ها...",
        error: "دریافت اطلاعات ناموفق بود.",
        retry: "لطفاً اتصال اینترنت را بررسی کنید.",

        apps: {
            noneai: {
                name: "None AI",
                description: "یک تجربه هوشمند برای گفتگو و تعامل با هوش مصنوعی."
            },
            puzzle: {
                name: "None Puzzle",
                description: "یک بازی فکری ساده با طراحی مینیمال."
            },
            chat: {
                name: "None Chat",
                description: "یک فضای ساده برای گفتگو و ارتباط آنلاین."
            },
            tools: {
                name: "None Tools",
                description: "مجموعه‌ای از ابزارهای کاربردی دیجیتال."
            },
            hokm: {
                name: "None Hokm",
                description: "تجربه بازی حکم با دوستان."
            },
            store: {
                name: "None Store",
                description: "مرکز معرفی و انتشار اپلیکیشن‌های دیجیتال."
            }
        }
    },

    en: {
        nav_home: "Home",
        nav_apps: "Applications",
        nav_categories: "Categories",
        nav_about: "About",

        hero_badge: "The digital world, one step closer",
        hero_title: "Your favorite applications",
        hero_highlight: "are right here.",
        hero_description: "A collection of applications, tools and digital experiences, all in one place.",
        search_placeholder: "Search applications...",
        hero_meta: "Simple, fast and always accessible",

        stat_apps: "Applications",
        stat_languages: "Languages",
        stat_possibilities: "Possibilities",

        category_eyebrow: "EXPLORE",
        categories_title: "Categories",

        cat_all: "All",
        cat_tools: "Tools",
        cat_games: "Games",
        cat_social: "Social",
        cat_productivity: "Productivity",

        apps_eyebrow: "COLLECTION",
        apps_title: "Applications",

        empty_title: "Nothing found!",
        empty_description: "Try another search term.",

        about_eyebrow: "ABOUT NONE",
        about_title: "More than an application store.",
        about_description: "None Store is a place to discover and publish applications and digital tools.",

        footer_description: "The world of apps in one place.",
        footer_rights: "All rights reserved.",

        download: "Download",
        version: "Version",

        loading: "Loading applications...",
        error: "Failed to load applications.",
        retry: "Please check your internet connection.",

        apps: {
            noneai: {
                name: "None AI",
                description: "An intelligent experience for AI conversations and interactions."
            },
            puzzle: {
                name: "None Puzzle",
                description: "A simple puzzle game with a minimal design."
            },
            chat: {
                name: "None Chat",
                description: "A simple space for online conversations."
            },
            tools: {
                name: "None Tools",
                description: "A collection of useful digital tools."
            },
            hokm: {
                name: "None Hokm",
                description: "Enjoy the classic Hokm card game with friends."
            },
            store: {
                name: "None Store",
                description: "A hub for discovering and publishing digital applications."
            }
        }
    },

    ar: {
        nav_home: "الرئيسية",
        nav_apps: "التطبيقات",
        nav_categories: "التصنيفات",
        nav_about: "من نحن",

        hero_badge: "العالم الرقمي، أقرب بخطوة",
        hero_title: "تطبيقاتك المفضلة",
        hero_highlight: "هنا.",
        hero_description: "مجموعة من التطبيقات والأدوات والتجارب الرقمية في مكان واحد.",
        search_placeholder: "ابحث عن التطبيقات...",
        hero_meta: "بسيط وسريع ومتاح دائماً",

        stat_apps: "التطبيقات",
        stat_languages: "اللغات",
        stat_possibilities: "الإمكانيات",

        category_eyebrow: "EXPLORE",
        categories_title: "التصنيفات",

        cat_all: "الكل",
        cat_tools: "الأدوات",
        cat_games: "الألعاب",
        cat_social: "اجتماعي",
        cat_productivity: "الإنتاجية",

        apps_eyebrow: "COLLECTION",
        apps_title: "التطبيقات",

        empty_title: "لم يتم العثور على شيء!",
        empty_description: "جرّب البحث بكلمات أخرى.",

        about_eyebrow: "ABOUT NONE",
        about_title: "أكثر من مجرد متجر تطبيقات.",
        about_description: "None Store مساحة لاكتشاف ونشر التطبيقات والأدوات الرقمية.",

        footer_description: "عالم التطبيقات في مكان واحد.",
        footer_rights: "جميع الحقوق محفوظة.",

        download: "تحميل",
        version: "الإصدار",

        loading: "جاري تحميل التطبيقات...",
        error: "فشل تحميل التطبيقات.",
        retry: "يرجى التحقق من اتصال الإنترنت.",

        apps: {
            noneai: {
                name: "None AI",
                description: "تجربة ذكية للمحادثات والتفاعل مع الذكاء الاصطناعي."
            },
            puzzle: {
                name: "None Puzzle",
                description: "لعبة ألغاز بسيطة بتصميم أنيق."
            },
            chat: {
                name: "None Chat",
                description: "مساحة بسيطة للمحادثات عبر الإنترنت."
            },
            tools: {
                name: "None Tools",
                description: "مجموعة من الأدوات الرقمية المفيدة."
            },
            hokm: {
                name: "None Hokm",
                description: "استمتع بلعبة الحكم مع أصدقائك."
            },
            store: {
                name: "None Store",
                description: "منصة لاكتشاف ونشر التطبيقات الرقمية."
            }
        }
    },

    de: {
        nav_home: "Startseite",
        nav_apps: "Anwendungen",
        nav_categories: "Kategorien",
        nav_about: "Über uns",

        hero_badge: "Die digitale Welt, einen Schritt näher",
        hero_title: "Deine Lieblings-Apps",
        hero_highlight: "sind genau hier.",
        hero_description: "Eine Sammlung von Apps, Tools und digitalen Erlebnissen an einem Ort.",
        search_placeholder: "Apps suchen...",
        hero_meta: "Einfach, schnell und immer verfügbar",

        stat_apps: "Anwendungen",
        stat_languages: "Sprachen",
        stat_possibilities: "Möglichkeiten",

        category_eyebrow: "EXPLORE",
        categories_title: "Kategorien",

        cat_all: "Alle",
        cat_tools: "Tools",
        cat_games: "Spiele",
        cat_social: "Soziales",
        cat_productivity: "Produktivität",

        apps_eyebrow: "COLLECTION",
        apps_title: "Anwendungen",

        empty_title: "Nichts gefunden!",
        empty_description: "Versuche einen anderen Suchbegriff.",

        about_eyebrow: "ABOUT NONE",
        about_title: "Mehr als nur ein App Store.",
        about_description: "None Store ist ein Ort zum Entdecken und Veröffentlichen digitaler Apps und Tools.",

        footer_description: "Die Welt der Apps an einem Ort.",
        footer_rights: "Alle Rechte vorbehalten.",

        download: "Herunterladen",
        version: "Version",

        loading: "Apps werden geladen...",
        error: "Apps konnten nicht geladen werden.",
        retry: "Bitte überprüfe deine Internetverbindung.",

        apps: {
            noneai: {
                name: "None AI",
                description: "Ein intelligentes Erlebnis für KI-Gespräche und Interaktionen."
            },
            puzzle: {
                name: "None Puzzle",
                description: "Ein einfaches Denkspiel mit minimalistischem Design."
            },
            chat: {
                name: "None Chat",
                description: "Ein einfacher Ort für Online-Gespräche."
            },
            tools: {
                name: "None Tools",
                description: "Eine Sammlung nützlicher digitaler Werkzeuge."
            },
            hokm: {
                name: "None Hokm",
                description: "Spiele das klassische Hokm-Kartenspiel mit Freunden."
            },
            store: {
                name: "None Store",
                description: "Eine Plattform zum Entdecken und Veröffentlichen digitaler Apps."
            }
        }
    }

};


/* =========================
   ELEMENTS
========================= */

const body = document.body;

const themeBtn = document.getElementById("themeBtn");
const themeIcon = document.getElementById("themeIcon");

const languageBtn = document.getElementById("languageBtn");
const languageMenu = document.getElementById("languageMenu");
const currentLanguage = document.getElementById("currentLanguage");

const searchInput = document.getElementById("searchInput");

const appGrid = document.getElementById("appGrid");
const emptyState = document.getElementById("emptyState");

const resultCount = document.getElementById("resultCount");
const appCount = document.getElementById("appCount");

const categoryCards = document.querySelectorAll(".category-card");

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");


/* =========================
   STATE
========================= */

let currentLang =
    localStorage.getItem("none-language") || "fa";

let currentTheme =
    localStorage.getItem("none-theme") || "light";

let currentCategory = "all";

let applications = [];

let isLoading = false;


/* =========================
   HELPERS
========================= */

function getWords() {
    return translations[currentLang];
}


function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];

    });

}


function normalizeText(value) {

    return String(value ?? "")
        .toLowerCase()
        .trim();

}


function getAppKey(app) {

    const slug = normalizeText(app.slug);

    const mapping = {
        "none-ai": "noneai",
        "none-puzzle": "puzzle",
        "none-chat": "chat",
        "none-tools": "tools",
        "none-hokm": "hokm",
        "none-store": "store"
    };

    return mapping[slug] || slug.replace(/-/g, "");

}


function getCategory(app) {

    const category = normalizeText(
        app.category_slug ||
        app.category_name ||
        app.category ||
        ""
    );

    const mapping = {
        "ai": "tools",
        "tools": "tools",
        "games": "games",
        "communication": "social",
        "social": "social",
        "productivity": "productivity",
        "others": "productivity"
    };

    return mapping[category] || "productivity";

}


function getAppColor(app) {

    const key = getAppKey(app);

    const colors = {
        noneai: "linear-gradient(135deg,#756cff,#4239c9)",
        puzzle: "linear-gradient(135deg,#f3a75c,#e26b38)",
        chat: "linear-gradient(135deg,#39c6ac,#178b9c)",
        tools: "linear-gradient(135deg,#5689ef,#3155bd)",
        hokm: "linear-gradient(135deg,#d66e9e,#a63868)",
        store: "linear-gradient(135deg,#7770ff,#3932b9)"
    };

    return colors[key] ||
        "linear-gradient(135deg,#5689ef,#3155bd)";

}


function getAppIcon(app) {

    return app.icon_url ||
        app.icon ||
        getAppKey(app).charAt(0).toUpperCase() ||
        "N";

}


function getAppVersion(app) {

    return app.version_name ||
        app.latest_version ||
        app.version ||
        "—";

}


function getAppSize(app) {

    const size = app.file_size ||
        app.latest_file_size ||
        app.size;

    if (!size) return "—";

    if (typeof size === "string" && size.includes("MB")) {
        return size;
    }

    const bytes = Number(size);

    if (Number.isNaN(bytes)) return String(size);

    if (bytes >= 1024 * 1024) {
        return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    }

    if (bytes >= 1024) {
        return (bytes / 1024).toFixed(1) + " KB";
    }

    return bytes + " B";

}


function getDownloadURL(app) {

    return app.apk_url ||
        app.download_url ||
        app.download ||
        "";

}


/* =========================
   API
========================= */

async function apiRequest(endpoint) {

    const response = await fetch(
        API_BASE_URL + endpoint,
        {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        }
    );

    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }

    const result = await response.json();

    if (Array.isArray(result)) {
        return result;
    }

    if (Array.isArray(result.data)) {
        return result.data;
    }

    if (Array.isArray(result.apps)) {
        return result.apps;
    }

    if (Array.isArray(result.categories)) {
        return result.categories;
    }

    return [];

}


async function loadApplications() {

    if (isLoading) return;

    isLoading = true;

    const words = getWords();

    appGrid.style.display = "none";

    emptyState.classList.add("show");

    emptyState.querySelector("h3").textContent =
        words.loading;

    emptyState.querySelector("p").textContent = "";

    try {

        const data = await apiRequest("/api/apps");

        applications = data.map(app => {

            return {
                ...app,

                category: getCategory(app),

                color: getAppColor(app),

                icon: getAppIcon(app),

                version: getAppVersion(app),

                size: getAppSize(app),

                download: getDownloadURL(app)

            };

        });

        appCount.textContent =
            String(applications.length).padStart(2, "0");

        renderApps();

    } catch (error) {

        console.error("None Store API Error:", error);

        applications = [];

        appCount.textContent = "00";

        emptyState.classList.add("show");

        emptyState.querySelector("h3").textContent =
            words.error;

        emptyState.querySelector("p").textContent =
            words.retry;

        appGrid.style.display = "none";

        resultCount.textContent = "0";

    }

    isLoading = false;

}


/* =========================
   THEME
========================= */

function setTheme(theme) {

    currentTheme = theme;

    body.dataset.theme = theme;

    localStorage.setItem("none-theme", theme);

    if (theme === "dark") {

        themeIcon.innerHTML = `
            <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5
            A8.5 8.5 0 1 0 20.5 15.5Z"/>
        `;

    } else {

        themeIcon.innerHTML = `
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42
            m11.3 11.3 1.42 1.42M2 12h2m16 0h2
            M4.93 19.07l1.42-1.42
            m11.3-11.3 1.42-1.42"/>
        `;

    }

    const meta = document.querySelector(
        'meta[name="theme-color"]'
    );

    if (meta) {

        meta.content =
            theme === "dark" ? "#0c0e13" : "#f5f6f8";

    }

}


themeBtn.addEventListener("click", () => {

    setTheme(
        currentTheme === "light" ? "dark" : "light"
    );

});


/* =========================
   LANGUAGE
========================= */

function setLanguage(lang) {

    if (!translations[lang]) return;

    currentLang = lang;

    const rtl =
        lang === "fa" || lang === "ar";

    document.documentElement.lang = lang;

    document.documentElement.dir =
        rtl ? "rtl" : "ltr";

    currentLanguage.textContent =
        lang.toUpperCase();

    localStorage.setItem(
        "none-language",
        lang
    );

    const words = getWords();

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (words[key]) {

            element.textContent = words[key];

        }

    });

    document.querySelectorAll(
        "[data-i18n-placeholder]"
    ).forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        if (words[key]) {

            element.placeholder = words[key];

        }

    });

    renderApps();

}


languageBtn.addEventListener("click", () => {

    languageMenu.classList.toggle("show");

});


languageMenu.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        setLanguage(button.dataset.lang);

        languageMenu.classList.remove("show");

    });

});


document.addEventListener("click", event => {

    if (!event.target.closest(".language-box")) {

        languageMenu.classList.remove("show");

    }

});


/* =========================
   APP RENDER
========================= */

function renderApps() {

    const words = getWords();

    const search =
        normalizeText(searchInput.value);

    const filtered = applications.filter(app => {

        const key = getAppKey(app);

        const translated = words.apps[key];

        const name =
            translated?.name ||
            app.title ||
            app.name ||
            "";

        const description =
            translated?.description ||
            app.short_description ||
            app.description ||
            "";

        const matchesCategory =
            currentCategory === "all" ||
            app.category === currentCategory;

        const searchText = normalizeText(
            name + " " +
            description + " " +
            app.title + " " +
            app.slug
        );

        const matchesSearch =
            searchText.includes(search);

        return matchesCategory && matchesSearch;

    });


    appGrid.innerHTML = "";


    filtered.forEach((app, index) => {

        const key = getAppKey(app);

        const translated = words.apps[key];

        const name =
            translated?.name ||
            app.title ||
            app.name ||
            "Unknown App";

        const description =
            translated?.description ||
            app.short_description ||
            app.description ||
            "";

        const version = app.version || "—";

        const size = app.size || "—";

        const download = app.download || "";

        const icon = app.icon || "N";

        const isImage =
            typeof icon === "string" &&
            (
                icon.startsWith("http://") ||
                icon.startsWith("https://")
            );

        const iconContent = isImage
            ? `<img src="${escapeHTML(icon)}" alt="${escapeHTML(name)}">`
            : escapeHTML(icon);


        const card = document.createElement("article");

        card.className = "app-card";

        card.style.animationDelay =
            `${index * 0.06}s`;


        card.innerHTML = `

            <div class="app-top">

                <div class="app-icon"
                     style="background:${escapeHTML(app.color)}">

                    ${iconContent}

                </div>

                <div class="app-info">

                    <h3>${escapeHTML(name)}</h3>

                    <span>
                        ${escapeHTML(words.version)}
                        ${escapeHTML(version)}
                    </span>

                </div>

            </div>

            <p class="app-description">
                ${escapeHTML(description)}
            </p>

            <div class="app-footer">

                <div class="app-meta">

                    <span>APK</span>

                    <span>${escapeHTML(size)}</span>

                </div>

                <a class="download-btn"
                   href="${download ? escapeHTML(download) : "#"}"
                   ${download ? 'target="_blank" rel="noopener noreferrer" download' : 'data-unavailable="true"}>

                    ${escapeHTML(words.download)}

                </a>

            </div>

        `;


        appGrid.appendChild(card);

    });


    resultCount.textContent =
        String(filtered.length) + " Apps";

    emptyState.classList.toggle(
        "show",
        filtered.length === 0
    );

    if (filtered.length === 0) {

        emptyState.querySelector("h3").textContent =
            words.empty_title;

        emptyState.querySelector("p").textContent =
            words.empty_description;

    }

    appGrid.style.display =
        filtered.length === 0 ? "none" : "grid";

}


searchInput.addEventListener("input", renderApps);


/* =========================
   CATEGORY FILTER
========================= */

categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        categoryCards.forEach(item => {

            item.classList.remove("active");

        });

        card.classList.add("active");

        currentCategory =
            card.dataset.category;

        renderApps();

    });

});


/* =========================
   MOBILE MENU
========================= */

menuBtn.addEventListener("click", () => {

    menuBtn.classList.toggle("active");

    mobileMenu.classList.toggle("show");

});


mobileMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        menuBtn.classList.remove("active");

        mobileMenu.classList.remove("show");

    });

});


/* =========================
   DOWNLOAD
========================= */

document.addEventListener("click", event => {

    const button =
        event.target.closest("[data-unavailable]");

    if (!button) return;

    event.preventDefault();

    alert(
        currentLang === "fa"
            ? "فایل این اپلیکیشن هنوز منتشر نشده است."
            : currentLang === "ar"
                ? "لم يتم نشر ملف هذا التطبيق بعد."
                : currentLang === "de"
                    ? "Diese App wurde noch nicht veröffentlicht."
                    : "This application has not been published yet."
    );

});


/* =========================
   INITIALIZE
========================= */

setTheme(currentTheme);

setLanguage(currentLang);

loadApplications();
