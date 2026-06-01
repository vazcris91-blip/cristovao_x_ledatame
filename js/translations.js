// Multilingual Translation System
// Languages: Tetum (tet), Portugués (pt), English (en), Indonesian (id)

const translations = {
    // ===== Navigation =====
    "nav.home": {
        tet: "Hau",
        pt: "Início",
        en: "Home",
        id: "Beranda"
    },
    "nav.about": {
        tet: "Konaba-Hau",
        pt: "Sobre",
        en: "About",
        id: "Tentang"
    },
    "nav.education": {
        tet: "Edukasaun",
        pt: "Educação",
        en: "Education",
        id: "Pendidikan"
    },
    "nav.skills": {
        tet: "Skills",
        pt: "Competências",
        en: "Skills",
        id: "Keahlian"
    },
    "nav.experience": {
        tet: "Esperensia",
        pt: "Experiência",
        en: "Experience",
        id: "Pengalaman"
    },
    "nav.contact": {
        tet: "Kontaktu",
        pt: "Contacto",
        en: "Contact",
        id: "Kontak"
    },

    // ===== Home Section =====
    "home.tagline": {
        tet: "IT Professional & Web Developer",
        pt: "Profissional de TI & Desenvolvedor Web",
        en: "IT Professional & Web Developer",
        id: "Profesional TI & Pengembang Web"
    },
    "home.badge.tetum": {
        tet: "Tetum",
        pt: "Tétum",
        en: "Tetum",
        id: "Tetum"
    },
    "home.badge.portugues": {
        tet: "Portugés",
        pt: "Português",
        en: "Portuguese",
        id: "Portugis"
    },
    "home.badge.ingles": {
        tet: "Inglés",
        pt: "Inglês",
        en: "English",
        id: "Inggris"
    },
    "home.badge.indonesia": {
        tet: "Indonésia",
        pt: "Indonésio",
        en: "Indonesian",
        id: "Indonesia"
    },
    "home.cta": {
        tet: "Kontaktu Hau",
        pt: "Contacte-me",
        en: "Contact Me",
        id: "Hubungi Saya"
    },

    // ===== About Section =====
    "about.title": {
        tet: "Konaba-Hau",
        pt: "Sobre Mim",
        en: "About Me",
        id: "Tentang Saya"
    },
    "about.description": {
        tet: "Hau mak profesional IT ne'ebé iha paixão ba teknolojia no dezenvolvimentu web. Hau sempre aprende teknolojia foun no hakarak kontribui ba dezenvolvimentu nasaun liu husi solusaun teknolójia ne'ebé inovativu.",
        pt: "Sou um profissional de TI apaixonado por tecnologia e desenvolvimento web. Estou sempre a aprender novas tecnologias e quero contribuir para o desenvolvimento do país através de soluções tecnológicas inovadoras.",
        en: "I am an IT professional with a passion for technology and web development. I am always learning new technologies and want to contribute to the nation's development through innovative technology solutions.",
        id: "Saya adalah seorang profesional TI yang memiliki semangat di bidang teknologi dan pengembangan web. Saya selalu belajar teknologi baru dan ingin berkontribusi pada pembangunan negara melalui solusi teknologi yang inovatif."
    },
    "about.abilities.title": {
        tet: "Kapasidade no Habilidade",
        pt: "Capacidades e Habilidades",
        en: "Capabilities & Skills",
        id: "Kemampuan & Keterampilan"
    },
    "about.ability.teamwork": {
        tet: "Servisu Ekipa",
        pt: "Trabalho em Equipa",
        en: "Teamwork",
        id: "Kerja Tim"
    },
    "about.ability.problemsolving": {
        tet: "Problema Solving",
        pt: "Resolução de Problemas",
        en: "Problem Solving",
        id: "Pemecahan Masalah"
    },
    "about.ability.responsibility": {
        tet: "Responsabilidade ba Servisu",
        pt: "Responsabilidade no Trabalho",
        en: "Work Responsibility",
        id: "Tanggung Jawab Kerja"
    },
    "about.ability.learning": {
        tet: "Aprendizajem Kontinua",
        pt: "Aprendizagem Contínua",
        en: "Continuous Learning",
        id: "Pembelajaran Berkelanjutan"
    },
    "about.ability.timemanagement": {
        tet: "Time Management",
        pt: "Gestão de Tempo",
        en: "Time Management",
        id: "Manajemen Waktu"
    },
    "about.ability.responsive": {
        tet: "Responsive Design",
        pt: "Design Responsivo",
        en: "Responsive Design",
        id: "Desain Responsif"
    },
    "about.ability.database": {
        tet: "Database Management",
        pt: "Gestão de Base de Dados",
        en: "Database Management",
        id: "Manajemen Basis Data"
    },

    // ===== Education Section =====
    "education.title": {
        tet: "Nivel Edukasaun",
        pt: "Nível de Educação",
        en: "Education Level",
        id: "Tingkat Pendidikan"
    },
    "education.badge.university": {
        tet: "Universidade",
        pt: "Universidade",
        en: "University",
        id: "Universitas"
    },
    "education.unital.desc": {
        tet: "Estudante Universitáriu iha UNITAL",
        pt: "Estudante Universitário na UNITAL",
        en: "University Student at UNITAL",
        id: "Mahasiswa di UNITAL"
    },
    "education.badge.secondary": {
        tet: "Secundário",
        pt: "Secundário",
        en: "Secondary",
        id: "Menengah"
    },
    "education.secondary.name": {
        tet: "Secundário Dom Carlos Filipe Ximenes",
        pt: "Secundário Dom Carlos Filipe Ximenes",
        en: "Dom Carlos Filipe Ximenes Secondary School",
        id: "SMA Dom Carlos Filipe Ximenes"
    },
    "education.secondary.location": {
        tet: "Paralelo Afaca",
        pt: "Paralelo Afaca",
        en: "Paralelo Afaca",
        id: "Paralelo Afaca"
    },
    "education.badge.internship": {
        tet: "Estágiu",
        pt: "Estágio",
        en: "Internship",
        id: "Magang"
    },
    "education.internship.title": {
        tet: "Estágiu Profesional",
        pt: "Estágio Profissional",
        en: "Professional Internship",
        id: "Magang Profesional"
    },
    "education.internship.desc": {
        tet: "Administrasaun Munisipio Liquiça - Portal Munisipal",
        pt: "Administração Municipal de Liquiçá - Portal Municipal",
        en: "Liquiça Municipal Administration - Municipal Portal",
        id: "Administrasi Kotamadya Liquiça - Portal Kota"
    },
    "education.badge.training": {
        tet: "Formasaun",
        pt: "Formação",
        en: "Training",
        id: "Pelatihan"
    },
    "education.training.title": {
        tet: "Formasaun & Sertifikasaun",
        pt: "Formação & Certificação",
        en: "Training & Certification",
        id: "Pelatihan & Sertifikasi"
    },
    "education.training.desc": {
        tet: "Web Development, Cybersecurity, IoT, no Artificial Intelligence",
        pt: "Desenvolvimento Web, Cibersegurança, IoT e Inteligência Artificial",
        en: "Web Development, Cybersecurity, IoT, and Artificial Intelligence",
        id: "Pengembangan Web, Keamanan Siber, IoT, dan Kecerdasan Buatan"
    },

    // ===== Skills Section =====
    "skills.title": {
        tet: "Skil Programasaun",
        pt: "Competências de Programação",
        en: "Programming Skills",
        id: "Keahlian Pemrograman"
    },
    "skills.programming.title": {
        tet: "Programming Languages",
        pt: "Linguagens de Programação",
        en: "Programming Languages",
        id: "Bahasa Pemrograman"
    },
    "skills.networking.title": {
        tet: "Networking & Security",
        pt: "Redes & Segurança",
        en: "Networking & Security",
        id: "Jaringan & Keamanan"
    },
    "skills.networking.lan": {
        tet: "Jaringan LAN 85%",
        pt: "Rede LAN 85%",
        en: "LAN Network 85%",
        id: "Jaringan LAN 85%"
    },
    "skills.design.title": {
        tet: "Design & Others",
        pt: "Design & Outros",
        en: "Design & Others",
        id: "Desain & Lainnya"
    },
    "skills.design.graphic": {
        tet: "Desain Gráficu 80%",
        pt: "Design Gráfico 80%",
        en: "Graphic Design 80%",
        id: "Desain Grafis 80%"
    },
    "skills.competence.title": {
        tet: "Kompetensia Tékniku",
        pt: "Competência Técnica",
        en: "Technical Competence",
        id: "Kompetensi Teknis"
    },
    "skills.competence.infosys": {
        tet: "Sistema Informasaun 85%",
        pt: "Sistema de Informação 85%",
        en: "Information System 85%",
        id: "Sistem Informasi 85%"
    },
    "skills.competence.mgmt": {
        tet: "Sistema Manajementu 80%",
        pt: "Sistema de Gestão 80%",
        en: "Management System 80%",
        id: "Sistem Manajemen 80%"
    },

    // ===== Experience Section =====
    "experience.title": {
        tet: "Esperensia Servisu",
        pt: "Experiência Profissional",
        en: "Work Experience",
        id: "Pengalaman Kerja"
    },
    "experience.internship.title": {
        tet: "Estágiu Profesional",
        pt: "Estágio Profissional",
        en: "Professional Internship",
        id: "Magang Profesional"
    },
    "experience.internship.desc": {
        tet: "Administrasaun Munisipio Liquiça - Portal Munisipal",
        pt: "Administração Municipal de Liquiçá - Portal Municipal",
        en: "Liquiça Municipal Administration - Municipal Portal",
        id: "Administrasi Kotamadya Liquiça - Portal Kota"
    },
    "experience.volunteer1.title": {
        tet: "Servisu Voluntário",
        pt: "Trabalho Voluntário",
        en: "Volunteer Work",
        id: "Kerja Sukarela"
    },
    "experience.volunteer2.title": {
        tet: "Servisu Voluntário",
        pt: "Trabalho Voluntário",
        en: "Volunteer Work",
        id: "Kerja Sukarela"
    },
    "experience.itofficer.title": {
        tet: "IT Oficer (Voluntário)",
        pt: "Oficial de TI (Voluntário)",
        en: "IT Officer (Volunteer)",
        id: "Petugas TI (Sukarelawan)"
    },

    // ===== Contact Section =====
    "contact.title": {
        tet: "Kontaktu Hau",
        pt: "Contacte-me",
        en: "Contact Me",
        id: "Hubungi Saya"
    },

    // ===== Footer =====
    "footer.text": {
        tet: "© 2025 Critovao Ximenes. Portfólio Profesional.",
        pt: "© 2025 Critovao Ximenes. Portfólio Profissional.",
        en: "© 2025 Critovao Ximenes. Professional Portfolio.",
        id: "© 2025 Critovao Ximenes. Portofolio Profesional."
    }
};

// Language names and flags for the switcher
const languageConfig = {
    tet: { name: "Tetum", flag: "🇹🇱" },
    pt:  { name: "Portugês", flag: "🇵🇹" },
    en:  { name: "English", flag: "🇬🇧" },
    id:  { name: "Indonesia", flag: "🇮🇩" }
};

// Current language (default: Tetum)
let currentLang = localStorage.getItem('preferredLang') || 'tet';

/**
 * Apply translations to all elements with data-i18n attribute
 */
function applyTranslations(lang) {
    currentLang = lang;
    localStorage.setItem('preferredLang', lang);

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[key] && translations[key][lang]) {
            el.textContent = translations[key][lang];
        }
    });

    // Update the HTML lang attribute
    document.documentElement.lang = lang === 'tet' ? 'tet' : lang;

    // Update the language switcher display
    updateLangSwitcherDisplay(lang);

    // Update page title
    const titles = {
        tet: "Critovao Ximenes - Portfólio Profesional",
        pt: "Critovao Ximenes - Portfólio Profissional",
        en: "Critovao Ximenes - Professional Portfolio",
        id: "Critovao Ximenes - Portofolio Profesional"
    };
    document.title = titles[lang];
}

/**
 * Update the visual state of the language switcher
 */
function updateLangSwitcherDisplay(lang) {
    const config = languageConfig[lang];
    const currentBtn = document.getElementById('currentLang');
    if (currentBtn) {
        currentBtn.innerHTML = `${config.flag} <span>${config.name}</span> <i class="fas fa-chevron-down"></i>`;
    }

    // Update active state in dropdown
    document.querySelectorAll('.lang-option').forEach(opt => {
        opt.classList.remove('active');
        if (opt.getAttribute('data-lang') === lang) {
            opt.classList.add('active');
        }
    });
}

/**
 * Initialize the language switcher
 */
function initLanguageSwitcher() {
    const switcher = document.getElementById('langSwitcher');
    const dropdown = document.getElementById('langDropdown');
    const currentBtn = document.getElementById('currentLang');

    if (!switcher || !dropdown || !currentBtn) return;

    // Toggle dropdown
    currentBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        switcher.classList.toggle('open');
    });

    // Handle language selection
    dropdown.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const lang = option.getAttribute('data-lang');
            applyTranslations(lang);
            switcher.classList.remove('open');
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        switcher.classList.remove('open');
    });

    // Apply saved language
    applyTranslations(currentLang);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
