export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  motif: "boardwalk" | "spiral" | "shield";
}

export interface ProjectItem {
  id: string;
  name: string;
  category: "Digital Presence" | "Performance & Growth" | "Creative Solutions";
  summary: string;
  tags: string[];
  palette: [string, string, string];
  photo?: string;
  accentLabel: string;
  metrics: { label: string; value: string }[];
}

/* Structured article body: each block renders as one typographic unit on the
   article page (/blog/[slug]). Paragraph and list text may use **bold** markup. */
export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; text: string }
  | { type: "stat"; value: string; label: string };

export interface BlogPost {
  id: string;
  slug: string;
  /** English (default language of the site). Indonesian versions live in
      titleId / excerptId / bodyId. */
  title: string;
  excerpt: string;
  body: ArticleBlock[];
  /** Indonesian versions of title / excerpt / body. */
  titleId: string;
  excerptId: string;
  bodyId: ArticleBlock[];
  type: string;
  categories: string[];
  /** ISO date, e.g. "2026-12-04". Render with formatDateId(). */
  date: string;
  readTime: string;
  readingMinutes: number;
  author: string;
  palette: [string, string];
  photo?: string;
  sources: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  company: string;
  monogram: string;
}

export interface BondPillar {
  id: string;
  title: string;
  description: string;
  caption: string;
  palette: [string, string, string];
  photo?: string;
}

const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

/** "2026-12-04" -> "4 Desember 2026". */
export function formatDateId(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d || m < 1 || m > 12) return iso;
  return `${d} ${MONTHS_ID[m - 1]} ${y}`;
}

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2026-12-04" -> "December 4, 2026" (English counterpart of formatDateId). */
export function formatDateEn(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d || m < 1 || m > 12) return iso;
  return `${MONTHS_EN[m - 1]} ${d}, ${y}`;
}

/** Category display label in English. The underlying category values stay
    Indonesian so the listing filter keeps working. */
export function categoryLabelEn(category: string): string {
  return category === "Bisnis" ? "Business" : category;
}

/** "5 min read" from reading minutes (English counterpart of readTime). */
export function readTimeEn(minutes: number): string {
  return `${minutes} min read`;
}

export const SITE_BRAND = {
  name: "Agats",
  wordmark: "agats",
  taglineLine1: "Crafted from Papua,",
  taglineLine2: "bold motion DNA",
  phonetic: "[ah-gahts] noun ● Papua",
  definitionPrefix: "The name ",
  definitionWord: "agats",
  definitionMiddle: " honors the boardwalk town of ",
  definitionAccent: "Asmat, South Papua",
  definitionSuffix: "—where wooden bridges and timeless craft connect communities.",
  transitionLine1: "CRAFTED FROM PAPUA",
  transitionLine2: "BOLD MOTION DNA",
};

export const HERO_WORDS = ["all-in-one", "creative", "digital", "branding"];

export const SERVICES: ServiceItem[] = [
  {
    id: "performance-growth",
    title: "Performance & Growth",
    description:
      "We track, measure, and optimize every touchpoint to build durable momentum.",
    tags: [
      "Digital advertising strategy",
      "Analytics & reporting",
      "Campaign tracking & optimization",
      "Conversion rate optimization (CRO)",
      "SEO",
      "Email marketing",
      "Web design & development",
    ],
    motif: "spiral",
  },
  {
    id: "creative-solutions",
    title: "CREATIVE SOLUTIONS",
    description:
      "We help you define who you are, what you stand for, and how to express it boldly.",
    tags: [
      "Brand identity",
      "Social media presence strategy",
      "Creative concepts",
      "ATL & OOH campaigns",
      "Integrated campaigns",
    ],
    motif: "shield",
  },
  {
    id: "digital-presence",
    title: "Digital Presence",
    description:
      "We connect your brand with the right audience through thoughtful digital storytelling.",
    tags: [
      "Social media management",
      "Content creation",
      "Community management",
      "Influencer marketing",
      "Digital campaigns",
      "Online & offline activations",
    ],
    motif: "boardwalk",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "client-one",
    photo: "photo-1496181133206-80ce9b88a853",
    name: "CLIENT ONE",
    category: "Digital Presence",
    summary:
      "We built a playful, instantly recognizable digital identity for Client One. Through expressive visuals, crisp copywriting, and curated creator partnerships, we turned everyday moments into a memorable brand launch.",
    tags: [
      "Social Media",
      "Influencer Marketing",
      "Creative Concepts",
      "Digital Advertising",
      "Creative Campaigns",
      "Copywriting",
      "Graphic Design",
    ],
    palette: ["#DCECE4", "#B8D9CA", "#0F7A55"],
    accentLabel: "BRAND LAUNCH 01",
    metrics: [
      { label: "Campaign Reach", value: "2.4M+" },
      { label: "Engagement Lift", value: "+64%" },
    ],
  },
  {
    id: "client-two",
    photo: "photo-1760180139823-527522243bae",
    name: "CLIENT TWO",
    category: "Creative Solutions",
    summary:
      "Following the rebrand of Client Two, we designed an integrated awareness campaign built to make community impact visible and deeply human across digital channels, press, and out-of-home formats.",
    tags: [
      "Creative Concepts",
      "Creative Campaigns",
      "PR",
      "Graphic Design",
      "OOH",
      "Social Media",
      "Digital Advertising",
    ],
    palette: ["#F9E2EC", "#F4C4D8", "#FF9EC4"],
    accentLabel: "AWARENESS 02",
    metrics: [
      { label: "Volunteer Signups", value: "3.1x" },
      { label: "Earned Media", value: "48 Stories" },
    ],
  },
  {
    id: "client-three",
    photo: "photo-1743228672550-8b8f22cf0031",
    name: "CLIENT THREE",
    category: "Performance & Growth",
    summary:
      "For Client Three's multi-market retail ecosystem, we paired always-on performance funnels with sharp editorial storytelling—driving measurable e-commerce growth and sustained brand loyalty.",
    tags: [
      "Social Media",
      "Digital Advertising",
      "E-Commerce",
      "Copywriting",
      "Content Creation",
      "Creative Campaigns",
      "Graphic Design",
    ],
    palette: ["#E3EDE8", "#C3DDD0", "#0F7A55"],
    accentLabel: "RETAIL GROWTH 03",
    metrics: [
      { label: "ROAS Improvement", value: "+42%" },
      { label: "Repeat Orders", value: "+29%" },
    ],
  },
];

export const CLIENT_LOGOS = [
  { name: "NORTHLINE", style: "pill" as const },
  { name: "KINETA", style: "bubble" as const },
  { name: "SOLARIS", style: "arc" as const },
  { name: "VELOUR", style: "box" as const },
  { name: "CRESTED", style: "dot" as const },
  { name: "MONOLITH", style: "underline" as const },
  { name: "LUMINA", style: "pill" as const },
  { name: "VERDANT", style: "arc" as const },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "“A HIGHLY PROFESSIONAL AND SKILLED TEAM WHOSE COMMUNICATION IS WARM AND APPROACHABLE. FROM THE START, THEY BUILT TRUST AND CREATED A SENSE OF CLARITY WHILE KEEPING A FRIENDLY, HUMAN APPROACH. WE TRULY FELT LIKE PARTNERS, NOT JUST CLIENTS.”",
    author: "ELENA K., CLIENT ONE",
    company: "CLIENT ONE",
    monogram: "C1",
  },
  {
    id: "t-2",
    quote:
      "“THE COLLABORATION WAS MARKED BY HIGH-QUALITY, THOUGHTFUL, AND TIMELY DELIVERY ACROSS EVERY MILESTONE. COMMUNICATION WAS FAST AND TRANSPARENT, BUILT ON MUTUAL TRUST AND A CLEAR FOCUS ON MEASURABLE OUTCOMES.”",
    author: "MARKO V., CLIENT TWO",
    company: "CLIENT TWO",
    monogram: "C2",
  },
  {
    id: "t-3",
    quote:
      "“THEIR ABILITY TO PAIR SHARP ANALYTICS WITH BOLD CREATIVE DIRECTION CHANGED HOW WE LAUNCH CAMPAIGNS. EVERY SPRINT FELT ENERGIZED, DECISIVE, AND ROOTED IN REAL AUDIENCE INSIGHT.”",
    author: "SARA M., CLIENT THREE",
    company: "CLIENT THREE",
    monogram: "C3",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "pp-33-2026-checklist-data-pribadi",
    slug: "pp-33-2026-checklist-data-pribadi",
    photo: "photo-1551288049-bebda4e38f71",
    title: "PP 33/2026 Takes Effect on 16 January 2027: A Personal Data Checklist for Small Business Websites",
    titleId: "PP 33/2026 Berlaku 16 Januari 2027: Checklist Data Pribadi untuk Website Bisnis Kecil",
    excerpt:
      "PP 33/2026 takes full effect on 16 January 2027 — with no exemption for small businesses. Seven things you can sort out now, before enforcement really kicks in.",
    excerptId:
      "PP 33/2026 berlaku penuh 16 Januari 2027 — dan tidak ada pengecualian untuk usaha kecil. Tujuh hal yang bisa Anda bereskan sekarang, sebelum pengawasan benar-benar berjalan.",
    body: [
      {
        type: "paragraph",
        text: "Have you ever checked what data your website collects? Names and WhatsApp numbers from the contact form. Addresses and phone numbers from the checkout page. Email addresses from customers who signed up for the newsletter. All of that is personal data — and starting **16 January 2027**, how you collect it is regulated by law.",
      },
      {
        type: "paragraph",
        text: "That rule is **Government Regulation No. 33 of 2026 (PP 33/2026)**, the implementing regulation of the Personal Data Protection Law (UU PDP No. 27/2022). The regulation was enacted and promulgated on **16 July 2026**, and takes full effect on **16 January 2027**. From December 2026, that leaves about six weeks. Meanwhile, there is almost no content explaining this rule for small businesses — even though it touches nearly every business website.",
      },
      {
        type: "stat",
        value: "Jan 16, 2027",
        label: "PP 33/2026 takes full effect — about six weeks from December 2026",
      },
      {
        type: "heading",
        text: "“My business is small — surely this doesn't apply to me?”",
      },
      {
        type: "paragraph",
        text: "Unfortunately, it does. The rule makes no exception for small businesses. As long as your website collects data that can identify someone — a contact form, a checkout, a newsletter signup — your business acts as a **Personal Data Controller**. That means you are responsible for the data you collect, how you store it, and what happens if it leaks. Small businesses are actually the most vulnerable, because they usually have no legal team and no dedicated IT security team.",
      },
      {
        type: "heading",
        text: "What are the penalties for non-compliance?",
      },
      {
        type: "paragraph",
        text: "Administrative sanctions are tiered: written warnings, temporary suspension of data processing, deletion or destruction of data, and administrative fines of up to **2% of your annual revenue or income**.",
      },
      {
        type: "paragraph",
        text: "Separately, the PDP Law also provides criminal sanctions. Under Articles 67–68 of Law No. 27/2022: unlawfully obtaining/collecting or using personal data — up to 5 years in prison and/or a fine of up to **Rp5 billion**; disclosing personal data — up to 4 years and/or a fine of up to **Rp4 billion**; falsifying personal data — up to 6 years and/or a fine of up to **Rp6 billion**. For corporations, fines can reach **10x** those maximums (Article 70).",
      },
      {
        type: "quote",
        text: "These figures are not meant to scare you. The point is simple: this rule is serious.",
      },
      {
        type: "paragraph",
        text: "The good news is that the basic steps toward compliance are not as complicated as they sound.",
      },
      {
        type: "heading",
        text: "Checklist: seven things you can sort out now",
      },
      {
        type: "paragraph",
        text: "Here is a practical checklist. You don't have to finish everything today — but every box you tick is one less risk.",
      },
      {
        type: "list",
        items: [
          "**Publish an honest privacy policy.** Write it in plain language: what data you collect, what you use it for, how long you keep it, and who you share it with — for example, your payment provider or delivery service. Link to it from your website footer so anyone can find it easily.",
          "**Get valid consent.** Don't pre-tick consent boxes for customers; let customers tick them themselves — and keep proof of that consent. For newsletters, use double opt-in where possible: customers confirm by email that they genuinely want to hear from you.",
          "**Install a cookie consent banner.** If your website uses cookies for analytics or advertising, tell visitors and give them a choice. This is already standard on many websites, and visitors are increasingly used to it.",
          "**Secure your website.** Use HTTPS (an SSL certificate), update your CMS, themes, and plugins regularly, and limit who can access your website dashboard. Data breaches most often happen not because of sophisticated attacks, but because of long-known vulnerabilities that were never patched.",
          "**Prepare a plan for a data breach.** PP 33/2026 requires breach notification within **3×24 hours** to data subjects and to the Authority. Three days sounds like a long time, but in practice it disappears fast if you have no plan: who to contact, what to say, and how to stop the breach. Write this simple plan now, while things are still calm.",
          "**Learn the terms DPIA and DPO.** A DPIA (impact assessment) is required for high-risk data processing — for example, if you process data at a large scale or process sensitive data. A DPO (Data Protection Officer) must be appointed for certain types of processing. For most small businesses, neither may be mandatory today, but you need to know when they become mandatory as your business grows.",
          "**Clear out data you no longer need.** Don't keep customer data forever “just in case”. Delete data whose retention period has passed. The less data you store, the smaller your risk.",
        ],
      },
      {
        type: "stat",
        value: "3×24 hours",
        label: "deadline to notify a data breach to data subjects and the Authority",
      },
      {
        type: "heading",
        text: "One important note about timing",
      },
      {
        type: "paragraph",
        text: "The Personal Data Protection Authority — the body that will oversee this regulation — is still being established and is expected to become effective only around **2028**. The text of the regulation itself was not even available on the JDIH site in early September 2026.",
      },
      {
        type: "paragraph",
        text: "But don't use that as a reason to wait. The regulation has been enacted, its effective date is clear, and good data habits take time to build. Businesses that start now will be far calmer when oversight actually begins.",
      },
      {
        type: "heading",
        text: "Start with the easiest steps",
      },
      {
        type: "paragraph",
        text: "If the seven points above feel like a lot, start with the three highest-impact ones: publish a privacy policy, enable HTTPS and update regularly, and clean up data you no longer need. Those three steps alone close most of the common gaps on small business websites.",
      },
      {
        type: "paragraph",
        text: "And if you feel your website needs a review — from its privacy policy to its basic security — the Agats team can help check it. Not to scare you, but so you can head into 2027 with peace of mind.",
      },
      {
        type: "callout",
        text: "Disclaimer: This article is provided as general information and is not legal advice. Personal data protection rules keep evolving; for decisions specific to your business, consult a legal adviser.",
      },
    ],
    bodyId: [
      {
        type: "paragraph",
        text: "Pernahkah Anda memeriksa data apa saja yang dikumpulkan website Anda? Nama dan nomor WhatsApp dari form kontak. Alamat dan nomor telepon dari halaman checkout. Alamat email dari pelanggan yang mendaftar newsletter. Semua itu adalah data pribadi — dan mulai **16 Januari 2027**, cara Anda mengumpulkannya diatur oleh hukum.",
      },
      {
        type: "paragraph",
        text: "Aturan itu bernama **PP Nomor 33 Tahun 2026**, peraturan pelaksana dari UU Pelindungan Data Pribadi (UU PDP No. 27/2022). PP ini ditetapkan dan diundangkan pada **16 Juli 2026**, dan berlaku penuh pada **16 Januari 2027**. Dari Desember 2026, waktu yang tersisa tinggal sekitar enam minggu. Sementara itu, hampir tidak ada konten yang membahas aturan ini untuk usaha kecil — padahal aturan ini menyentuh hampir semua website bisnis.",
      },
      {
        type: "stat",
        value: "16 Jan 2027",
        label: "PP 33/2026 berlaku penuh — sekitar enam minggu dari Desember 2026",
      },
      {
        type: "heading",
        text: "\u201CUsaha saya kecil, masa iya kena aturan ini?\u201D",
      },
      {
        type: "paragraph",
        text: "Sayangnya, iya. Aturan ini tidak mengenal pengecualian untuk usaha kecil. Selama website Anda mengumpulkan data yang bisa mengidentifikasi seseorang — form kontak, checkout, pendaftaran newsletter — bisnis Anda berperan sebagai **Pengendali Data Pribadi**. Artinya, Anda bertanggung jawab atas data yang dikumpulkan, cara menyimpannya, dan apa yang terjadi kalau data itu bocor. Justru bisnis kecil yang paling rentan, karena biasanya tidak punya tim hukum dan tidak punya tim IT khusus keamanan.",
      },
      {
        type: "heading",
        text: "Apa sanksinya kalau tidak patuh?",
      },
      {
        type: "paragraph",
        text: "Sanksi administratifnya bertingkat: peringatan tertulis, penghentian sementara pemrosesan data, penghapusan atau pemusnahan data, dan denda administratif paling tinggi **2% dari pendapatan atau penerimaan tahunan** Anda.",
      },
      {
        type: "paragraph",
        text: "Terpisah dari itu, UU PDP juga mengenal sanksi pidana. Menurut Pasal 67–68 UU No. 27/2022: memperoleh/mengumpulkan atau menggunakan data pribadi secara melawan hukum — penjara paling lama 5 tahun dan/atau denda paling banyak **Rp5 miliar**; mengungkapkan data pribadi — penjara paling lama 4 tahun dan/atau denda paling banyak **Rp4 miliar**; memalsukan data pribadi — penjara paling lama 6 tahun dan/atau denda paling banyak **Rp6 miliar**. Untuk korporasi, dendanya bisa mencapai **10x lipat** dari maksimum tersebut (Pasal 70).",
      },
      {
        type: "quote",
        text: "Angka-angka ini bukan untuk menakut-nakuti. Tujuannya satu: aturan ini serius.",
      },
      {
        type: "paragraph",
        text: "Kabar baiknya, langkah dasar untuk patuh tidak serumit yang dibayangkan.",
      },
      {
        type: "heading",
        text: "Checklist: tujuh hal yang bisa Anda bereskan sekarang",
      },
      {
        type: "paragraph",
        text: "Berikut checklist praktisnya. Anda tidak harus menyelesaikan semuanya hari ini — tapi setiap poin yang dicentang adalah satu risiko yang berkurang.",
      },
      {
        type: "list",
        items: [
          "**Pasang kebijakan privasi yang jujur.** Tulis dengan bahasa yang mudah dipahami: data apa yang Anda kumpulkan, untuk apa, berapa lama disimpan, dan kepada siapa data itu dibagikan — misalnya penyedia pembayaran atau jasa pengiriman. Tautkan dari footer website Anda, supaya mudah ditemukan siapa pun.",
          "**Minta persetujuan yang sah.** Jangan mencentang kotak persetujuan secara otomatis untuk pelanggan; biarkan pelanggan sendiri yang mencentang — dan simpan bukti persetujuan itu. Untuk newsletter, gunakan double opt-in kalau bisa: pelanggan mengonfirmasi lewat email bahwa mereka memang mau menerima kabar dari Anda.",
          "**Pasang banner cookie consent.** Kalau website Anda memakai cookie untuk analitik atau iklan, beri tahu pengunjung dan beri mereka pilihan. Ini sudah menjadi standar di banyak website, dan pengunjung makin terbiasa dengannya.",
          "**Amankan website Anda.** Pakai HTTPS (sertifikat SSL), perbarui CMS, tema, dan plugin secara rutin, dan batasi siapa saja yang bisa masuk ke dashboard website Anda. Kebocoran data paling sering terjadi bukan karena serangan canggih, melainkan karena celah yang sudah lama dikenal tapi tidak pernah ditambal.",
          "**Siapkan rencana kalau data bocor.** PP 33/2026 mewajibkan notifikasi kebocoran data paling lambat **3×24 jam** kepada subjek data dan kepada Lembaga. Tiga hari terdengar lama, tapi dalam praktiknya waktu itu habis dengan cepat kalau Anda tidak punya rencana: siapa yang dihubungi, apa yang disampaikan, dan bagaimana kebocoran itu dihentikan. Tulis rencana sederhana ini sekarang, saat keadaan masih tenang.",
          "**Kenali istilah DPIA dan DPO.** DPIA (penilaian dampak) diwajibkan untuk pemrosesan data berisiko tinggi — misalnya kalau Anda memproses data dalam skala besar atau data sensitif. DPO (Data Protection Officer) wajib ditunjuk untuk jenis pemrosesan tertentu. Untuk kebanyakan bisnis kecil, keduanya mungkin belum wajib hari ini, tapi Anda perlu tahu kapan keduanya menjadi wajib seiring bisnis Anda tumbuh.",
          "**Bereskan data yang sudah tidak perlu.** Jangan menyimpan data pelanggan selamanya \u201Cuntuk jaga-jaga\u201D. Hapus data yang masa simpannya sudah lewat. Semakin sedikit data yang Anda simpan, semakin kecil risiko Anda.",
        ],
      },
      {
        type: "stat",
        value: "3×24 jam",
        label: "batas waktu notifikasi kebocoran data kepada subjek data dan Lembaga",
      },
      {
        type: "heading",
        text: "Satu catatan penting soal waktu",
      },
      {
        type: "paragraph",
        text: "Lembaga Pelindungan Data Pribadi — lembaga yang akan mengawasi aturan ini — masih dalam proses pembentukan dan diperkirakan baru efektif sekitar **2028**. Naskah PP ini pun sempat belum tampil di situs JDIH pada awal September 2026.",
      },
      {
        type: "paragraph",
        text: "Tapi jangan jadikan itu alasan menunda. Aturannya sudah ditetapkan, tanggal berlakunya sudah jelas, dan kebiasaan baik soal data butuh waktu untuk dibangun. Bisnis yang mulai sekarang akan jauh lebih tenang saat pengawasan benar-benar berjalan.",
      },
      {
        type: "heading",
        text: "Mulai dari yang paling mudah",
      },
      {
        type: "paragraph",
        text: "Kalau tujuh poin di atas terasa banyak, mulai dari tiga yang paling berdampak: pasang kebijakan privasi, aktifkan HTTPS dan update rutin, dan bersihkan data yang sudah tidak perlu. Tiga langkah itu saja sudah menutup sebagian besar celah yang umum di website bisnis kecil.",
      },
      {
        type: "paragraph",
        text: "Dan kalau Anda merasa website Anda perlu ditinjau — dari kebijakan privasi sampai keamanan dasarnya — tim Agats bisa membantu memeriksanya. Bukan untuk menakut-nakuti, tapi supaya Anda masuk ke 2027 dengan tenang.",
      },
      {
        type: "callout",
        text: "Disclaimer: Artikel ini disusun sebagai informasi umum dan bukan nasihat hukum. Aturan pelindungan data pribadi terus berkembang; untuk keputusan yang menyangkut bisnis Anda secara spesifik, konsultasikan dengan penasihat hukum.",
      },
    ],
    type: "Journal",
    categories: ["Bisnis"],
    date: "2026-12-04",
    readTime: "5 menit baca",
    readingMinutes: 5,
    author: "Ibrahim",
    palette: ["#B8DFCE", "#FF9EC4"],
    sources: [
      "https://cloudku.id/blog/pp-33-2026-pelindungan-data-pribadi-panduan-umkm/",
      "https://maxgrup.co.id/artikel/pp-33-tahun-2026-checklist-website-bisnis",
      "https://verihubs.com/blog/uu-perlindungan-data-pribadi",
      "https://aa-lawoffice.com/pp-33-tahun-2026-uu-pdp-kepatuhan-perusahaan/",
    ],
  },
  {
    id: "92-persen-umkm-insiden-siber",
    slug: "92-persen-umkm-insiden-siber",
    photo: "photo-1677442136019-21780ecad995",
    title: "92% of Indonesian MSMEs Have Already Suffered a Cyber Incident: A Threat That No Longer Waits for Big Corporations",
    titleId: "92% UMKM Indonesia Sudah Kena Insiden Siber: Ancaman yang Tidak Lagi Menunggu Korporasi Besar",
    excerpt:
      "92% of small and medium enterprises in Indonesia experienced at least one cyber incident in the last 12 months. Five basic steps that close most of the gaps — without buying an expensive system.",
    excerptId:
      "92% perusahaan kecil-menengah di Indonesia mengalami minimal satu insiden siber dalam 12 bulan terakhir. Lima langkah dasar yang menutup sebagian besar celah — tanpa membeli sistem mahal.",
    body: [
      {
        type: "paragraph",
        text: "If you asked who hackers target in Indonesia, the honest answer might surprise you: not big companies. A Kaspersky survey of 1,800 IT and security decision-makers in 18 countries found that **92% of small and medium enterprises in Indonesia experienced at least one cyber incident in the last 12 months**. That is above the global average of 86% — and the third-highest in Asia Pacific, after Vietnam (97%) and Malaysia (95%). The findings were published by Periskop on 14 September 2026.",
      },
      {
        type: "paragraph",
        text: "In other words, if you are a small business owner and feel you have never suffered a cyberattack, you are most likely part of a lucky minority — or you just haven't noticed it yet.",
      },
      {
        type: "stat",
        value: "92%",
        label: "of Indonesian MSMEs that experienced at least one cyber incident in the last 12 months (Kaspersky)",
      },
      {
        type: "heading",
        text: "The most dangerous myth: “My business is too small to be hacked”",
      },
      {
        type: "paragraph",
        text: "This is the myth we hear most often from business owners. The logic sounds reasonable on the surface: why would hackers target a small shop when there are banks and large companies whose data is worth more?",
      },
      {
        type: "paragraph",
        text: "The answer is simple: because a small shop is easier to break into. Your customer data, bank account access, and marketplace accounts are still valuable — and your defences are far weaker than a large company's.",
      },
      {
        type: "quote",
        text: "Hackers don't choose targets based on business size; they choose them based on how easy they are to break into.",
      },
      {
        type: "heading",
        text: "The attacks aren't sophisticated — and that's the problem",
      },
      {
        type: "paragraph",
        text: "Look at the most common incidents hitting Indonesian MSMEs: software vulnerability exploitation **20%**, phishing **19%**, and mass malware **18%**. Meanwhile zero-day attacks — vulnerabilities nobody knows about yet that require high-level skill — account for only **6%**.",
      },
      {
        type: "paragraph",
        text: "In other words, MSMEs don't fall because of sophisticated attacks that are impossible to prevent. They fall because of well-known gaps: software that is never updated, employees who click phishing links, and dangerous files downloaded without suspicion. All of that can be prevented with basic steps.",
      },
      {
        type: "paragraph",
        text: "Ransomware is also rising fast. In the first quarter of 2026, **4.01% of Indonesian MSMEs were targeted by ransomware**, up from 2.83% in the first quarter of 2025 — and above the Southeast Asian average of 3.51%. The Verizon DBIR 2025 report notes ransomware appeared in **88% of SME data breaches**, compared with 39% in large organizations. Once your files are locked by ransomware, you are left with two options: pay the ransom with no guarantee your files will return, or lose that data forever.",
      },
      {
        type: "heading",
        text: "People are the biggest gap",
      },
      {
        type: "paragraph",
        text: "As many as **26% of respondents** in the Kaspersky survey named low security awareness among non-IT workers as the biggest risk. It makes sense: a business's cybersecurity is often only as strong as its least cautious team member.",
      },
      {
        type: "paragraph",
        text: "The tactics are getting sneakier too. Malware attacks disguised as five popular AI services surged around **5x** — **33,352 attacks were recorded in January–April 2026**, compared with the previous period. Employees looking for free AI tools to help with their work can unknowingly download malware onto office computers.",
      },
      {
        type: "heading",
        text: "The good news: awareness is rising",
      },
      {
        type: "paragraph",
        text: "There is a positive side to the same data: **78% of Indonesian MSMEs have already raised their cybersecurity budgets this year**. Business owners are starting to pay attention — and you are not alone if you decide to start fixing things now.",
      },
      {
        type: "heading",
        text: "A low-cost security checklist for small businesses",
      },
      {
        type: "paragraph",
        text: "You don't need to buy an expensive system. These five basic steps close most of the gaps attackers exploit:",
      },
      {
        type: "list",
        items: [
          "**Turn on two-factor authentication (2FA) on all important accounts.** Email, marketplaces, mobile banking, and business social media. This single step has the biggest impact, and it's free.",
          "**Update everything.** Cashier software, website plugins, themes, and apps on your phone. Most exploited software vulnerabilities already have patches — they just need to be installed.",
          "**Use different passwords, and store them in a password manager.** One password for every account means one breach opens all your doors.",
          "**Be suspicious of urgent messages.** Phishing almost always uses a sense of urgency: “your account will be closed”, “verify now”, “a package is being held”. If in doubt, don't click the link — open the official app and check from there.",
          "**Back up important data regularly.** Customer lists, bookkeeping, and stock. Backups are the last line of defence when ransomware strikes, and they can be free or minimal in cost with an external hard drive and cloud storage.",
        ],
      },
      {
        type: "heading",
        text: "Security is a habit, not a project",
      },
      {
        type: "paragraph",
        text: "Cybersecurity is not something you do once and finish. It's a habit: routine updates, 2FA switched on, and a team that knows how to spot a suspicious message.",
      },
      {
        type: "paragraph",
        text: "And if you want to make sure your business website isn't the way in for an attack — from outdated plugins to insecure forms — the Agats team can help check it. Better to patch the gaps today than to explain to customers tomorrow why their data leaked.",
      },
    ],
    bodyId: [
      {
        type: "paragraph",
        text: "Kalau ada yang bertanya siapa target peretas di Indonesia, jawaban yang jujur mungkin mengejutkan: bukan perusahaan besar. Survei Kaspersky terhadap 1.800 pengambil keputusan TI dan keamanan di 18 negara menemukan bahwa **92% perusahaan kecil-menengah di Indonesia mengalami minimal satu insiden siber dalam 12 bulan terakhir**. Angkanya di atas rata-rata global 86% — dan tertinggi ketiga di Asia Pasifik, setelah Vietnam (97%) dan Malaysia (95%). Temuan ini dipublikasikan Periskop pada 14 September 2026.",
      },
      {
        type: "paragraph",
        text: "Dengan kata lain, kalau Anda pemilik usaha kecil dan merasa belum pernah kena serangan siber, kemungkinan besar Anda termasuk minoritas yang beruntung — atau Anda hanya belum menyadarinya.",
      },
      {
        type: "stat",
        value: "92%",
        label: "UMKM Indonesia yang mengalami minimal satu insiden siber dalam 12 bulan terakhir (Kaspersky)",
      },
      {
        type: "heading",
        text: "Mitos paling berbahaya: \u201CUsaha saya terlalu kecil untuk diretas\u201D",
      },
      {
        type: "paragraph",
        text: "Inilah mitos yang paling sering kami dengar dari pemilik usaha. Logikanya masuk akal di permukaan: kenapa peretas mengincar toko kecil, kalau ada bank dan perusahaan besar yang datanya lebih berharga?",
      },
      {
        type: "paragraph",
        text: "Jawabannya sederhana: karena toko kecil lebih mudah ditembus. Data pelanggan, akses rekening, dan akun marketplace Anda tetap berharga — dan pertahanan Anda jauh lebih lemah daripada perusahaan besar.",
      },
      {
        type: "quote",
        text: "Peretas tidak memilih target berdasarkan ukuran usaha; mereka memilih target berdasarkan seberapa mudah target itu dibobol.",
      },
      {
        type: "heading",
        text: "Serangannya tidak canggih — justru itu masalahnya",
      },
      {
        type: "paragraph",
        text: "Lihat jenis insiden yang paling sering menimpa UMKM Indonesia: eksploitasi celah software **20%**, phishing **19%**, dan malware massal **18%**. Sementara serangan zero-day — celah yang belum dikenal siapa pun dan butuh keahlian tinggi — hanya **6%**.",
      },
      {
        type: "paragraph",
        text: "Artinya, UMKM tumbang bukan karena serangan canggih yang mustahil dicegah. Mereka tumbang karena celah yang sudah dikenal: software yang tidak pernah diperbarui, karyawan yang mengklik tautan phishing, dan file berbahaya yang diunduh tanpa curiga. Semua itu bisa dicegah dengan langkah dasar.",
      },
      {
        type: "paragraph",
        text: "Ransomware juga naik dengan cepat. Pada kuartal pertama 2026, **4,01% UMKM Indonesia menjadi target ransomware**, naik dari 2,83% pada kuartal pertama 2025 — dan di atas rata-rata Asia Tenggara 3,51%. Laporan Verizon DBIR 2025 mencatat ransomware muncul di **88% pelanggaran data UKM**, berbanding 39% di organisasi besar. Sekali file Anda terkunci ransomware, pilihan Anda tinggal dua: membayar tebusan tanpa jaminan file kembali, atau kehilangan data itu selamanya.",
      },
      {
        type: "heading",
        text: "Faktor manusia adalah celah terbesar",
      },
      {
        type: "paragraph",
        text: "Sebanyak **26% responden** dalam survei Kaspersky menyebut rendahnya kesadaran keamanan pekerja non-TI sebagai risiko terbesar. Ini masuk akal: keamanan siber sebuah usaha sering kali hanya sekuat orang yang paling tidak waspada di tim itu.",
      },
      {
        type: "paragraph",
        text: "Modusnya pun makin licik. Serangan malware yang menyamar sebagai lima layanan AI populer melonjak sekitar **5x lipat** — tercatat **33.352 serangan pada Januari–April 2026** dibanding periode sebelumnya. Karyawan yang mencari tools AI gratis untuk membantu pekerjaannya bisa tanpa sadar mengunduh malware ke komputer kantor.",
      },
      {
        type: "heading",
        text: "Kabar baiknya: kesadaran sudah naik",
      },
      {
        type: "paragraph",
        text: "Ada sisi positif dari data yang sama: **78% UMKM Indonesia sudah menaikkan anggaran keamanan siber tahun ini**. Artinya, pemilik usaha mulai sadar — dan Anda tidak sendirian kalau memutuskan untuk mulai berbenah sekarang.",
      },
      {
        type: "heading",
        text: "Checklist keamanan murah untuk usaha kecil",
      },
      {
        type: "paragraph",
        text: "Anda tidak perlu membeli sistem mahal. Lima langkah dasar ini menutup sebagian besar celah yang menyerang UMKM:",
      },
      {
        type: "list",
        items: [
          "**Aktifkan autentikasi dua faktor (2FA) di semua akun penting.** Email, marketplace, mobile banking, dan media sosial bisnis. Ini satu langkah yang paling besar dampaknya, dan gratis.",
          "**Perbarui semuanya.** Software kasir, plugin website, tema, dan aplikasi di HP. Sebagian besar celah software yang dieksploitasi itu sudah ada tambalannya — tinggal dipasang.",
          "**Pakai password yang berbeda-beda, dan simpan di password manager.** Satu password untuk semua akun berarti satu kebocoran membuka semua pintu Anda.",
          "**Curigai pesan yang mendesak.** Phishing hampir selalu memakai rasa genting: \u201Cakun Anda akan ditutup\u201D, \u201Csegera verifikasi\u201D, \u201Cada paket tertahan\u201D. Kalau ragu, jangan klik tautannya — buka aplikasi resminya dan periksa dari sana.",
          "**Cadangkan data penting secara berkala.** Daftar pelanggan, pembukuan, dan stok. Backup adalah penyelamat terakhir saat ransomware menyerang, dan biayanya bisa gratis sampai minimal dengan hard disk eksternal dan penyimpanan cloud.",
        ],
      },
      {
        type: "heading",
        text: "Keamanan adalah kebiasaan, bukan proyek",
      },
      {
        type: "paragraph",
        text: "Keamanan siber bukan sesuatu yang Anda kerjakan sekali lalu selesai. Ini kebiasaan: update rutin, 2FA yang menyala, dan tim yang tahu cara mengenali pesan mencurigakan.",
      },
      {
        type: "paragraph",
        text: "Dan kalau Anda ingin memastikan website bisnis Anda tidak menjadi pintu masuk serangan — dari plugin yang kedaluwarsa sampai form yang tidak aman — tim Agats bisa membantu memeriksanya. Lebih baik menambal celah hari ini, daripada menjelaskan kepada pelanggan kenapa data mereka bocor besok.",
      },
    ],
    type: "Journal",
    categories: ["IT"],
    date: "2026-12-04",
    readTime: "4 menit baca",
    readingMinutes: 4,
    author: "Ibrahim",
    palette: ["#F9C5DA", "#A8D5C2"],
    sources: [
      "https://periskop.id/bisnis/20260914/survei-92-umkm-indonesia-alami-insiden-siber-celah-software-jadi-ancaman-utama",
      "https://nex.co.id/ransomware-2026-umkm-perusahaan-indonesia/",
      "https://www.bikin.studio/id/case-study/mitos-keamanan-siber-umkm",
    ],
  },
  {
    id: "ai-bikin-website-gunanya-developer",
    slug: "ai-bikin-website-gunanya-developer",
    photo: "photo-1626785774625-ddcddc3445e9",
    title: "AI Can Build a Website in Minutes — So What Are Developers For?",
    titleId: "AI Bisa Bikin Website dalam Hitungan Menit — Lalu Apa Gunanya Developer?",
    excerpt:
      "AI can build a website in minutes — but integration, security, and accountability still need a developer. What does that mean for business owners?",
    excerptId:
      "AI bisa membuat website dalam hitungan menit — tapi integrasi, keamanan, dan akuntabilitas tetap butuh developer. Apa artinya untuk pemilik usaha?",
    body: [
      {
        type: "paragraph",
        text: "On 26 July 2026, the OpenAI account on Threads showed off a demo with a simple claim: “now anyone can build a website”. The thread received 220 likes and 25 comments, and the comments were split: some curious, some sceptical.",
      },
      {
        type: "paragraph",
        text: "A few months later, on 16 November 2026, GoDaddy demonstrated the Airo AI Builder on Threads: a complete coffee shop website — logo, menu, order-ahead feature, then converted into a PWA — built from a text description alone, without writing a single line of code.",
      },
      {
        type: "paragraph",
        text: "So the question is fair: if AI can build a website in minutes, what are developers for? And if you are a business owner, why still pay for website development?",
      },
      {
        type: "paragraph",
        text: "The answer is more nuanced than the demos suggest.",
      },
      {
        type: "heading",
        text: "What AI can already do: drafts and prototypes",
      },
      {
        type: "paragraph",
        text: "No need to pretend otherwise: AI is genuinely very good as a starting point. You can get a draft website in minutes, try a few design directions, and see a rough picture before deciding. For the simplest needs — an announcement page, a short profile, a one-off landing page — AI output is often good enough.",
      },
      {
        type: "paragraph",
        text: "This is where the shift lies: a developer's work no longer starts from a blank screen. The starting point already exists. What changes is what happens after that.",
      },
      {
        type: "heading",
        text: "What AI can't do yet: integration and accountability",
      },
      {
        type: "paragraph",
        text: "The sceptical comments on that OpenAI thread touched on a real problem: CRM integration, payments, and workflows remain a challenge. A business website is not just a display — it has to connect to payment systems, record orders correctly, send notifications to WhatsApp, and store customer data securely. This is where the smooth demo often stops, and the real work begins.",
      },
      {
        type: "paragraph",
        text: "The quality of AI-generated code is also a problem. A Purdue study found **52% of AI programming answers contain inaccuracies**. Snyk's 2026 data records that **over 40% of AI-generated code contains at least one critical vulnerability**. AI does generate code **55% faster** — but code churn, code that has to be rewritten or fixed, rises **41%**. Fast to write, fast to fix too.",
      },
      {
        type: "quote",
        text: "In short: AI makes code faster, but it doesn't make that code correct, secure, or suited to your business needs.",
      },
      {
        type: "stat",
        value: "40%+",
        label: "of AI-generated code contains at least one critical vulnerability (Snyk 2026)",
      },
      {
        type: "heading",
        text: "Developers use AI too — with suspicion",
      },
      {
        type: "paragraph",
        text: "Interestingly, developers are not a group that rejects AI. The Stack Overflow Developer Survey 2025, covering **more than 49,000 developers**, recorded **84% using or planning to use AI tools**, up from 76% in the previous survey. AI is already part of how developers work.",
      },
      {
        type: "paragraph",
        text: "But the next number is the important one: only **33% trust the accuracy of AI output**, and **46% actively distrust it**. Developers use AI like a fast but careless intern: the results are always checked, tested, and fixed before use. Trust is not given for free — it is earned through verification.",
      },
      {
        type: "paragraph",
        text: "This is the fundamental difference between a “finished website” and a “website you can rely on”. The first can be made by AI in minutes. The second needs someone who checks, tests, and takes responsibility for the result.",
      },
      {
        type: "heading",
        text: "Will developer jobs disappear?",
      },
      {
        type: "paragraph",
        text: "Job market data doesn't support that fear. The US Bureau of Labor Statistics (BLS) projects web developer and digital designer jobs to grow **7% over 2024–2034**, with around **14,500 openings per year**. The jobs aren't disappearing — they're changing.",
      },
      {
        type: "paragraph",
        text: "The developer's role is shifting from “writing code from scratch” to “designing, integrating, securing, and taking responsibility”. Just as calculators didn't eliminate accountants, AI doesn't eliminate developers — it removes the most mechanical part of the work and leaves the part that most needs human judgement.",
      },
      {
        type: "heading",
        text: "So, what does this mean for you as a business owner?",
      },
      {
        type: "paragraph",
        text: "If you're tempted to try an AI website builder, go ahead — it's a great way to visualise your idea. But before that website accepts customer payments, stores their data, and represents your business in public, three questions need answers: has its security been checked? Do its integrations really work? And if something breaks, who is responsible for fixing it?",
      },
      {
        type: "paragraph",
        text: "Before deciding, there's a simple way to tell a serious provider from one that merely leans on AI: ask how they test a website before handing it over, how they handle payments and customer data, and what happens if something breaks after the website goes live. The answers to those three questions matter far more than how fast your website gets finished.",
      },
      {
        type: "paragraph",
        text: "At Agats, we use AI to speed up our work — drafting faster, trying more design variations, and automating repetitive tasks. But every website we deliver is still checked, tested, and guaranteed by a human. Because your website is not just a display; it is part of your business. And your business deserves more than a draft.",
      },
    ],
    bodyId: [
      {
        type: "paragraph",
        text: "Pada 26 Juli 2026, akun OpenAI di Threads memamerkan demo dengan klaim sederhana: \u201Cnow anyone can build a website\u201D — sekarang siapa pun bisa membuat website. Utas itu mendapat 220 likes dan 25 komentar, dan komentarnya terbelah dua: ada yang penasaran, ada yang skeptis.",
      },
      {
        type: "paragraph",
        text: "Beberapa bulan kemudian, pada 16 November 2026, GoDaddy mendemonstrasikan Airo AI Builder di Threads: sebuah website kedai kopi lengkap — logo, menu, fitur order-ahead, lalu diubah menjadi PWA — dibuat hanya dari deskripsi teks, tanpa menulis satu baris kode pun.",
      },
      {
        type: "paragraph",
        text: "Jadi pertanyaannya wajar: kalau AI bisa membuat website dalam hitungan menit, apa gunanya developer? Dan kalau Anda pemilik usaha, kenapa masih perlu membayar jasa pembuatan website?",
      },
      {
        type: "paragraph",
        text: "Jawabannya lebih bernuansa daripada yang terlihat di demo.",
      },
      {
        type: "heading",
        text: "Yang AI sudah bisa: draf dan prototipe",
      },
      {
        type: "paragraph",
        text: "Tidak perlu berpura-pura: AI memang sudah sangat bagus untuk titik awal. Anda bisa mendapatkan draf website dalam hitungan menit, mencoba beberapa arah desain, dan melihat gambaran kasar sebelum memutuskan. Untuk kebutuhan paling sederhana — halaman pengumuman, profil singkat, landing page sekali pakai — hasil AI sering kali sudah cukup.",
      },
      {
        type: "paragraph",
        text: "Di sinilah letak pergeserannya: pekerjaan developer bukan lagi dimulai dari layar kosong. Titik awalnya sudah ada. Yang berubah adalah apa yang terjadi setelahnya.",
      },
      {
        type: "heading",
        text: "Yang AI belum bisa: integrasi dan akuntabilitas",
      },
      {
        type: "paragraph",
        text: "Komentar skeptis di utas OpenAI itu menyentuh persoalan yang nyata: integrasi CRM, pembayaran, dan workflow tetap menjadi tantangan. Website bisnis bukan sekadar tampilan — ia harus terhubung dengan sistem pembayaran, mencatat pesanan dengan benar, mengirim notifikasi ke WhatsApp, dan menyimpan data pelanggan dengan aman. Di sinilah demo yang mulus sering kali berhenti, dan pekerjaan yang sesungguhnya dimulai.",
      },
      {
        type: "paragraph",
        text: "Kualitas kode hasil AI juga bermasalah. Studi Purdue menemukan **52% jawaban pemrograman AI mengandung ketidakakuratan**. Data Snyk 2026 mencatat **40% lebih kode hasil AI mengandung setidaknya satu kerentanan kritis**. AI memang menghasilkan kode **55% lebih cepat** — tapi code churn, alias kode yang harus ditulis ulang atau diperbaiki, naik **41%**. Cepat menulis, cepat pula memperbaikinya.",
      },
      {
        type: "quote",
        text: "Singkatnya: AI membuat kode lebih cepat, tapi tidak membuat kode itu benar, aman, atau cocok dengan kebutuhan bisnis Anda.",
      },
      {
        type: "stat",
        value: "40%+",
        label: "kode hasil AI yang mengandung setidaknya satu kerentanan kritis (Snyk 2026)",
      },
      {
        type: "heading",
        text: "Developer sendiri pun memakai AI — dengan curiga",
      },
      {
        type: "paragraph",
        text: "Yang menarik, developer bukan kelompok yang menolak AI. Stack Overflow Developer Survey 2025 yang melibatkan **49.000 lebih developer** mencatat **84% memakai atau berencana memakai AI tools**, naik dari 76% pada survei sebelumnya. AI sudah menjadi bagian dari cara developer bekerja.",
      },
      {
        type: "paragraph",
        text: "Tapi angka berikutnya yang penting: hanya **33% yang percaya pada akurasi output AI**, dan **46% aktif tidak percaya**. Developer memakai AI seperti memakai asisten magang yang cepat tapi ceroboh: hasilnya selalu diperiksa, diuji, dan diperbaiki sebelum dipakai. Kepercayaan tidak diberikan cuma-cuma — ia diperoleh lewat verifikasi.",
      },
      {
        type: "paragraph",
        text: "Inilah perbedaan mendasar antara \u201Cwebsite jadi\u201D dan \u201Cwebsite yang bisa diandalkan\u201D. Yang pertama bisa dibuat AI dalam hitungan menit. Yang kedua butuh seseorang yang memeriksa, menguji, dan bertanggung jawab atas hasilnya.",
      },
      {
        type: "heading",
        text: "Apakah pekerjaan developer akan hilang?",
      },
      {
        type: "paragraph",
        text: "Data pasar kerja tidak mendukung ketakutan itu. Biro Statistik Tenaga Kerja AS (BLS) memproyeksikan pekerjaan web developer dan desainer digital tumbuh **7% pada periode 2024–2034**, dengan sekitar **14.500 lowongan per tahun**. Pekerjaannya tidak menghilang — pekerjaannya berubah.",
      },
      {
        type: "paragraph",
        text: "Peran developer bergeser dari \u201Cmenulis kode dari nol\u201D menjadi \u201Cmerancang, mengintegrasikan, mengamankan, dan mempertanggungjawabkan\u201D. Sama seperti kalkulator tidak menghilangkan akuntan, AI tidak menghilangkan developer — ia menghilangkan bagian pekerjaan yang paling mekanis, dan menyisakan bagian yang paling membutuhkan penilaian manusia.",
      },
      {
        type: "heading",
        text: "Jadi, apa artinya untuk Anda sebagai pemilik usaha?",
      },
      {
        type: "paragraph",
        text: "Kalau Anda tergoda mencoba AI website builder, silakan — itu cara yang bagus untuk memvisualisasikan ide Anda. Tapi sebelum website itu menerima pembayaran pelanggan, menyimpan data mereka, dan mewakili bisnis Anda di depan publik, ada tiga pertanyaan yang perlu dijawab: apakah keamanannya sudah diperiksa? Apakah integrasinya benar-benar bekerja? Dan kalau ada yang rusak, siapa yang bertanggung jawab memperbaikinya?",
      },
      {
        type: "paragraph",
        text: "Sebelum memutuskan, ada satu cara sederhana untuk membedakan penyedia jasa yang serius dan yang sekadar mengandalkan AI: tanyakan bagaimana mereka menguji website sebelum diserahkan, bagaimana mereka menangani pembayaran dan data pelanggan, dan apa yang terjadi kalau ada yang rusak setelah website berjalan. Jawaban atas tiga pertanyaan itu jauh lebih penting daripada seberapa cepat website Anda selesai dibuat.",
      },
      {
        type: "paragraph",
        text: "Di Agats, kami memakai AI untuk mempercepat pekerjaan — membuat draf lebih cepat, mencoba variasi desain lebih banyak, dan mengotomasi hal-hal repetitif. Tapi setiap website yang kami serahkan tetap diperiksa, diuji, dan dijamin oleh manusia. Karena website Anda bukan sekadar tampilan; ia adalah bagian dari bisnis Anda. Dan bisnis Anda layak mendapatkan lebih dari sekadar draf.",
      },
    ],
    type: "Journal",
    categories: ["Developer"],
    date: "2026-12-04",
    readTime: "4 menit baca",
    readingMinutes: 4,
    author: "Ibrahim",
    palette: ["#A8D5C2", "#FF9EC4"],
    sources: [
      "https://www.threads.com/@openai/post/DbQqibvG9VN",
      "https://www.threads.com/@godaddy/post/Dfzkwa5Bknu",
      "https://websitesetup.org/will-ai-replace-web-developers/",
      "https://elementor.com/blog/will-ai-replace-web-developers/",
    ],
  },
  {
    id: "geo-direkomendasikan-chatgpt",
    slug: "geo-direkomendasikan-chatgpt",
    photo: "photo-1505682634904-d7c8d95cdc50",
    title: "GEO: How to Get Your Business Recommended by ChatGPT & AI Overviews",
    titleId: "GEO: Cara Agar Bisnismu Direkomendasikan ChatGPT & AI Overviews",
    excerpt:
      "Your next customer asks ChatGPT, not Google. How to get your business recommended by AI — and five first steps you can take this week.",
    excerptId:
      "Pelanggan Anda berikutnya bertanya ke ChatGPT, bukan ke Google. Cara agar bisnismu direkomendasikan AI — dan lima langkah awal yang bisa dikerjakan minggu ini.",
    body: [
      {
        type: "paragraph",
        text: "Imagine your next customer. They don't open Google and type keywords. They open ChatGPT and ask, “Recommend a good, affordable wedding photographer in Jogja.” Or, “Where's the best iced palm-sugar milk coffee in Sleman?”",
      },
      {
        type: "paragraph",
        text: "If your business doesn't appear in that answer, you're invisible. Not because your business is bad — but because AI can't quote you.",
      },
      {
        type: "paragraph",
        text: "This is the big shift happening in how people find businesses. The battle used to be Google rankings. Now there's a new battle: becoming the answer AI recommends. The practice has a name: **GEO, Generative Engine Optimization**.",
      },
      {
        type: "heading",
        text: "From ranking to recommendation",
      },
      {
        type: "paragraph",
        text: "The term GEO comes from a paper by Princeton and IIT Delhi published in November 2023 and presented at KDD 2024. The researchers tested various methods on a benchmark of around **10,000 queries**, and the result: GEO methods can increase visibility in generative answers by up to **40%**. One of the most effective methods turned out to be simple — adding citations, statistics, and references to content.",
      },
      {
        type: "stat",
        value: "+40%",
        label: "increase in visibility in generative answers with GEO methods",
      },
      {
        type: "paragraph",
        text: "The shift in search behaviour is real. Gartner projects traditional search query volume to fall by around **25% by the end of 2026**. Google now shows AI Overviews on around **1 in 5 searches** — and when an AI summary is on screen, users click through to regular results only around **8%** of the time, compared with **15%** when there is no summary. In other words, more and more searches end inside the AI answer, without ever visiting any website.",
      },
      {
        type: "heading",
        text: "This is actually an opportunity for small businesses",
      },
      {
        type: "paragraph",
        text: "The good news is that this shift doesn't always hurt small businesses. Referrals from AI to small business websites surged **123% in 2025**. AI doesn't always pick the biggest brand — it picks the source that is easiest to quote.",
      },
      {
        type: "paragraph",
        text: "How each AI engine cites also differs, and this matters for your strategy. ChatGPT tends to cite Wikipedia and encyclopaedic sources, around **7 sources per answer**. Perplexity cites up to **16 sources** and is heavily biased toward fresh content — content published less than **30 days** ago has a far greater chance of being cited. Meanwhile Google AI Overviews rest on its own Search index, so what's already strong in Google Search has a head start in AI Overviews.",
      },
      {
        type: "paragraph",
        text: "That means small businesses that actively keep their content fresh have a real chance of showing up — even against larger competitors that rarely update their websites.",
      },
      {
        type: "heading",
        text: "What actually needs to be done?",
      },
      {
        type: "paragraph",
        text: "Google itself states that optimising for AI is fundamentally still SEO. You **don't need a special schema or an llms.txt file** to be quoted by AI. What sets you apart are four things:",
      },
      {
        type: "list",
        items: [
          "**Have original data and opinions.** Content that merely repeats what a hundred other websites have already written is hard to quote. Content that carries your own data, experience, or opinions — prices, work processes, real results, case studies — is far more likely to be picked by AI as a source.",
          "**Answer questions directly.** Write the answer under a heading phrased as a question, for example “How much does a website for an MSME in Jogja cost?” and then answer clearly in the first sentence. AI looks for answers it can quote whole, not paragraphs that go around in circles.",
          "**Make content easy to quote.** Use lists, tables, and numbers. A tidy structure is not just pleasant for humans to read — it is also pleasant for an AI engine assembling an answer to “read”.",
          "**Look after your reputation beyond your website.** Consistent Google reviews, complete business directory profiles, and media coverage all signal to AI that your business is real and trustworthy. AI doesn't only read your website; it reads your entire digital footprint.",
        ],
      },
      {
        type: "heading",
        text: "The metrics are changing too",
      },
      {
        type: "paragraph",
        text: "If you used to track your ranking position on Google, there's a new metric now: **citation share** — how often your business is cited in AI answers. Since **31 August 2026**, Search Console has provided generative AI performance reports for AI Overviews and AI Mode. You can start seeing whether your content appears in AI answers, not just on results pages.",
      },
      {
        type: "heading",
        text: "Five first steps this week",
      },
      {
        type: "paragraph",
        text: "You don't need to overhaul your whole website to start. These five steps can be done this week:",
      },
      {
        type: "list",
        items: [
          "Add a Q&A section to your services page, with questions your customers actually ask.",
          "Put real numbers in your content — prices, turnaround times, number of completed projects.",
          "Update one old article with the latest information, so it stays fresh in the eyes of Perplexity and other AI engines.",
          "Tidy up your Google Business Profile and reply to every review, including the negative ones.",
          "Make sure your name, address, and phone number are consistent across your website, social media, and business directories.",
        ],
      },
      {
        type: "quote",
        text: "GEO is not a replacement for SEO — it is its natural continuation.",
      },
      {
        type: "paragraph",
        text: "Businesses that already have good content and a consistent reputation are actually halfway there. They just need to make sure that content is written in a way machines can quote.",
      },
      {
        type: "paragraph",
        text: "And if you want to make sure your business website and content are ready for the AI search era — from page structure to content strategy — the Agats team can help prepare them. Because future customers won't find you on the second page of Google. They'll find you in ChatGPT's first answer.",
      },
    ],
    bodyId: [
      {
        type: "paragraph",
        text: "Coba bayangkan pelanggan Anda berikutnya. Ia tidak membuka Google dan mengetik kata kunci. Ia membuka ChatGPT dan bertanya, \u201CRekomendasikan jasa fotografer pernikahan di Jogja yang bagus dan terjangkau.\u201D Atau, \u201CKopi susu gula aren terenak di Sleman, di mana?\u201D",
      },
      {
        type: "paragraph",
        text: "Kalau bisnis Anda tidak muncul di jawaban itu, Anda tidak terlihat. Bukan karena bisnis Anda buruk — tapi karena Anda tidak bisa dikutip oleh AI.",
      },
      {
        type: "paragraph",
        text: "Inilah pergeseran besar yang sedang terjadi dalam cara orang menemukan bisnis. Dulu, pertarungannya adalah ranking Google. Sekarang, ada pertarungan baru: menjadi jawaban yang direkomendasikan AI. Praktiknya punya nama: **GEO, Generative Engine Optimization**.",
      },
      {
        type: "heading",
        text: "Dari ranking ke rekomendasi",
      },
      {
        type: "paragraph",
        text: "Istilah GEO berasal dari paper Princeton dan IIT Delhi yang terbit pada November 2023 dan dipresentasikan di KDD 2024. Peneliti menguji berbagai metode pada benchmark sekitar **10.000 query**, dan hasilnya: metode GEO dapat meningkatkan visibilitas di jawaban generatif hingga **40%**. Salah satu metode paling efektif ternyata sederhana — menambahkan kutipan, statistik, dan sitasi ke dalam konten.",
      },
      {
        type: "stat",
        value: "+40%",
        label: "peningkatan visibilitas di jawaban generatif dengan metode GEO",
      },
      {
        type: "paragraph",
        text: "Pergeseran perilaku pencariannya nyata. Gartner memproyeksikan volume query search tradisional turun sekitar **25% pada akhir 2026**. Google kini menampilkan AI Overviews pada sekitar **1 dari 5 pencarian** — dan saat ada ringkasan AI di layar, pengguna hanya mengklik ke hasil biasa sekitar **8%**, berbanding **15%** saat tidak ada ringkasan. Dengan kata lain, semakin banyak pencarian yang selesai di dalam jawaban AI, tanpa pernah mengunjungi website mana pun.",
      },
      {
        type: "heading",
        text: "Ini justru peluang untuk bisnis kecil",
      },
      {
        type: "paragraph",
        text: "Kabar baiknya, pergeseran ini tidak selalu merugikan bisnis kecil. Referral dari AI ke website bisnis kecil melonjak **123% pada 2025**. AI tidak selalu memilih merek terbesar — ia memilih sumber yang paling bisa dikutip.",
      },
      {
        type: "paragraph",
        text: "Cara masing-masing mesin AI mengutip pun berbeda-beda, dan ini penting untuk strategi Anda. ChatGPT cenderung mengutip Wikipedia dan sumber ensiklopedis, sekitar **7 sumber per jawaban**. Perplexity mengutip hingga **16 sumber** dan sangat bias ke konten segar — konten yang diterbitkan kurang dari **30 hari** punya peluang jauh lebih besar dikutip. Sementara Google AI Overviews bertumpu pada indeks Search-nya sendiri, jadi apa yang sudah bagus di Google Search punya modal awal yang kuat di AI Overviews.",
      },
      {
        type: "paragraph",
        text: "Artinya, bisnis kecil yang aktif memperbarui kontennya punya peluang nyata untuk muncul — bahkan melawan kompetitor yang lebih besar tapi jarang memperbarui website mereka.",
      },
      {
        type: "heading",
        text: "Apa yang sebenarnya perlu dilakukan?",
      },
      {
        type: "paragraph",
        text: "Google sendiri menyatakan bahwa optimasi untuk AI pada dasarnya tetap SEO. Anda **tidak perlu schema khusus atau file llms.txt** untuk bisa dikutip AI. Yang membedakan adalah empat hal berikut:",
      },
      {
        type: "list",
        items: [
          "**Punya data dan pendapat orisinal.** Konten yang hanya mengulang apa yang sudah ditulis seratus website lain sulit dikutip. Konten yang memuat data, pengalaman, atau pendapat Anda sendiri — harga, proses kerja, hasil nyata, studi kasus — jauh lebih mungkin dipilih AI sebagai sumber.",
          "**Jawab pertanyaan secara langsung.** Tulis jawaban di bawah heading berbentuk pertanyaan, misalnya \u201CBerapa biaya pembuatan website untuk UMKM di Jogja?\u201D lalu jawab dengan jelas di kalimat pertama. AI mencari jawaban yang bisa dikutip utuh, bukan paragraf berputar-putar.",
          "**Buat konten yang mudah dikutip.** Gunakan list, tabel, dan angka. Struktur yang rapi bukan cuma enak dibaca manusia — ia juga enak \u201Cdibaca\u201D mesin AI yang sedang menyusun jawaban.",
          "**Jaga reputasi di luar website Anda.** Ulasan Google yang konsisten, profil direktori bisnis yang lengkap, dan pemberitaan media semuanya menjadi sinyal bagi AI bahwa bisnis Anda nyata dan tepercaya. AI tidak hanya membaca website Anda; ia membaca jejak digital Anda secara keseluruhan.",
        ],
      },
      {
        type: "heading",
        text: "Ukurannya pun berubah",
      },
      {
        type: "paragraph",
        text: "Kalau dulu Anda memantau posisi ranking di Google, sekarang ada metrik baru: **citation share** — seberapa sering bisnis Anda dikutip dalam jawaban AI. Sejak **31 Agustus 2026**, Search Console sudah menyediakan laporan performa generative AI untuk AI Overviews dan AI Mode. Anda bisa mulai melihat apakah konten Anda muncul di jawaban AI, bukan sekadar di halaman hasil pencarian.",
      },
      {
        type: "heading",
        text: "Lima langkah awal minggu ini",
      },
      {
        type: "paragraph",
        text: "Anda tidak perlu merombak seluruh website untuk mulai. Lima langkah ini bisa dikerjakan minggu ini juga:",
      },
      {
        type: "list",
        items: [
          "Tambahkan bagian tanya-jawab di halaman layanan Anda, dengan pertanyaan yang benar-benar ditanyakan pelanggan.",
          "Cantumkan angka asli di konten Anda — harga, durasi pengerjaan, jumlah proyek yang diselesaikan.",
          "Perbarui satu artikel lama dengan informasi terbaru, supaya tetap segar di mata Perplexity dan mesin AI lain.",
          "Rapikan Google Business Profile Anda dan balas semua ulasan, termasuk yang negatif.",
          "Pastikan nama, alamat, dan nomor telepon Anda konsisten di website, media sosial, dan direktori bisnis.",
        ],
      },
      {
        type: "quote",
        text: "GEO bukan pengganti SEO — ia adalah kelanjutan alaminya.",
      },
      {
        type: "paragraph",
        text: "Bisnis yang sudah punya konten bagus dan reputasi yang konsisten sebenarnya sudah setengah jalan. Tinggal memastikan konten itu ditulis dengan cara yang bisa dikutip mesin.",
      },
      {
        type: "paragraph",
        text: "Dan kalau Anda ingin memastikan website dan konten bisnis Anda siap untuk era pencarian AI ini — dari struktur halaman sampai strategi kontennya — tim Agats bisa membantu menyiapkannya. Karena pelanggan masa depan tidak akan menemukan Anda lewat halaman kedua Google. Mereka akan menemukan Anda lewat jawaban pertama ChatGPT.",
      },
    ],
    type: "Journal",
    categories: ["Marketing"],
    date: "2026-12-04",
    readTime: "5 menit baca",
    readingMinutes: 5,
    author: "Ibrahim",
    palette: ["#C8E4D7", "#FFB6D3"],
    sources: [
      "https://www.pine-technologies.com/blog/what-is-geo-generative-engine-optimization",
      "https://beancount.io/blog/2026/07/16/generative-engine-optimization-geo-small-business-guide",
      "https://www.enrichlabs.ai/blog/generative-engine-optimization-geo-complete-guide-2026",
    ],
  },
];

export const BOND_PILLARS: BondPillar[] = [
  {
    id: "curious",
    photo: "photo-1762380137576-1c696108f6e9",
    title: "CURIOUS BE(E)INGS",
    description:
      "What connects us is curiosity. It keeps us moving, learning, and exploring fresh directions. We do our best work when we share, question, and build something meaningful together.",
    caption: "EXPLORATION 01",
    palette: ["#E6EDE8", "#C8DBD1", "#FF9EC4"],
  },
  {
    id: "diverse",
    photo: "photo-1758691736975-9f7f643d178e",
    title: "DIVERSE BUNCH",
    description:
      "We are strategists, creatives, motion engineers, and analysts. Each of us brings a distinct perspective—listening closely so the strongest ideas surface as one.",
    caption: "COLLABORATION 02",
    palette: ["#F9E2EC", "#F3C3D7", "#0F7A55"],
  },
  {
    id: "built",
    photo: "photo-1669225313299-dcae29b817e8",
    title: "BUILT TO MATTER",
    description:
      "Everything we create has a purpose. From first concept to final interaction, we focus on work that moves the needle for brands, people, and craft alike.",
    caption: "IMPACT 03",
    palette: ["#DCECE4", "#B8D9CA", "#1D2B25"],
  },
  {
    id: "click",
    photo: "photo-1752650735509-58f11eaa2e10",
    title: "TOGETHER, WE CLICK",
    description:
      "We care deeply about what we do and who we build with. Strong bonds make everything flow better—turning brave ideas into solutions that truly work.",
    caption: "PARTNERSHIP 04",
    palette: ["#F3F0EA", "#D5E3DC", "#FF9EC4"],
  },
];

export const NAV_LINKS = [
  { label: "ABOUT", href: "/about/" },
  { label: "BLOG", href: "/blog/" },
  { label: "WORK", href: "/work/" },
  { label: "CONTACT", href: "/contact/" },
];

/* ------------------------------------------------------------------ */
/* Pricing (About page). Prices are starting points in IDR; edit here. */
/* ------------------------------------------------------------------ */
export type PricingTone = "cream" | "emerald" | "pink";

export type PricingPlan = {
  id: string;
  name: string;
  forWho: string;
  price: string;
  priceNote: string;
  timeline: string;
  features: string[];
  tone: PricingTone;
  badge?: string;
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    forWho: "A sharp one-page landing for launches, events, and new businesses.",
    price: "IDR 3.5M",
    priceNote: "starting from",
    timeline: "1–2 weeks",
    tone: "cream",
    features: [
      "One-page responsive landing",
      "Layout and copy direction",
      "WhatsApp or contact form",
      "Basic SEO and speed setup",
      "1 revision round",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    forWho: "A full company website your team can update on its own.",
    price: "IDR 8.5M",
    priceNote: "starting from",
    timeline: "3–5 weeks",
    tone: "emerald",
    badge: "Most loved",
    features: [
      "Up to 8 custom-designed pages",
      "CMS so you can edit content",
      "Motion and micro-interactions",
      "SEO and analytics setup",
      "3 revision rounds",
      "1 month free maintenance",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    forWho: "Custom web apps, online stores, and products built to scale.",
    price: "IDR 25M",
    priceNote: "starting from",
    timeline: "6–12 weeks",
    tone: "pink",
    features: [
      "UX research and clickable prototype",
      "Custom web app or e-commerce",
      "Payment, dashboard, and API integration",
      "Performance and security hardening",
      "3 months priority support",
    ],
  },
];

export const PRICING_ADDONS: { name: string; price: string }[] = [
  { name: "Maintenance and updates", price: "IDR 750K / month" },
  { name: "Brand identity kit", price: "IDR 3M" },
  { name: "SEO content, 4 articles", price: "IDR 1.5M / month" },
  { name: "Extra page", price: "IDR 750K" },
];
