const aboutUsTranslations = {
    id: {
        page_title: "Tentang Kami",
        home_title: "Kembali ke Beranda",
        home_label: "BERANDA",
        archive_label: "BERKAS ARSIP - 2026",
        about_story: "Java Keymond adalah ruang untuk pengembangan diri saya—sebuah fondasi tempat saya membangun seluruh karya, baik proyek terdahulu maupun yang sedang saya kerjakan. Meski skalanya masih sederhana saat ini, saya percaya hal yang tampak kecil hari ini suatu saat dapat tumbuh menjadi sesuatu yang berarti. Saya adalah sosok di balik nama \"Java Keymond\" dan saat ini sedang menempuh pendidikan Sarjana Terapan (D4) Manajemen Informatika di Universitas Negeri Surabaya. Nama \"Java\" merujuk pada Pulau Jawa sebagai representasi budaya lokal, sedangkan \"Keymond\" berasal dari istilah Prancis Kuno yang berakar dari \"Raymond\" dan bermakna \"pelindung yang bijaksana\". Karena itu, Java Keymond menjadi ruang aman sekaligus pusat terpadu bagi seluruh proyek yang telah saya kembangkan. Demikian kisah awal mula kami. Terakhir, saya ingin berterima kasih kepada semua yang telah meluangkan waktu untuk membaca kisah ini sampai selesai :'D.",
        notes_heading: "📌 Catatan",
        team_quote: "\"Kami mendukung mereka yang berani berpikir berbeda, karena orang-orang yang cukup berani untuk percaya bahwa mereka dapat mengubah dunia adalah orang-orang yang benar-benar melakukannya.\"",
        team_name: "✍️ Tim Keymond",
        keymond_alt: "Keymond, pengembang utama",
        keymond_logo: "Logo Keymond",
        aruna_alt: "Aruna, seniman visual",
        build_moment: "Momen hangat dalam proses membangun situs web",
        footer_tagline: "Sistem Arsip Java Keymond - Selalu Tangguh"
    },
    en: {
        page_title: "About Us",
        home_title: "Back to Home",
        home_label: "HOME",
        archive_label: "ARCHIVE FILE - 2026",
        about_story: "Java Keymond serves as a space for my personal development a foundation where I build all my work, encompassing both past projects and current endeavors. While the scale may be modest for now, I believe that what I consider small today will one day grow into something significant. I am the creator behind the name \"Java Keymond\" I am currently a student pursuing a Bachelor of Applied Science (D4) degree in Informatics Management at the State University of Surabaya (Universitas Negeri Surabaya). The name \"Java\" refers to the island of Java, representing local culture, while \"Keymond\" is derived from an Old French term—rooted in \"Raymond\" which signifies a \"wise protector.\" In this sense, Java Keymond acts as a sanctuary and an integrated hub for all the projects I have developed. That is the story of our origin. Finally, I would like to express my gratitude to everyone who has taken the time to read this through to the end :'D.",
        notes_heading: "📌 Notes",
        team_quote: "\"We stand for those who dare to think differently because the people who are crazy enough to think they can change the world are the ones who actually do.\"",
        team_name: "✍️ Keymond Team",
        keymond_alt: "Keymond, Lead Developer",
        keymond_logo: "Keymond Logo",
        aruna_alt: "Aruna, visual artist",
        build_moment: "The warm moment process of building a website",
        footer_tagline: "Java Keymond Archive System - Forever Strong"
    }
};

function applyAboutUsLanguage(language) {
    const selectedLanguage = aboutUsTranslations[language] ? language : "en";
    const translations = aboutUsTranslations[selectedLanguage];

    document.documentElement.lang = selectedLanguage;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const value = translations[element.dataset.i18n];
        if (value) element.textContent = value;
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const value = translations[element.dataset.i18nAlt];
        if (value) element.alt = value;
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
        const value = translations[element.dataset.i18nTitle];
        if (value) element.title = value;
    });
}

applyAboutUsLanguage(localStorage.getItem("javakeymond-language") || "en");

window.addEventListener("storage", (event) => {
    if (event.key === "javakeymond-language") {
        applyAboutUsLanguage(event.newValue || "en");
    }
});
