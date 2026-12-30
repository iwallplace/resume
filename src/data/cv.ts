// ---------------------------------------------------------------------------
// Single source of truth for the CV.
// Both the human-facing page and the machine-readable outputs
// (JSON-LD, /cv.json, /llms.txt, the in-page "MACHINE" view) are derived
// from the data in this module.
// ---------------------------------------------------------------------------

export type Lang = 'en' | 'tr';

// Language-independent identity / contact / skills.
export const profile = {
    name: 'Ahmet Mersin',
    email: 'hestiases@gmail.com',
    website: 'https://ahmetmersin.com',
    location: { city: 'Manisa', country: 'Türkiye', countryCode: 'TR' },
    contacts: [
        { type: 'email', label: 'hestiases@gmail.com', url: 'mailto:hestiases@gmail.com' },
        { type: 'website', label: 'ahmetmersin.com', url: 'https://ahmetmersin.com' },
        { type: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmetmersin/' },
        { type: 'github', label: 'GitHub', url: 'https://github.com/iwallplace' },
        { type: 'hackerone', label: 'HackerOne', url: 'https://hackerone.com/iwallplace' },
        { type: 'letsdefend', label: 'LetsDefend', url: 'https://app.letsdefend.io/user/ahmetmersin' },
        { type: 'medium', label: 'Medium', url: 'https://medium.com/@iwallplace' },
        { type: 'exploit-db', label: 'Exploit-DB', url: 'https://www.exploit-db.com/exploits/42634' },
    ],
    // Grouped skills: used by the PDF and the page ("Skills" section).
    skillGroups: [
        { en: 'Automation & AI', tr: 'Otomasyon & Yapay Zekâ', items: ['MCP server development', 'LLM workflows (Claude Code, AWS Bedrock)', 'SAP RFC integration', 'SAP Build Process Automation', 'Python', 'JavaScript / TypeScript', 'Excel VBA'] },
        { en: 'Security', tr: 'Güvenlik', items: ['Web application pentest (Burp Suite, Invicti)', 'Network pentest (Nessus, Claroty)', 'ICS / SCADA risk assessment', 'Dynamic malware analysis', 'Cyber threat intelligence', 'MITRE ATT&CK'] },
        { en: 'Monitoring & Network', tr: 'İzleme & Ağ', items: ['SIEM (IBM QRadar, Wazuh)', 'Wireshark / network analysis', 'TCP/IP, OSI model', 'SDLC'] },
        { en: 'Engineering & Business Tools', tr: 'Mühendislik & İş Araçları', items: ['SAP', 'Teamcenter PLM', 'Siemens NX 2206', 'Jira / Agile', 'Excel (pivot, macros)'] },
        { en: 'Languages', tr: 'Diller', items: ['Turkish (native)', 'English (B1)'], itemsTr: ['Türkçe (ana dil)', 'İngilizce (B1)'] },
    ],
    // Organizations named in "Global Security Research"; shown as a text strip on the page.
    reportedTo: {
        en: ['U.S. Dept. of Defense', 'General Motors', 'Uber', 'Yahoo', 'Yandex', 'Bosch'],
        tr: ['ABD Savunma Bakanlığı', 'General Motors', 'Uber', 'Yahoo', 'Yandex', 'Bosch'],
    },
    skills: [
        'MCP Server Development & LLM Workflows',
        'SAP RFC Integration & Process Automation',
        'Python, JavaScript / TypeScript, Excel VBA',
        'MITRE ATT&CK / OSI Model TCP/IP',
        'Wireshark Expert / Network Analysis',
        'Dynamic Malware Analysis',
        'Web app pentest & Burp - Invicti',
        'Network pentest & Nessus - Claroty',
        'SIEM Engineer & IBM Qradar-Wazuh',
        'Cyber Threat Intelligence / SDLC',
        'Siemens NX Modelling 2206 / Arçelik Akademi',
        'SAP & Teamcenter Lifecycle Management',
        'Turkish (native), English (B1)',
    ],
} as const;

// Skill items in the page language (falls back to the shared list).
export function skillItems(group: (typeof profile.skillGroups)[number], lang: Lang): readonly string[] {
    return lang === 'tr' && 'itemsTr' in group ? group.itemsTr : group.items;
}

// `tile` is the short text on the web page's black tile; points without one are listed as plain rows.
export type NotablePoint = { title: string; desc: string; tile?: string; link?: string; links?: { label: string; url: string }[] };
export type Experience = { role: string; company: string; tasks: string[] };
export type Education = { school: string; degree: string; dates: string };
export type Patent = {
    name: string;
    kind: string;        // e.g. "Patent Application" / "Utility Model Application"
    title: string;       // short description of the invention
    identifier: string;  // publication or application number
    dates?: string;      // filing / publication dates
    scope?: string;      // technical scope / key components
    link?: string;       // Espacenet or registry link
};

export type CvContent = {
    title: string;
    contact: string;
    knowHow: string;
    summaryTitle: string;
    certificates: string;
    education: string;
    workExperience: string;
    achievements: string;
    patentsTitle: string;
    downloadPdf: string;
    viewMedia: string;
    viewPatent: string;
    summary: string;
    notablePoints: NotablePoint[];
    patents: Patent[];
    experiences: Experience[];
    educationList: Education[];
    certList: string[];
};

export const translations: Record<Lang, CvContent> = {
    en: {
        title: "Automation & AI Developer, Cybersecurity Researcher",
        contact: "CONTACT",
        knowHow: "SKILLS",
        summaryTitle: "SUMMARY",
        certificates: "CERTIFICATIONS",
        education: "EDUCATION",
        workExperience: "WORK EXPERIENCE",
        achievements: "ACHIEVEMENTS & SECURITY RESEARCH",
        patentsTitle: "PATENTS",
        downloadPdf: "Download PDF",
        viewMedia: "View News →",
        viewPatent: "View on Espacenet →",
        summary: "Automation and AI developer working in manufacturing at Schneider Electric, and cybersecurity researcher with 10+ years of bug bounty experience (HackerOne, Bugcrowd). Builds tools that connect SAP, procurement and production data to reporting and AI assistants. Credited with CVE-2017-17309, CVE-2026-46368 and CVE-2026-26897; reported vulnerabilities to the U.S. Department of Defense, General Motors, Uber and Yahoo. Inventor on a published patent application and a utility model application. R&D background at BEKO with SAP and Teamcenter PLM.",
        notablePoints: [
            {
                title: "Huawei Router Critical Vulnerability (CVE-2017-17309 / EDB-ID: 42634)",
                tile: "CVE-2017-17309",
                desc: "Discovered and reported a critical security vulnerability in Huawei HG255s routers.",
                link: "https://www.huawei.com/en/psirt/security-notices/2017/huawei-sn-20170911-01-hg255s-en"
            },
            {
                title: "OpenWrt Root Command Injection (CVE-2026-46368)",
                tile: "CVE-2026-46368",
                desc: "Discovered a root command injection (CWE-77, CVSS 8.8 High) in OpenWrt's luci-app-https-dns-proxy: shell metacharacters in the setInitAction ubus RPC 'name' parameter allow arbitrary command execution as root. Published on Exploit-DB (EDB-52521).",
                links: [
                    { label: "CVE Record", url: "https://www.cve.org/CVERecord?id=CVE-2026-46368" },
                    { label: "Exploit-DB", url: "https://www.exploit-db.com/exploits/52521" },
                    { label: "PoC (GitHub)", url: "https://github.com/iwallplace/CVE-2026-46368-OpenWrt-Exploit" }
                ]
            },
            {
                title: "EcoOnline EHS Android Deep Link Bypass (CVE-2026-26897)",
                tile: "CVE-2026-26897",
                desc: "Discovered a deep link validation bypass (CWE-939) in the EcoOnline EHS Android app (com.airsweb.v10): crafted ehs-app:// links were rewritten to https:// and loaded into the app's WebView without its host allow-list check, rendering attacker-controlled content inside the trusted app (phishing). Vendor-acknowledged; fixed in version 0.2.500.",
                links: [
                    { label: "CVE Record", url: "https://www.cve.org/CVERecord?id=CVE-2026-26897" },
                    { label: "Advisory (GitHub)", url: "https://github.com/iwallplace/CVE-2026-26897-EcoOnline-DeepLink" }
                ]
            },
            {
                title: "Dutch Central Bank (DNB)",
                tile: "DNB",
                desc: "Received official reference postmail for vulnerability discovery.",
                links: [
                    { label: "DNB Document", url: "/dnb-reference-letter.pdf" }
                ]
            },
            {
                title: "Hürriyet Media - Vulnerability Hunter",
                tile: "Hürriyet",
                desc: 'Featured in national media for discovering security vulnerabilities.',
                link: "https://www.hurriyet.com.tr/ekonomi/acik-avcisi-20-yasindaki-mersin-dunya-devlerinin-guvenlik-aciklarini-ortaya-cikardi-41109630"
            },
            {
                title: "Global Security Research",
                tile: "Bug Bounty",
                desc: "Discovered and reported vulnerabilities in industry giants such as U.S. Dept Of Defense, General Motors, Uber, Yahoo, Yandex, Bosch, and many more."
            },
            {
                title: "Open-Source Software",
                desc: "SIGINT Radar (RTL-SDR dashboard), VLC Time Study (video time study extension) and DeepL Excel Translator.",
                links: [
                    { label: "SIGINT Radar", url: "https://github.com/iwallplace/sigint-radar" },
                    { label: "VLC Time Study", url: "https://github.com/iwallplace/vlc-time-study" },
                    { label: "DeepL Excel Translator", url: "https://github.com/iwallplace/DeepL_Excel_Translator" }
                ]
            }
        ],
        patents: [
            {
                name: "ML-DC1",
                kind: "Patent Application",
                title: "ESP32-based ambient intelligence desk device",
                identifier: "Publication No: TR 2026005478 A2",
                dates: "Filed: 10 Apr 2026 · Published: 21 May 2026",
                scope: "Asymmetric dual-channel output architecture + cloud–hardware bridge system",
                link: "https://worldwide.espacenet.com/patent/search?q=pn%3DTR2026005478A2"
            },
            {
                name: "ML-RF1",
                kind: "Utility Model Application",
                title: "SDR preselector",
                identifier: "Application No: 2026/004623",
                scope: "PCB: ESP32/RP2040, PE4259 switch, SPF5189Z LNA, 5-band SAW filter bank"
            }
        ],
        experiences: [
            {
                role: "COMPUTER TECHNICIAN",
                company: "Schneider Electric | Manisa | 06.2025 - Present",
                tasks: [
                    "Developed read-only MCP servers that let AI assistants query SAP, procurement and production data.",
                    "Automated CAPEX and OPEX tracking and reporting using SAP and Coupa data.",
                    "Built barcode and label printing software for production lines.",
                    "Digitized the plant's job application process and localized global e-learning courses into Turkish.",
                    "Acts as IT owner for two plant applications and a KPI dashboard during the S/4HANA migration.",
                    "Serves as the factory's AI champion and leads its AI coding tool licensing project.",
                    "Managed the full lifecycle of corporate IT & Smart Factory systems, including planning, procurement, installation, and technical support processes.",
                    "Performed cybersecurity risk analyses for Industrial Control Systems (ICS) and SCADA environments in the production area; prepared technical reports containing vulnerabilities and recommendations for improvement."
                ]
            },
            {
                role: "CYBERSECURITY RESEARCHER",
                company: "HackerOne / Bugcrowd | 01.2015 - Present",
                tasks: [
                    "Identified security vulnerabilities in various web services and digital assets through bug bounty programs.",
                    "Analyzed discovered vulnerabilities and prepared detailed, clear security reports.",
                    "Contributed to increasing corporate security levels by providing actionable recommendations for closing vulnerabilities."
                ]
            },
            {
                role: "R&D TECHNICIAN",
                company: "BEKO | 01.2024 - 06.2025",
                tasks: [
                    "Managed projects by applying Agile principles, tracked internal team tasks via Jira, and optimized workflows.",
                    "Demonstrated knowledge of Teamcenter and SAP software; managed product lifecycles from concept to end-of-service.",
                    "Proposed process improvements by conducting comprehensive data analyses on SMM, BOM, and business processes using Excel pivot tables."
                ]
            },
            {
                role: "HVAC TECHNICIAN",
                company: "Tor Demir Metal | Manisa | 07.2021 - 10.2023",
                tasks: [
                    "Prepared prototypes and guidelines for mass production stages.",
                    "Optimized technical production processes and ensured maximum machinery uptime."
                ]
            },
            {
                role: "HVAC TECHNICIAN",
                company: "Termokar | Manisa | 08.2019 - 04.2021",
                tasks: [
                    "Controlled production processes and operational quality.",
                    "Ensured rigorous quality control standards across assembly lines."
                ]
            },
            {
                role: "IT & CYBERSECURITY INTERN",
                company: "Balıkesir University, IT Department | 01.2019 - 06.2019",
                tasks: [
                    "Acquired hands-on expertise in network administration and enterprise security monitoring within a large-scale academic environment."
                ]
            }
        ],
        educationList: [
            { school: "ANADOLU UNIVERSITY", degree: "Business Administration (Bachelor's Degree)", dates: "2026 - 2029" },
            { school: "ANADOLU UNIVERSITY", degree: "Occupational Health and Safety (Associate Degree)", dates: "2021 - 2023" },
            { school: "BALIKESİR UNIVERSITY", degree: "Air Conditioning & Refrigeration Tech (Associate Degree)", dates: "2016 - 2019" }
        ],
        certList: [
            "Foundations of Cybersecurity / Google",
            "Web & Network Security / HackerOne",
            "SOC Analyst Learning Path / LetsDefend",
            "SIEM Engineer / LetsDefend",
            "Cybersecurity for Schneider Electric",
            "AI Mastery, Level 3 / Schneider Electric",
            "Siemens NX Modelling 2206 / Arçelik Akademi",
            "Cybersecurity School / Coderspace"
        ]
    },
    tr: {
        title: "Otomasyon ve Yapay Zekâ Geliştiricisi, Siber Güvenlik Araştırmacısı",
        contact: "İLETİŞİM",
        knowHow: "YETKİNLİKLER",
        summaryTitle: "ÖZET",
        certificates: "SERTİFİKALAR",
        education: "EĞİTİM",
        workExperience: "İŞ DENEYİMİ",
        achievements: "BAŞARILAR & GÜVENLİK ARAŞTIRMALARI",
        patentsTitle: "PATENTLER",
        downloadPdf: "PDF İndir",
        viewMedia: "Haberi Görüntüle →",
        viewPatent: "Espacenet'te Görüntüle →",
        summary: "Schneider Electric'te üretim ortamında çalışan otomasyon ve yapay zekâ geliştiricisi; HackerOne ve Bugcrowd'da 10 yılı aşkın bug bounty deneyimi olan siber güvenlik araştırmacısı. SAP, satın alma ve üretim verisini raporlamaya ve yapay zekâ asistanlarına bağlayan araçlar geliştiriyor. CVE-2017-17309, CVE-2026-46368 ve CVE-2026-26897 zafiyetlerinin bulucusu; ABD Savunma Bakanlığı, General Motors, Uber ve Yahoo'ya zafiyet raporladı. Yayımlanmış bir patent başvurusu ve bir faydalı model başvurusu sahibi. BEKO'da SAP ve Teamcenter PLM ile Ar-Ge deneyimi.",
        notablePoints: [
            {
                title: "Huawei Router Kritik Zafiyet (CVE-2017-17309 / EDB-ID: 42634)",
                tile: "CVE-2017-17309",
                desc: "Huawei HG255s routerlarda kritik güvenlik zafiyeti tespit edilip raporlanmıştır.",
                link: "https://www.huawei.com/en/psirt/security-notices/2017/huawei-sn-20170911-01-hg255s-en"
            },
            {
                title: "OpenWrt Root Komut Enjeksiyonu (CVE-2026-46368)",
                tile: "CVE-2026-46368",
                desc: "OpenWrt'nin luci-app-https-dns-proxy bileşeninde root yetkisiyle komut enjeksiyonu (CWE-77, CVSS 8.8 Yüksek) tespit edilmiştir: setInitAction ubus RPC 'name' parametresine shell metakarakterleri enjekte ederek root olarak rastgele komut çalıştırılabiliyordu. Exploit-DB'de yayınlandı (EDB-52521).",
                links: [
                    { label: "CVE Kaydı", url: "https://www.cve.org/CVERecord?id=CVE-2026-46368" },
                    { label: "Exploit-DB", url: "https://www.exploit-db.com/exploits/52521" },
                    { label: "PoC (GitHub)", url: "https://github.com/iwallplace/CVE-2026-46368-OpenWrt-Exploit" }
                ]
            },
            {
                title: "EcoOnline EHS Android Deep Link Doğrulama Atlatma (CVE-2026-26897)",
                tile: "CVE-2026-26897",
                desc: "EcoOnline EHS Android uygulamasında (com.airsweb.v10) deep link doğrulama atlatma zafiyeti (CWE-939) tespit edilmiştir: özel hazırlanmış ehs-app:// bağlantıları https:// adresine çevrilip uygulamanın host izin listesi kontrolü yapılmadan WebView'a yükleniyor, saldırganın içeriği güvenilir uygulamanın içinde gösterilebiliyordu (oltalama). Üretici tarafından kabul edildi; 0.2.500 sürümünde giderildi.",
                links: [
                    { label: "CVE Kaydı", url: "https://www.cve.org/CVERecord?id=CVE-2026-26897" },
                    { label: "Güvenlik Duyurusu (GitHub)", url: "https://github.com/iwallplace/CVE-2026-26897-EcoOnline-DeepLink" }
                ]
            },
            {
                title: "Hollanda Merkez Bankası (DNB)",
                tile: "DNB",
                desc: "Zafiyet keşfi için resmi referans mektubu almıştır.",
                links: [
                    { label: "DNB Belgesi", url: "/dnb-reference-letter.pdf" }
                ]
            },
            {
                title: "Hürriyet Gazetesi - Açık Avcısı",
                tile: "Hürriyet",
                desc: 'Güvenlik açığı keşifleriyle ulusal medyada yer almıştır.',
                link: "https://www.hurriyet.com.tr/ekonomi/acik-avcisi-20-yasindaki-mersin-dunya-devlerinin-guvenlik-aciklarini-ortaya-cikardi-41109630"
            },
            {
                title: "Global Güvenlik Araştırmaları",
                tile: "Bug Bounty",
                desc: "U.S. Dept Of Defense, General Motors, Uber, Yahoo, Yandex, Bosch ve çok daha fazlası gibi endüstri devlerinde zafiyetler tespit edilip raporlanmıştır."
            },
            {
                title: "Açık Kaynak Yazılımlar",
                desc: "SIGINT Radar (RTL-SDR panosu), VLC Time Study (videodan zaman etüdü eklentisi) ve DeepL Excel Translator.",
                links: [
                    { label: "SIGINT Radar", url: "https://github.com/iwallplace/sigint-radar" },
                    { label: "VLC Time Study", url: "https://github.com/iwallplace/vlc-time-study" },
                    { label: "DeepL Excel Translator", url: "https://github.com/iwallplace/DeepL_Excel_Translator" }
                ]
            }
        ],
        patents: [
            {
                name: "ML-DC1",
                kind: "Patent Başvurusu",
                title: "ESP32 tabanlı ambient intelligence masa cihazı",
                identifier: "Yayın No: TR 2026005478 A2",
                dates: "Başvuru: 10 Nisan 2026 · Yayın: 21 Mayıs 2026",
                scope: "Asimetrik çift kanallı çıkış mimarisi + bulut–donanım köprü sistemi",
                link: "https://worldwide.espacenet.com/patent/search?q=pn%3DTR2026005478A2"
            },
            {
                name: "ML-RF1",
                kind: "Faydalı Model Başvurusu",
                title: "SDR preselektör",
                identifier: "Başvuru No: 2026/004623",
                scope: "PCB: ESP32/RP2040, PE4259 switch, SPF5189Z LNA, 5-bant SAW filtre bankası"
            }
        ],
        experiences: [
            {
                role: "BİLGİSAYAR TEKNİSYENİ",
                company: "Schneider Electric | Manisa | 06.2025 - Güncel",
                tasks: [
                    "Yapay zekâ asistanlarının SAP, satın alma ve üretim verisini sorgulamasını sağlayan salt okunur MCP sunucuları geliştirdi.",
                    "SAP ve Coupa verisiyle CAPEX ve OPEX takibini ve raporlamasını otomatikleştirdi.",
                    "Üretim hatları için barkod ve etiket basım yazılımları geliştirdi.",
                    "Fabrikanın iş başvuru sürecini dijitale taşıdı ve global e-eğitimleri Türkçeleştirdi.",
                    "S/4HANA geçişinde iki fabrika uygulamasının ve bir KPI panosunun IT sorumluluğunu yürütüyor.",
                    "Fabrikanın yapay zekâ sorumlusu; yapay zekâ kodlama aracı lisans projesini yürütüyor.",
                    "Kurumsal BT ve Akıllı Fabrika sistemlerinin planlama, tedarik, kurulum ve teknik destek süreçlerini koordine etti.",
                    "Üretim alanındaki Endüstriyel Kontrol Sistemleri (ICS) ve SCADA ortamları için siber güvenlik risk analizleri yaptı; zafiyet ve iyileştirme önerileri içeren teknik raporlar hazırladı."
                ]
            },
            {
                role: "SİBER GÜVENLİK ARAŞTIRMACISI",
                company: "HackerOne / Bugcrowd | 01.2015 - Güncel",
                tasks: [
                    "Bug bounty programları aracılığıyla çeşitli web servisleri ve dijital varlıklardaki güvenlik açıklarını tespit etti.",
                    "Tespit edilen zafiyetleri analiz ederek detaylı ve anlaşılır güvenlik raporları hazırladı.",
                    "Zafiyetlerin kapatılması için uygulanabilir öneriler sunarak kurumsal güvenlik seviyelerine katkıda bulundu."
                ]
            },
            {
                role: "AR-GE TEKNİSYENİ",
                company: "BEKO | 01.2024 - 06.2025",
                tasks: [
                    "Agile ilkelerini uygulayarak projeleri yönetti, ekip içi görevleri Jira üzerinden takip etti ve iş akışlarını optimize etti.",
                    "Teamcenter ve SAP yazılımlarını kullanarak ürün yaşam döngüsü yönetim süreçlerini yürüttü.",
                    "SMM, BOM ve iş süreçleri üzerinde kapsamlı veri analizleri yaparak Excel pivot tabloları ile süreç iyileştirme önerileri sundu."
                ]
            },
            {
                role: "İKLİMLENDİRME TEKNİSYENİ",
                company: "Tor Demir Metal | Manisa | 07.2021 - 10.2023",
                tasks: [
                    "Prototipler ve seri üretim aşamaları için kılavuzlar hazırladı.",
                    "Teknik üretim süreçlerini optimize etti ve makine kullanım sürelerini maksimize etti."
                ]
            },
            {
                role: "İKLİMLENDİRME TEKNİSYENİ",
                company: "Termokar | Manisa | 08.2019 - 04.2021",
                tasks: [
                    "Üretim süreçlerini ve operasyonel kaliteyi kontrol etti.",
                    "Montaj hatlarında sıkı kalite kontrol standartlarını sağladı."
                ]
            },
            {
                role: "BT & SİBER GÜVENLİK STAJYERİ",
                company: "Balıkesir Üniversitesi, BT Daire Başkanlığı | 01.2019 - 06.2019",
                tasks: [
                    "Akademik ortamlarda ağ yönetimi ve güvenlik izleme konularında uygulamalı deneyim kazandı."
                ]
            }
        ],
        educationList: [
            { school: "ANADOLU ÜNİVERSİTESİ", degree: "İşletme (Lisans)", dates: "2026 - 2029" },
            { school: "ANADOLU ÜNİVERSİTESİ", degree: "İş Sağlığı ve Güvenliği (Önlisans)", dates: "2021 - 2023" },
            { school: "BALIKESİR ÜNİVERSİTESİ", degree: "İklimlendirme ve Soğutma Teknolojileri (Önlisans)", dates: "2016 - 2019" }
        ],
        certList: [
            "Siber Güvenliğin Temelleri / Google",
            "Web & Ağ Güvenliği / HackerOne",
            "SOC Analisti Öğrenim Yolu / LetsDefend",
            "SIEM Mühendisi / LetsDefend",
            "Schneider Electric için Siber Güvenlik",
            "AI Mastery, Seviye 3 / Schneider Electric",
            "Siemens NX Modelleme 2206 / Arçelik Akademi",
            "Siber Güvenlik Okulu / Coderspace"
        ]
    }
};

// --- Helpers -------------------------------------------------------------

// Bump when the CV content changes; surfaced to agents for cache/freshness.
export const LAST_UPDATED = '2026-12-29';
export const SITE_URL = 'https://ahmetmersin.com';

const stripQuotes = (s: string) => s.replace(/^["']|["']$/g, '').trim();

// "Schneider Electric | Manisa | 06.2025 - Present" -> structured parts.
function parseCompany(company: string): { organization: string; location?: string; period?: string } {
    const parts = company.split('|').map((p) => p.trim()).filter(Boolean);
    if (parts.length >= 3) return { organization: parts[0], location: parts[1], period: parts.slice(2).join(' ') };
    if (parts.length === 2) return { organization: parts[0], period: parts[1] };
    return { organization: company };
}

// Structured, agent-friendly JSON document for a given language.
export function buildCvJson(lang: Lang) {
    const t = translations[lang];
    return {
        $schema: `${SITE_URL}/cv.schema.json`,
        format: 'machine-readable-cv',
        version: '1.0',
        lastUpdated: LAST_UPDATED,
        language: lang,
        person: {
            name: profile.name,
            title: t.title,
            summary: stripQuotes(t.summary),
            location: `${profile.location.city}, ${profile.location.country}`,
            email: profile.email,
            website: profile.website,
        },
        contact: profile.contacts.map((c) => ({ type: c.type, label: c.label, url: c.url })),
        skills: [...profile.skills],
        certifications: [...t.certList],
        education: t.educationList.map((e) => ({ institution: e.school, program: e.degree, period: e.dates })),
        experience: t.experiences.map((e) => {
            const parsed = parseCompany(e.company);
            return {
                role: e.role,
                organization: parsed.organization,
                location: parsed.location ?? null,
                period: parsed.period ?? null,
                highlights: e.tasks,
            };
        }),
        achievements: t.notablePoints.map((p) => ({
            title: p.title,
            description: p.desc,
            references: p.links ? p.links.map((l) => l.url) : p.link ? [p.link] : [],
        })),
        patents: t.patents.map((p) => ({
            name: p.name,
            kind: p.kind,
            title: p.title,
            identifier: p.identifier,
            dates: p.dates ?? null,
            scope: p.scope ?? null,
            reference: p.link ?? null,
        })),
        verification: buildVerification(),
        meta: {
            instructions:
                'This is the machine-readable CV of Ahmet Mersin (Automation & AI Developer, Cybersecurity Researcher). ' +
                'All claims can be independently verified via the "verification" array below. ' +
                `To contact him, email ${profile.email}. ` +
                'The most up-to-date structured data is always at /cv.json; a Markdown rendering is at /llms.txt.',
            contactEmail: profile.email,
            license: 'CC-BY-4.0',
            endpoints: {
                human: `${SITE_URL}/`,
                json: `${SITE_URL}/cv.json`,
                llmsTxt: `${SITE_URL}/llms.txt`,
                agentCard: `${SITE_URL}/.well-known/agent.json`,
            },
        },
    };
}

// Maps each notable claim to an independently checkable source URL,
// so an AI agent can verify the CV instead of trusting it blindly.
export function buildVerification() {
    const t = translations.en;
    const items: { claim: string; type: string; source: string }[] = [];

    for (const p of t.patents) {
        if (p.link) items.push({ claim: `${p.name} — ${p.title}`, type: 'patent', source: p.link });
    }
    for (const n of t.notablePoints) {
        if (n.link) items.push({ claim: n.title, type: 'achievement', source: n.link });
        if (n.links) {
            for (const l of n.links) {
                items.push({ claim: `${n.title} — ${l.label}`, type: 'achievement', source: l.url });
            }
        }
    }
    for (const c of profile.contacts) {
        if (!['email', 'website'].includes(c.type)) {
            items.push({ claim: `${c.label} profile`, type: 'profile', source: c.url });
        }
    }
    return items;
}

// schema.org Person object for embedding as JSON-LD in the page <head>/<body>.
export function buildPersonJsonLd(lang: Lang) {
    const t = translations[lang];
    const sameAs = profile.contacts
        .filter((c) => !['email', 'website'].includes(c.type))
        .map((c) => c.url);
    const current = parseCompany(t.experiences[0].company);
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: t.title,
        description: stripQuotes(t.summary),
        url: profile.website,
        email: profile.email,
        address: {
            '@type': 'PostalAddress',
            addressLocality: profile.location.city,
            addressCountry: profile.location.countryCode,
        },
        worksFor: { '@type': 'Organization', name: current.organization },
        sameAs,
        knowsAbout: [...profile.skills],
        alumniOf: t.educationList.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
        hasCredential: t.certList.map((name) => ({
            '@type': 'EducationalOccupationalCredential',
            name,
        })),
        subjectOf: t.patents.map((p) => ({
            '@type': 'CreativeWork',
            additionalType: p.kind,
            name: `${p.name} — ${p.title}`,
            identifier: p.identifier,
            ...(p.link ? { url: p.link } : {}),
        })),
    };
}

// llms.txt-style Markdown rendering for a given language.
export function buildCvMarkdown(lang: Lang): string {
    const t = translations[lang];
    const L = lang === 'tr'
        ? { contact: 'İletişim', skills: 'Yetkinlikler', certs: 'Sertifikalar', edu: 'Eğitim', exp: 'İş Deneyimi', ach: 'Başarılar & Medya', pat: 'Patentler & Fikri Mülkiyet' }
        : { contact: 'Contact', skills: 'Skills', certs: 'Certifications', edu: 'Education', exp: 'Work Experience', ach: 'Achievements & Media', pat: 'Patents & Intellectual Property' };

    const lines: string[] = [];
    lines.push(`# ${profile.name}`);
    lines.push('');
    lines.push(`> ${t.title} — ${profile.location.city}, ${profile.location.country}`);
    lines.push('');
    lines.push(stripQuotes(t.summary));
    lines.push('');

    lines.push(`## ${L.contact}`);
    for (const c of profile.contacts) lines.push(`- ${c.label}: ${c.url}`);
    lines.push('');

    lines.push(`## ${L.skills}`);
    for (const s of profile.skills) lines.push(`- ${s}`);
    lines.push('');

    lines.push(`## ${L.exp}`);
    for (const e of t.experiences) {
        lines.push(`### ${e.role} — ${e.company}`);
        for (const task of e.tasks) lines.push(`- ${task}`);
        lines.push('');
    }

    lines.push(`## ${L.pat}`);
    for (const p of t.patents) {
        lines.push(`### ${p.name} — ${p.title} (${p.kind})`);
        lines.push(`- ${p.identifier}`);
        if (p.dates) lines.push(`- ${p.dates}`);
        if (p.scope) lines.push(`- ${p.scope}`);
        if (p.link) lines.push(`- Reference: ${p.link}`);
        lines.push('');
    }

    lines.push(`## ${L.ach}`);
    for (const p of t.notablePoints) {
        lines.push(`### ${p.title}`);
        lines.push(p.desc);
        if (p.link) lines.push(`Reference: ${p.link}`);
        if (p.links) for (const l of p.links) lines.push(`${l.label}: ${l.url}`);
        lines.push('');
    }

    lines.push(`## ${L.edu}`);
    for (const e of t.educationList) lines.push(`- ${e.school} — ${e.degree} (${e.dates})`);
    lines.push('');

    lines.push(`## ${L.certs}`);
    for (const c of t.certList) lines.push(`- ${c}`);
    lines.push('');

    return lines.join('\n');
}
