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
  liveUrl?: string;
  year?: string;
  challenge?: string;
  solution?: string;
  outcome?: string;
  gallery?: string[];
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
  taglineLine1: "Crafted with precision,",
  taglineLine2: "bold motion DNA",
  phonetic: "[ah-gahts] noun ● Studio",
  definitionPrefix: "The name ",
  definitionWord: "agats",
  definitionMiddle: " is inspired by the spirit of ",
  definitionAccent: "connected craft",
  definitionSuffix: "—where timeless structure and bold motion bridge brands and people.",
  transitionLine1: "AGATS STUDIO",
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
    "id": "pph-final-umkm-2027-pp-20-2026",
    "slug": "pph-final-umkm-2027-pp-20-2026",
    "photo": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200",
    "title": "Your 0.5% Final Tax May End on 1 January 2027 — Check If Your Business Still Qualifies",
    "titleId": "PPh Final 0,5% Bisa Berakhir 1 Januari 2027 — Cek Apakah Usahamu Masih Berhak",
    "excerpt": "PP 20/2026 keeps the 0.5% final income tax for individual taxpayers and single-founder PTs — but CVs, firms, and regular PTs are on a countdown, and two groups lose the facility entirely on 1 January 2027. Run this eligibility check before the year ends.",
    "excerptId": "PP 20/2026 mempertahankan PPh Final 0,5% untuk wajib pajak orang pribadi dan PT Perorangan — tapi CV, firma, dan PT biasa sedang dihitung mundur, dan dua kelompok kehilangan fasilitas ini sepenuhnya pada 1 Januari 2027. Jalankan uji kelayakan ini sebelum tahun berakhir.",
    "body": [
      {
        "type": "paragraph",
        "text": "December is when small businesses count stock and close the books. This December, count one more thing: whether your business can still use the 0.5% final income tax in 2027. Government Regulation No. 20 of 2026 (PP 20/2026), enacted on 22 April 2026, rewrites the rules of PP 55/2022 — and the headline is reassuring: the 0.5% rate is not abolished. What changes is who may use it. With the new tax year starting on 1 January 2027, now is the moment to check where your business stands, because a wrong assumption usually surfaces only when the tax bill arrives."
      },
      {
        "type": "stat",
        "value": "0.5% · Rp4.8 billion",
        "label": "Final income-tax rate and turnover ceiling — unchanged by PP 20/2026"
      },
      {
        "type": "paragraph",
        "text": "The biggest change favours the smallest. PP 20/2026 deletes Article 59 of PP 55/2022, which limited how many years a taxpayer could use the facility: seven tax years for individuals, four for cooperatives, CVs, and firms, three for limited companies. Individual taxpayers and single-founder PT Perorangan can now use the 0.5% rate with no time limit, as long as combined gross turnover stays at or below Rp4.8 billion a year. Cooperatives keep a four-tax-year limit from registration. Only three groups remain eligible: individuals, PT Perorangan, and cooperatives."
      },
      {
        "type": "heading",
        "text": "Two groups lose the facility on 1 January 2027"
      },
      {
        "type": "paragraph",
        "text": "The first group is PT Perorangan owned by professionals selling services similar to freelance professions — the regulation's example is a tax consultant selling tax consulting through one. The list of freelance professions now expressly includes online content creators: influencers, selebgram, bloggers, and vloggers. The second group is an individual whose turnover, combined with all PT Perorangan they founded, exceeds Rp4.8 billion in a tax year. Both get a transition: if they already used the facility under PP 55/2022, they may keep it until the end of Tax Year 2026 — no longer. Once out, they cannot return, even if turnover later falls below the ceiling."
      },
      {
        "type": "paragraph",
        "text": "Third, a countdown for everyone else. CVs, firms, regular PTs, and BUMDes that already used the facility may finish their remaining quota under PP 55/2022: four tax years from registration for CVs and firms, three for PTs. A CV registered in 2023 uses it last in Tax Year 2026; a CV from 2024 keeps it until 2027; a PT from 2024 loses it after 2026. Any CV, firm, or regular PT registered on or after 22 April 2026 never gets the facility at all — it goes straight to the general income-tax rules."
      },
      {
        "type": "stat",
        "value": "Rp500 million",
        "label": "Turnover exempt from final income tax for individuals — the 0.5% rate applies only above it"
      },
      {
        "type": "heading",
        "text": "If you have to switch, what replaces it?"
      },
      {
        "type": "paragraph",
        "text": "For individuals, the alternative is the Net Income Calculation Norm (NPPN) or bookkeeping. NPPN computes net income as a fixed percentage of turnover, but you must notify the tax office (DJP) within the first three months of the tax year — for 2027, by 31 March 2027 — and keep proper records. Otherwise bookkeeping applies, with tax on fiscal profit under the Article 17 progressive rates: 5% up to Rp60 million, then 15%, 25%, 30%, and 35% in the higher bands. Companies leaving the facility must keep books and pay 22% corporate tax, although Article 31E halves it — effectively 11% — on taxable income from turnover up to Rp4.8 billion."
      },
      {
        "type": "callout",
        "text": "Check your 2026 turnover first: eligibility for 2027 is tested on 2026 gross turnover — your businesses, your spouse's if taxes are filed jointly, and any PT Perorangan you founded."
      },
      {
        "type": "list",
        "items": [
          "**Check your entity type and registration year against the countdown above.** That alone decides most cases.",
          "**Total your 2026 gross turnover before deductions.** Include freelance and foreign income; the ceiling is tested on gross turnover.",
          "**Check whether your PT Perorangan sells professional services.** If they resemble the founder's freelance profession, the facility ends with 2026.",
          "**If you must switch, start bookkeeping from the first transaction of January 2027.** Rebuilding a year afterwards is far more painful than recording as you go.",
          "**Talk to a tax consultant before 31 March 2027 if you plan to use NPPN.** The notification deadline is easy to miss — and missing it means bookkeeping by default."
        ]
      },
      {
        "type": "heading",
        "text": "A friendlier rule — for genuinely small businesses"
      },
      {
        "type": "paragraph",
        "text": "On balance, PP 20/2026 is friendlier to genuinely small businesses: no time limit for individuals and single-founder companies, the Rp500 million exemption stays, the rate untouched. But it is stricter about who counts as small, closing the door on sheltering professional income in a small-company form. The worst outcome is not paying more tax. It is discovering halfway through 2027 that the facility you relied on had expired, with a year of bookkeeping to rebuild and instalments to catch up."
      },
      {
        "type": "paragraph",
        "text": "A one-hour check this December beats a surprise in July. Pull your 2026 turnover, check your deed and registration year, and note which rule applies on 1 January. If the answer is unclear, ask a professional now, while there is still time to choose — not in March, when the choice is made for you. This article is general information based on PP 20/2026 and DJP guidance, not tax advice for your specific situation."
      }
    ],
    "bodyId": [
      {
        "type": "paragraph",
        "text": "Desember biasanya menjadi bulan usaha kecil Indonesia menghitung stok dan menutup buku. Desember ini ada satu hal lagi yang perlu dihitung: apakah usahamu masih bisa memakai PPh Final 0,5% pada 2027. Peraturan Pemerintah Nomor 20 Tahun 2026 (PP 20/2026), yang ditetapkan dan diundangkan pada 22 April 2026, menulis ulang aturan PP 55/2022 — dan kabar baiknya: tarif 0,5% tidak dihapus. Yang berubah adalah siapa yang boleh memakainya. Dengan tahun pajak baru yang dimulai 1 Januari 2027, inilah saatnya memeriksa posisi usahamu, karena asumsi yang salah biasanya baru ketahuan saat tagihan pajak datang."
      },
      {
        "type": "stat",
        "value": "0,5% · Rp4,8 miliar",
        "label": "Tarif PPh Final dan batas peredaran bruto setahun — tidak berubah oleh PP 20/2026"
      },
      {
        "type": "paragraph",
        "text": "Perubahan terbesar menguntungkan usaha paling kecil. PP 20/2026 menghapus Pasal 59 PP 55/2022, pasal yang membatasi berapa tahun fasilitas ini bisa dipakai: tujuh tahun pajak untuk orang pribadi, empat tahun untuk koperasi, CV, dan firma, tiga tahun untuk perseroan terbatas. Wajib pajak orang pribadi dan PT Perorangan kini bisa memakai tarif 0,5% tanpa batas waktu, selama peredaran bruto gabungan tidak melebihi Rp4,8 miliar setahun. Koperasi tetap dibatasi empat tahun pajak sejak terdaftar. Setelah perubahan ini, hanya tiga kelompok yang berhak: orang pribadi, PT Perorangan, dan koperasi."
      },
      {
        "type": "heading",
        "text": "Dua kelompok kehilangan fasilitas pada 1 Januari 2027"
      },
      {
        "type": "paragraph",
        "text": "Kelompok pertama adalah PT Perorangan milik tenaga ahli yang menjual jasa sejenis pekerjaan bebas. Contoh dalam penjelasan peraturan itu sendiri adalah konsultan pajak yang menjual jasa konsultasi pajak lewat PT Perorangan — dan daftar pekerjaan bebas kini secara tegas mencakup pembuat konten daring: influencer, selebgram, blogger, dan vlogger. Kelompok kedua adalah wajib pajak orang pribadi yang omzetnya, digabung dengan seluruh PT Perorangan yang didirikannya, melebihi Rp4,8 miliar dalam satu tahun pajak. Kedua kelompok mendapat masa peralihan: bila sebelumnya sudah memakai fasilitas berdasarkan PP 55/2022, mereka boleh tetap memakainya sampai akhir Tahun Pajak 2026 — dan tidak sehari lebih lama. Sekali keluar, mereka tidak bisa kembali ke tarif 0,5%, sekalipun omzetnya kemudian turun lagi di bawah batas."
      },
      {
        "type": "paragraph",
        "text": "Ketiga, hitung mundur bagi yang lain. CV, firma, PT biasa, dan BUMDes yang sudah memakai fasilitas boleh menghabiskan sisa jatahnya menurut PP 55/2022: empat tahun pajak sejak terdaftar untuk CV dan firma, tiga tahun untuk PT. CV yang terdaftar pada 2023 memakai fasilitas untuk terakhir kalinya pada Tahun Pajak 2026; CV dari 2024 mempertahankannya sampai 2027; PT dari 2024 kehilangannya setelah 2026. CV, firma, atau PT biasa yang terdaftar pada atau setelah 22 April 2026 tidak pernah mendapat fasilitas itu sama sekali — mereka langsung memakai ketentuan umum PPh sejak hari pertama."
      },
      {
        "type": "stat",
        "value": "Rp500 juta",
        "label": "Peredaran bruto setahun yang bebas PPh Final bagi orang pribadi — tarif 0,5% hanya berlaku di atasnya"
      },
      {
        "type": "heading",
        "text": "Kalau harus beralih, apa penggantinya?"
      },
      {
        "type": "paragraph",
        "text": "Bagi orang pribadi, alternatifnya adalah Norma Penghitungan Penghasilan Neto (NPPN) atau pembukuan penuh. NPPN menghitung penghasilan neto sebagai persentase tetap dari omzet, tapi Anda harus memberitahukannya ke Direktorat Jenderal Pajak (DJP) dalam tiga bulan pertama tahun pajak — untuk Tahun Pajak 2027, batasnya 31 Maret 2027 — dan menyelenggarakan pencatatan. Jika tidak, berlaku pembukuan, dengan pajak atas laba fiskal menurut tarif progresif Pasal 17: 5% sampai Rp60 juta, lalu 15%, 25%, 30%, dan 35% pada lapisan di atasnya. Badan yang keluar dari fasilitas wajib menyelenggarakan pembukuan dan membayar tarif badan 22%, meski Pasal 31E memangkasnya menjadi separuh — efektif 11% — atas penghasilan kena pajak dari peredaran bruto sampai Rp4,8 miliar."
      },
      {
        "type": "callout",
        "text": "Cek dulu omzet 2026 Anda: kelayakan untuk 2027 diuji dari peredaran bruto 2026 — digabung dari seluruh usaha Anda, pasangan Anda bila pajaknya digabung, dan PT Perorangan yang Anda dirikan."
      },
      {
        "type": "list",
        "items": [
          "**Cek bentuk usaha dan tahun terdaftar Anda pada hitung mundur di atas.** Itu saja sudah menentukan sebagian besar kasus.",
          "**Totalkan peredaran bruto 2026 sebelum potongan apa pun.** Sertakan penghasilan pekerjaan bebas dan dari luar negeri; batasnya diuji dari omzet bruto.",
          "**Periksa apakah PT Perorangan Anda menjual jasa profesional.** Bila menjual jasa sejenis pekerjaan bebas pendirinya, fasilitas berakhir bersama 2026.",
          "**Bila harus beralih, mulailah pembukuan sejak transaksi pertama Januari 2027.** Merekonstruksi satu tahun penuh belakangan jauh lebih menyakitkan daripada mencatat sambil jalan.",
          "**Bicaralah dengan konsultan pajak sebelum 31 Maret 2027 bila berencana memakai NPPN.** Batas pemberitahuan mudah terlewat — dan bila terlewat, pembukuan berlaku otomatis."
        ]
      },
      {
        "type": "heading",
        "text": "Aturan yang lebih ramah — bagi usaha yang memang kecil"
      },
      {
        "type": "paragraph",
        "text": "Secara keseluruhan, PP 20/2026 lebih ramah bagi usaha yang memang kecil: tanpa batas waktu bagi orang pribadi dan perusahaan perorangan, pembebasan Rp500 juta tetap ada, dan tarifnya tidak berubah. Tapi aturan ini lebih ketat soal siapa yang dihitung kecil — dan menutup pintu pemakaian bentuk perusahaan kecil untuk menaungi penghasilan profesional. Hasil terburuknya bukanlah membayar pajak lebih besar. Melainkan menemukan di pertengahan 2027 bahwa fasilitas yang Anda andalkan ternyata sudah berakhir, dengan satu tahun pembukuan yang harus dibangun ulang dan angsuran yang harus dikejar."
      },
      {
        "type": "paragraph",
        "text": "Pemeriksaan satu jam pada Desember ini lebih murah daripada kejutan pada Juli. Tarik omzet 2026 Anda, periksa akta dan tahun terdaftar, lalu catat aturan mana yang berlaku bagi Anda pada 1 Januari. Bila jawabannya belum jelas, tanyakan kepada profesional sekarang, selagi masih ada waktu untuk memilih — bukan pada Maret, saat pilihan itu sudah ditentukan untuk Anda. Artikel ini adalah informasi umum berdasarkan PP 20/2026 dan panduan DJP, bukan nasihat pajak untuk situasi spesifik Anda."
      }
    ],
    "type": "Journal",
    "categories": [
      "Bisnis"
    ],
    "date": "2026-12-06",
    "readTime": "5 menit baca",
    "readingMinutes": 5,
    "author": "Ibrahim",
    "palette": [
      "#EFE7D8",
      "#14532D"
    ],
    "sources": [
      "https://www.akuntansimandiri.com/2026/11/pph-final-0-5-persen-2027-pp-20-2026.html",
      "https://ortax.org/resmi-wp-op-dan-pt-perorangan-kini-bisa-pakai-tarif-0-5-persen-tanpa-batas-waktu",
      "https://neracia.com/id/pph-final-2027/",
      "https://zonaku.co.id/blog/pph-final-umkm-pp-20-2026"
    ]
  },
  {
    "id": "kesenjangan-adopsi-ai-umkm-93-persen",
    "slug": "kesenjangan-adopsi-ai-umkm-93-persen",
    "photo": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200",
    "title": "93% of Indonesian Businesses Believe in AI. Only 26% Actually Use It — Closing the Gap",
    "titleId": "93% Bisnis Indonesia Yakin AI Bermanfaat. Baru 26% yang Memakai — Begini Menutup Jurangnya",
    "excerpt": "A 2026 survey puts belief in AI at 93% among Indonesian businesses — and actual daily use at just 26%. The gap is not enthusiasm; it is skills, time, and knowing where to start. Free programs from Telkomsel and Grab are now filling it.",
    "excerptId": "Survei 2026 mencatat 93% bisnis Indonesia yakin AI bermanfaat — tapi pemakaian harian baru 26%. Jurangnya bukan antusiasme; melainkan keterampilan, waktu, dan kebingungan mulai dari mana. Program gratis dari Telkomsel dan Grab kini mengisinya.",
    "body": [
      {
        "type": "paragraph",
        "text": "Two numbers sum up Indonesian small business and AI in late 2026. The SEA Mid-Market AI Adoption Index 2026, from Pertama Partners, found 93% of businesses in Indonesia believe AI benefits their business — and only 26% actually use it in daily operations. Belief is nearly universal; use is still a minority habit. The gap between those two numbers, not the technology itself, is now the biggest homework for the country's small-business sector."
      },
      {
        "type": "stat",
        "value": "93% vs 26%",
        "label": "Indonesian businesses that believe AI is useful vs those that use it daily (Pertama Partners, SEA Mid-Market AI Adoption Index 2026)"
      },
      {
        "type": "paragraph",
        "text": "The stakes are national. Small and medium enterprises number over 65 million units, contribute about 61% of GDP, and absorb over 97% of the workforce — one point of productivity there is felt economy-wide. Meanwhile consumers have moved: the Google–Temasek–Bain e-Conomy SEA 2026 report counts 105 million generative-AI users in Indonesia, with digital-economy GMV projected from about US$102 billion in 2025 to US$119 billion in 2026. Customers already talk to AI. Many businesses serving them do not — yet."
      },
      {
        "type": "heading",
        "text": "The barrier is not enthusiasm, it is skill and time"
      },
      {
        "type": "paragraph",
        "text": "An IBM study cited in early-December 2026 reporting found 45% of Indonesian organisations call the shortage of digitally skilled workers the main obstacle — and only 63% of small businesses have a clear AI strategy. That rings true for anyone who has run a small shop: the owner is cashier, buyer, and marketer at once, with little time to learn a new tool from theory. Training that works is rarely a seminar about AI. It is someone showing the owner how to use it on the job they already do every day."
      },
      {
        "type": "paragraph",
        "text": "The government pushes from the other side. The Ministry of Communication and Digital (Komdigi) frames AI sovereignty as part of the Indonesia Digital 2045 vision, and Deputy Minister Nezar Patria warns of vendor lock-in and kill switches limiting Indonesia's control of its digital infrastructure. After the US Bureau of Industry and Security issued an Interim Final Rule on 16 November 2026 tightening AI chip and server exports, Komdigi said it is preparing three responses — cross-ministry coordination, stronger data-centre governance, and dialogue with the US — while noting no official notice had arrived from the manufacturer partner reported to have halted server shipments to four Southeast Asian countries, Indonesia included. Policy is unsettled; the practical question is simpler: what can AI do for my shop this week?"
      },
      {
        "type": "stat",
        "value": "105 million",
        "label": "Generative-AI users in Indonesia (Google–Temasek–Bain e-Conomy SEA 2026); digital-economy GMV projected at US$119 billion in 2026"
      },
      {
        "type": "heading",
        "text": "Free help exists right now"
      },
      {
        "type": "list",
        "items": [
          "**Telkomsel DCE, sixth edition — “UKM Melesat bareng AI”.** Registration: 3 December 2026–3 January 2027 at tsel.id/Daftar6thDCE. It starts with an AI-based check-up of your business — brand, finance, market — then trains four sectors: food and beverage, fashion, beauty and personal care, and craft. Meet-ups: Surabaya, 10 December; Yogyakarta, 17 December. 24 SMEs pitch; the best 12 get development support. Over six editions: 12,000+ registered, around 1,180 alumni.",
          "**GrabAcademy with OpenAI — TERAS PERWIRA GO Forward with AI.** Launched 30 November 2026 for 50 selected GrabMerchant culinary partners: practical ChatGPT training on menus, customers, marketing, and reviews, plus free ChatGPT Plus for three months. Grab's Merchant AI Assistant (since 2025) already serves 400,000+ merchants.",
          "**Start with records, not predictions.** Tidy daily sales records, then connect them to stock — consistent sales data is the fuel every AI tool runs on.",
          "**Automate one repetitive job.** Captions, review replies, or the week's sales notes. Pick your most repeated task, check the output — especially on money — then move on."
        ]
      },
      {
        "type": "callout",
        "text": "Start from the cashier's desk, not from theory: one small fix a week beats a grand AI strategy that never starts."
      },
      {
        "type": "heading",
        "text": "Three things to guard"
      },
      {
        "type": "paragraph",
        "text": "First, store customer data carefully and never share it casually — under PP 33/2026, data obligations take full effect on 16 January 2027, so where chats are kept is now a legal question. Second, AI recommendations still need a human check, especially on financial figures; a confident wrong number is worse than no number at all. Third, use AI for repetitive, time-eating work, not for decisions about taste, quality, and relationships. Those stay human — why customers return to a small business instead of a bigger one."
      },
      {
        "type": "paragraph",
        "text": "26% is a starting point, not a failure. The businesses pulling ahead are not the fastest technology buyers, but the ones that record neatly and try one small improvement weekly — a faster caption, a same-day review reply, a stock count without guessing. The free programmes above exist precisely for that first step, and the Yogyakarta meet-up on 17 December is close enough to attend."
      },
      {
        "type": "paragraph",
        "text": "If you run a small business anywhere in Indonesia, the question for December is not whether AI will change your industry, but whether you will spend the next month watching the gap or closing it — one recorded sale, one answered review, one small automation. That is also the kind of practical setup Agats helps small brands build: tools chosen for the job in front of you, not for the hype around them."
      }
    ],
    "bodyId": [
      {
        "type": "paragraph",
        "text": "Dua angka merangkum posisi usaha kecil Indonesia terhadap kecerdasan buatan pada akhir 2026. SEA Mid-Market AI Adoption Index 2026 dari Pertama Partners mencatat 93% bisnis di Indonesia yakin AI bermanfaat bagi usaha mereka — dan hanya 26% yang benar-benar memakainya dalam kegiatan sehari-hari. Keyakinan hampir merata; pemakaian masih menjadi kebiasaan minoritas. Jurang di antara dua angka itu, bukan teknologinya sendiri, kini menjadi pekerjaan rumah terbesar bagi sektor usaha kecil negeri ini."
      },
      {
        "type": "stat",
        "value": "93% vs 26%",
        "label": "Bisnis di Indonesia yang yakin AI bermanfaat vs yang memakainya sehari-hari (Pertama Partners, SEA Mid-Market AI Adoption Index 2026)"
      },
      {
        "type": "paragraph",
        "text": "Taruhannya bersifat nasional. UMKM berjumlah lebih dari 65 juta unit usaha, menyumbang sekitar 61% produk domestik bruto, dan menyerap lebih dari 97% tenaga kerja Indonesia — satu persen peningkatan produktivitas di sana terasa di seluruh ekonomi. Sementara itu konsumen sudah bergerak duluan: laporan Google–Temasek–Bain e-Conomy SEA 2026 mencatat 105 juta pengguna AI generatif di Indonesia, dengan GMV ekonomi digital diproyeksikan dari sekitar US$102 miliar pada 2025 menjadi US$119 miliar pada 2026. Pelanggan sudah berbicara dengan AI. Banyak bisnis yang melayani mereka belum — untuk saat ini."
      },
      {
        "type": "heading",
        "text": "Hambatannya bukan antusiasme, melainkan keterampilan dan waktu"
      },
      {
        "type": "paragraph",
        "text": "Studi IBM yang dikutip dalam pemberitaan awal Desember 2026 menemukan 45% organisasi di Indonesia menyebut kekurangan tenaga kerja berketerampilan digital sebagai penghambat utama transformasi — dan baru 63% usaha kecil yang memiliki strategi AI yang jelas. Itu masuk akal bagi siapa pun yang pernah menjalankan toko kecil: pemiliknya merangkap kasir, bagian pembelian, sekaligus pemasar, dengan sedikit waktu tersisa untuk mempelajari alat baru dari teori. Pelatihan yang berhasil jarang berupa seminar tentang AI. Melainkan seseorang yang menunjukkan kepada pemilik usaha cara memakainya pada pekerjaan yang sudah ia jalani setiap hari."
      },
      {
        "type": "paragraph",
        "text": "Pemerintah mendorong dari sisi lain. Kementerian Komunikasi dan Digital (Komdigi) menempatkan kedaulatan AI sebagai bagian dari visi Indonesia Digital 2045, dan Wakil Menteri Nezar Patria mengingatkan risiko vendor lock-in dan kill switch yang membatasi kendali Indonesia atas infrastruktur digitalnya sendiri. Setelah Biro Industri dan Keamanan Amerika Serikat (BIS) menerbitkan Interim Final Rule pada 16 November 2026 yang memperketat ekspor chip dan server AI, Komdigi menyatakan menyiapkan tiga respons — koordinasi lintas kementerian, penguatan tata kelola pusat data, dan dialog dengan pemerintah AS — sambil menegaskan belum ada pemberitahuan resmi dari mitra manufaktur yang dilaporkan menghentikan pengiriman server ke empat negara Asia Tenggara, termasuk Indonesia. Kebijakan memang belum menentu; tapi pertanyaan praktisnya lebih sederhana: apa yang bisa dilakukan AI untuk tokoku minggu ini?"
      },
      {
        "type": "stat",
        "value": "105 juta",
        "label": "Pengguna AI generatif di Indonesia (Google–Temasek–Bain e-Conomy SEA 2026); GMV ekonomi digital diproyeksikan US$119 miliar pada 2026"
      },
      {
        "type": "heading",
        "text": "Bantuan gratis sudah ada sekarang"
      },
      {
        "type": "list",
        "items": [
          "**Telkomsel Digital Creative Entrepreneurs (DCE) edisi keenam — “UKM Melesat bareng AI”.** Pendaftaran: 3 Desember 2026–3 Januari 2027 di tsel.id/Daftar6thDCE. Program ini dimulai dengan pemeriksaan awal usaha berbasis AI — merek, keuangan, pasar — lalu melatih empat sektor: makanan dan minuman, fesyen, kecantikan, serta kriya. Jumpa Lokal: Surabaya, 10 Desember; Yogyakarta, 17 Desember. 24 UKM presentasi; 12 terbaik mendapat dukungan pengembangan usaha. Selama enam edisi: 12.000+ pendaftar, sekitar 1.180 alumni.",
          "**GrabAcademy bersama OpenAI — TERAS PERWIRA GO Forward with AI.** Diluncurkan 30 November 2026 untuk 50 Mitra GrabMerchant kuliner terpilih: pelatihan praktis ChatGPT soal menu, pelanggan, pemasaran, dan ulasan, ditambah ChatGPT Plus gratis tiga bulan. Merchant AI Assistant Grab (sejak 2025) sudah melayani 400.000+ merchant.",
          "**Mulai dari pencatatan, bukan dari prediksi.** Rapikan dulu catatan penjualan harian, lalu sambungkan dengan stok — data penjualan yang konsisten adalah bahan bakar semua alat AI.",
          "**Otomatiskan satu pekerjaan berulang.** Caption, balasan ulasan, atau catatan penjualan mingguan. Pilih tugas yang paling sering diulang, periksa sendiri hasil AI — terutama yang menyangkut uang — baru lanjut."
        ]
      },
      {
        "type": "callout",
        "text": "Mulailah dari meja kasir, bukan dari teori: satu perbaikan kecil tiap minggu mengalahkan strategi AI besar yang tidak pernah dimulai."
      },
      {
        "type": "heading",
        "text": "Tiga hal yang perlu dijaga"
      },
      {
        "type": "paragraph",
        "text": "Pertama, simpan data pelanggan dengan hati-hati dan jangan pernah membagikannya sembarangan — berdasarkan PP 33/2026, kewajiban data pribadi berlaku penuh pada 16 Januari 2027, sehingga tempat penyimpanan chat menjadi pertanyaan hukum. Kedua, rekomendasi AI tetap perlu diperiksa manusia, terutama angka keuangan; angka salah yang terdengar yakin lebih buruk daripada tidak ada angka sama sekali. Ketiga, pakailah AI untuk pekerjaan yang berulang dan menyita waktu, bukan untuk keputusan soal rasa, kualitas, dan hubungan dengan pelanggan. Itu tetap urusan manusia — dan itulah alasan pelanggan kembali ke usaha kecil, bukan ke yang lebih besar."
      },
      {
        "type": "paragraph",
        "text": "Angka 26% adalah titik awal, bukan kegagalan. Bisnis yang melaju bukan yang paling cepat membeli teknologi, melainkan yang mencatat rapi dan mencoba satu perbaikan kecil tiap minggu — caption lebih cepat, ulasan dibalas di hari yang sama, stok tak perlu ditebak. Program gratis di atas memang ada untuk langkah pertama itu, dan Jumpa Lokal Yogyakarta pada 17 Desember cukup dekat untuk dihadiri langsung."
      },
      {
        "type": "paragraph",
        "text": "Bila Anda menjalankan usaha kecil di mana pun di Indonesia, pertanyaan untuk Desember ini bukanlah apakah AI akan mengubah industri Anda. Melainkan apakah Anda akan menghabiskan bulan depan dengan menonton jurang itu atau menutupnya — satu penjualan tercatat, satu ulasan terjawab, satu otomatisasi kecil setiap kalinya. Itulah juga jenis penyiapan praktis dan membumi yang Agats bantu bangun untuk brand kecil: perangkat yang dipilih untuk pekerjaan di depan Anda, bukan untuk hype di sekitarnya."
      }
    ],
    "type": "Journal",
    "categories": [
      "IT"
    ],
    "date": "2026-12-06",
    "readTime": "5 menit baca",
    "readingMinutes": 5,
    "author": "Ibrahim",
    "palette": [
      "#DCE7F5",
      "#1D4ED8"
    ],
    "sources": [
      "https://www.cmnexus.com/news/ai-umkm-93-yakin-26-pakai-telkomsel-grab-20261204",
      "https://telset.id/kajian/komdigi-kedaulatan-ai-literasi-umkm-sorotan-moderasi-konten",
      "https://lensahukum.co.id/telkomsel-dorong-ukm-terapkan-ai"
    ]
  },
  {
    "id": "harbolnas-12-12-discovery-commerce-umkm",
    "slug": "harbolnas-12-12-discovery-commerce-umkm",
    "photo": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    "title": "12.12 Is Not a Discount War — It's a Discovery War. How Small Sellers Win Harbolnas",
    "titleId": "12.12 Bukan Perang Diskon — Ini Perang Penemuan. Cara Penjual Kecil Menang di Harbolnas",
    "excerpt": "Harbolnas 2025 hit Rp36.4 trillion, and 54% of its shoppers bought through affiliate links. For 12.12 (1–12 December 2026), the sellers winning are not the cheapest — they are the most discoverable. Here is the discovery-commerce playbook.",
    "excerptId": "Harbolnas 2025 mencatat Rp36,4 triliun, dan 54% pembelinya berbelanja lewat tautan afiliasi. Di 12.12 (1–12 Desember 2026), penjual yang menang bukan yang termurah — melainkan yang paling mudah ditemukan. Ini playbook discovery commerce-nya.",
    "body": [
      {
        "type": "paragraph",
        "text": "The Promo Guncang 12.12 campaign runs on Tokopedia and TikTok Shop from 1 to 12 December 2026, closing the year's biggest online-shopping season. Harbolnas 2025 recorded Rp36.4 trillion in transactions, up 17% year on year, with local products contributing Rp16.6 trillion — nearly 46% of the total. But the number that matters most to a small seller is not the size of the pie. It is how shoppers find their slice: about 54% of Harbolnas 2025 shoppers bought through an affiliate link. Shopping no longer starts with a search box. It starts with a video."
      },
      {
        "type": "stat",
        "value": "54%",
        "label": "of Harbolnas 2025 shoppers bought through affiliate links — discovery, not search, now starts the purchase (Tokopedia & TikTok Shop, via Kontan)"
      },
      {
        "type": "paragraph",
        "text": "The industry calls it discovery commerce: short video, LIVE sessions, and creator collaborations connect content, discovery, and checkout in a single flow. The trend is measurable, not just fashionable. From January to November 2026, average daily orders on Tokopedia and TikTok Shop rose 54% year on year, while transaction value through affiliates grew 66%, through short video 60%, and through LIVE sessions 34%. The shopper's journey now runs like this: a creator shows it, a viewer wants it, a link sells it — sometimes within the same minute."
      },
      {
        "type": "heading",
        "text": "What 11.11 proved"
      },
      {
        "type": "paragraph",
        "text": "November's 11.11 campaign was the rehearsal. Compared with the 10.10 campaign, transaction value rose 40% on TikTok Shop and 21% on Tokopedia. On the peak day, sellers' transaction value doubled overall; in the first hour it jumped fourfold on TikTok Shop and sixfold on Tokopedia, and TikTok Shop LIVE generated 3.3 times the transaction value of an ordinary day. The pattern is consistent: the sellers who win the big days are the ones who were already visible when the day began — videos posted, affiliates armed, and LIVE schedules announced."
      },
      {
        "type": "stat",
        "value": "81%",
        "label": "Growth in local-seller participation in #BeliLokal, January–November 2026 year on year, with transaction value up 24% and daily orders up 45%"
      },
      {
        "type": "heading",
        "text": "The playbook for a small seller this week"
      },
      {
        "type": "list",
        "items": [
          "**Post short video every day until 12 December.** Show the product working, not just sitting there — one honest 30-second demo beats ten polished posters.",
          "**Go LIVE, even briefly.** Answer questions in real time, demonstrate the product, and give shoppers a reason to buy now; LIVE is where hesitant shoppers turn into buyers.",
          "**Open affiliate.** Let creators sell for a commission you can afford: more than half of Harbolnas shoppers arrive through affiliate links, so a creator's video can be your cheapest salesperson.",
          "**Prepare for the peak hour.** Stock, packaging, and fast replies ready before the rush — the first hour of a big day can multiply orders several times over.",
          "**Keep the customer after the discount.** Invite buyers to your WhatsApp or your own website, so a 12.12 bargain hunter becomes a repeat customer you can reach without paying a platform."
        ]
      },
      {
        "type": "paragraph",
        "text": "Local products have a tailwind. GWI Core data for the first half of 2026 shows 67.3% of Indonesian TikTok users prefer buying from local and independent sellers over large retail chains. The campaign's case studies say the same: Mercon Merah Putih, a local ready-to-eat food brand, doubled sales during Ramadan 2026 compared with ordinary days through content and LIVE; Les Catino, a fashion brand from Depok, grew 155% year on year after joining Tokopedia and TikTok Shop, reaching new audiences through short video, LIVE, and content recommendations. Both sell ordinary products. The difference is that people discovered them."
      },
      {
        "type": "callout",
        "text": "Discounts get the click; discovery gets the customer. A 10% voucher nobody sees loses to a 30-second video a thousand people watch."
      },
      {
        "type": "heading",
        "text": "The prizes — and the runway beyond 12.12"
      },
      {
        "type": "paragraph",
        "text": "The scale of the moment is visible in the prizes: Tokopedia offers Rp2 billion in total prizes, including a 30-gram gold prize, an iPhone 18 Pro Max, and 20 Pokémon TCG packs, while TikTok Shop runs Raining Gift with 99% discounts every 10 minutes from midnight to 1 a.m., plus TikTok Shop Wrapped vouchers of 99% up to Rp1.2 million. But the runway extends beyond Indonesia. Under #LokalMendunia, launched in 2025, 50 local brands were in various stages of Southeast Asian expansion by the third quarter of 2026; 15 had opened stores on TikTok Shop Malaysia, and those 15 grew transaction value 37.9% in November 2026 compared with January."
      },
      {
        "type": "paragraph",
        "text": "For a small seller, the lesson of 12.12 is not to out-discount the biggest stores — that is a race to the bottom you cannot win. It is to be found: one video a day, one honest demo, one creator who believes in the product, and one LIVE session where shoppers can ask anything. Discovery is the cheapest shelf space in Indonesian e-commerce right now, and for the next six days it is also the busiest."
      },
      {
        "type": "paragraph",
        "text": "12.12 ends on 12 December. The sellers who keep the customers are the ones who turn a one-time discount into a follow, a chat, and a second order — the relationship, not the voucher, is what survives the campaign. That is the work Agats does for small brands every day: making sure that when shoppers discover you, what they find is worth following."
      }
    ],
    "bodyId": [
      {
        "type": "paragraph",
        "text": "Promo Guncang 12.12 berlangsung di Tokopedia dan TikTok Shop pada 1–12 Desember 2026, menutup musim belanja online terbesar tahun ini. Harbolnas 2025 mencatat transaksi Rp36,4 triliun, naik 17% dibanding tahun sebelumnya, dengan kontribusi produk lokal Rp16,6 triliun — hampir 46% dari total. Tapi angka yang paling penting bagi penjual kecil bukanlah besarnya kue. Melainkan bagaimana pembeli menemukan potongannya: sekitar 54% pembeli Harbolnas 2025 berbelanja lewat tautan afiliasi. Belanja tidak lagi dimulai dari kotak pencarian. Melainkan dari sebuah video."
      },
      {
        "type": "stat",
        "value": "54%",
        "label": "Pembeli Harbolnas 2025 yang berbelanja lewat tautan afiliasi — penemuan, bukan pencarian, kini memulai pembelian (Tokopedia & TikTok Shop, via Kontan)"
      },
      {
        "type": "paragraph",
        "text": "Industri menyebutnya discovery commerce: video pendek, sesi LIVE, dan kolaborasi kreator menghubungkan konten, penemuan, dan checkout dalam satu alur. Tren ini terukur, bukan sekadar mode. Sepanjang Januari–November 2026, rata-rata pesanan harian di Tokopedia dan TikTok Shop naik 54% dibanding periode yang sama tahun lalu, sementara nilai transaksi lewat afiliasi tumbuh 66%, lewat video pendek 60%, dan lewat sesi LIVE 34%. Perjalanan pembeli kini berjalan begini: kreator menunjukkannya, penonton menginginkannya, tautan menjualnya — kadang dalam satu menit yang sama."
      },
      {
        "type": "heading",
        "text": "Apa yang dibuktikan 11.11"
      },
      {
        "type": "paragraph",
        "text": "Kampanye 11.11 pada November lalu adalah gladi resiknya. Dibandingkan kampanye 10.10, nilai transaksi naik 40% di TikTok Shop dan 21% di Tokopedia. Pada hari puncak, nilai transaksi penjual berlipat dua secara keseluruhan; pada satu jam pertama melonjak empat kali lipat di TikTok Shop dan enam kali lipat di Tokopedia, dan TikTok Shop LIVE menghasilkan nilai transaksi 3,3 kali lipat dibanding hari biasa. Polanya konsisten: penjual yang memenangkan hari-hari besar adalah mereka yang sudah terlihat saat hari itu dimulai — video sudah tayang, afiliasi sudah siap, dan jadwal LIVE sudah diumumkan."
      },
      {
        "type": "stat",
        "value": "81%",
        "label": "Pertumbuhan partisipasi penjual lokal di #BeliLokal, Januari–November 2026 dibanding tahun lalu, dengan nilai transaksi naik 24% dan pesanan harian naik 45%"
      },
      {
        "type": "heading",
        "text": "Playbook untuk penjual kecil minggu ini"
      },
      {
        "type": "list",
        "items": [
          "**Unggah video pendek setiap hari sampai 12 Desember.** Tunjukkan produknya bekerja, bukan cuma diam — satu demo jujur 30 detik mengalahkan sepuluh poster poles.",
          "**LIVE, walau sebentar.** Jawab pertanyaan secara langsung, demonstrasikan produk, dan beri pembeli alasan untuk membeli sekarang; LIVE adalah tempat pembeli yang ragu berubah menjadi pembeli.",
          "**Buka afiliasi.** Biarkan kreator menjual dengan komisi yang masih masuk akal: lebih dari separuh pembeli Harbolnas datang lewat tautan afiliasi, sehingga video seorang kreator bisa menjadi sales termurahmu.",
          "**Siapkan jam puncak.** Stok, kemasan, dan balasan cepat sudah siap sebelum serbuan — satu jam pertama di hari besar bisa melipatgandakan pesanan.",
          "**Pertahankan pelanggan setelah diskon.** Ajak pembeli ke WhatsApp atau websitemu sendiri, supaya pemburu diskon 12.12 menjadi pelanggan berulang yang bisa kamu jangkau tanpa membayar platform."
        ]
      },
      {
        "type": "paragraph",
        "text": "Produk lokal mendapat angin belakang. Data GWI Core paruh pertama 2026 menunjukkan 67,3% pengguna TikTok di Indonesia lebih memilih berbelanja dari penjual lokal dan independen dibanding jaringan ritel besar. Studi kasus dari kampanye ini berkata sama: Mercon Merah Putih, brand makanan siap saji lokal, melipatgandakan penjualan selama Ramadan 2026 dibanding hari biasa lewat konten dan LIVE; Les Catino, brand fesyen asal Depok, tumbuh 155% dibanding tahun lalu setelah bergabung di Tokopedia dan TikTok Shop, menjangkau audiens baru lewat video pendek, LIVE, dan rekomendasi konten. Keduanya menjual produk biasa. Bedanya adalah orang-orang menemukan mereka."
      },
      {
        "type": "callout",
        "text": "Diskon mendapat klik; penemuan mendapat pelanggan. Voucher 10% yang tidak dilihat siapa pun kalah dari video 30 detik yang ditonton seribu orang."
      },
      {
        "type": "heading",
        "text": "Hadiahnya — dan jalan setelah 12.12"
      },
      {
        "type": "paragraph",
        "text": "Skala momen ini terlihat dari hadiahnya: Tokopedia menawarkan total hadiah Rp2 miliar, termasuk emas 30 gram, iPhone 18 Pro Max, dan 20 paket Pokémon TCG, sementara TikTok Shop menggelar Raining Gift dengan diskon 99% setiap 10 menit pada pukul 00.00–01.00, plus voucher TikTok Shop Wrapped diskon 99% hingga Rp1,2 juta. Tapi jalannya melampaui Indonesia. Melalui #LokalMendunia, yang diluncurkan pada 2025, 50 brand lokal berada di berbagai tahap ekspansi Asia Tenggara hingga kuartal III 2026; 15 di antaranya telah membuka toko di TikTok Shop Malaysia, dan ke-15 brand itu menumbuhkan nilai transaksi 37,9% pada November 2026 dibanding Januari."
      },
      {
        "type": "paragraph",
        "text": "Bagi penjual kecil, pelajaran 12.12 bukanlah mengalahkan diskon toko-toko terbesar — itu lomba ke bawah yang tidak bisa Anda menangkan. Melainkan ditemukan: satu video sehari, satu demo jujur, satu kreator yang percaya pada produk, dan satu sesi LIVE tempat pembeli bisa bertanya apa saja. Penemuan adalah ruang pajang termurah di e-commerce Indonesia saat ini, dan selama enam hari ke depan, itu juga yang paling ramai."
      },
      {
        "type": "paragraph",
        "text": "12.12 berakhir pada 12 Desember. Penjual yang mempertahankan pelanggan adalah mereka yang mengubah satu diskon sekali pakai menjadi follow, chat, dan pesanan kedua — relasinya, bukan vouchernya, yang bertahan setelah kampanye selesai. Itulah pekerjaan yang Agats lakukan untuk brand kecil setiap hari: memastikan bahwa saat pembeli menemukanmu, yang mereka temukan layak untuk diikuti."
      }
    ],
    "type": "Journal",
    "categories": [
      "Marketing"
    ],
    "date": "2026-12-06",
    "readTime": "5 menit baca",
    "readingMinutes": 5,
    "author": "Ibrahim",
    "palette": [
      "#FDE8E8",
      "#C2410C"
    ],
    "sources": [
      "https://id.tradingview.com/news/kontan:c8eee8ad487ea:0/"
    ]
  },
  {
    "id": "ai-google-mencuri-klik-seo-lokal",
    "slug": "ai-google-mencuri-klik-seo-lokal",
    "photo": "https://www.amalgame.fr/images/posts/placewithedits.webp",
    "title": "Google's AI Is Answering Your Customers Before They Click — Here's How Small Businesses Fight Back",
    "titleId": "AI Google Menjawab Pelangganmu Sebelum Mereka Klik — Begini Cara Usaha Kecil Melawan",
    "excerpt": "AI summaries are cutting clicks to websites, but local searches still end in calls and visits. Here is the practical SEO checklist Indonesian small businesses should fix first.",
    "excerptId": "Ringkasan AI memangkas klik ke website, tapi pencarian lokal tetap berakhir pada telepon dan kunjungan. Ini checklist SEO praktis yang harus dibereskan usaha kecil Indonesia lebih dulu.",
    "body": [
      {
        "type": "paragraph",
        "text": "Search a simple question about your own business category — “how much does a website cost”, “best coffee near campus”. Chances are Google now answers before showing the familiar blue links. That AI summary is convenient for searchers, but for the business that used to earn the click, it changes the game: **being found is no longer the same as being visited**."
      },
      {
        "type": "stat",
        "value": "8% vs 15%",
        "label": "Share of Google visits where users clicked a traditional result, with vs without an AI summary (Pew Research Center, March 2025 browsing data)"
      },
      {
        "type": "paragraph",
        "text": "Pew Research Center analyzed the March 2025 browsing of 900 U.S. adults across 68,879 Google searches. When an AI summary appeared, users clicked a traditional result in only **8% of visits**, compared with **15%** when no summary appeared. Clicks on links inside the summary itself were rarer still, at about **1%**. In other words, the answer box does not just move your link down — for many informational searches, it ends the journey before your website gets a chance to speak."
      },
      {
        "type": "paragraph",
        "text": "Marketing data tells a similar story. Seer Interactive found organic click-through rate on queries with an AI Overview fell **61%** between June 2024 and September 2025. But brands cited inside the AI Overview earned about **35% higher organic CTR** than brands not cited on the same page. Seer notes this is correlation, not proof citation alone causes the lift — stronger brands may simply get cited more. Still, visibility inside the answer now matters alongside ranking below it."
      },
      {
        "type": "heading",
        "text": "Ranking #1 is no longer the finish line"
      },
      {
        "type": "paragraph",
        "text": "The good news for Indonesian small businesses is that not every search behaves the same way. AI summaries appear most often on informational, question-shaped queries — the “what”, “why”, and “how” searches. Searches with buying intent behave differently: someone typing “rental PS terdekat”, “digital printing Babarsari”, or “jasa AC panggilan Jogja” usually wants a place, a price, a phone number, and directions. Those searches still end in calls, chats, and visits — if your business is the one Google can confidently show."
      },
      {
        "type": "stat",
        "value": "46%",
        "label": "Share of Google searches with local intent; 76% of “near me” searchers visit a related business within a day (Backlinko compilation, 2025)"
      },
      {
        "type": "heading",
        "text": "What to fix this week (before writing more content)"
      },
      {
        "type": "list",
        "items": [
          "**Claim and complete your Google Business Profile.** Correct category, accurate opening hours including holidays, service area, WhatsApp number, and at least ten real photos of your place, products, and team — not stock images.",
          "**Keep name, address, and phone identical everywhere.** Your Google profile, website, Instagram, and marketplace listings should match exactly, so Google never has to guess which version is true.",
          "**Collect and reply to reviews.** Ask happy customers for honest reviews and respond to every one, including the negative ones. In local search, fresh reviews are a trust signal competitors cannot copy overnight.",
          "**Make service pages answer buying questions.** Price ranges, service area, process, timeline, and a clear WhatsApp button beat poetic paragraphs. Write in the words customers actually type, including your city or neighborhood.",
          "**Check that Google can index you.** Register the site in Google Search Console, confirm key pages are indexed, and make sure the site loads fast on a mid-range phone. A page Google cannot crawl cannot be cited by its AI either."
        ]
      },
      {
        "type": "heading",
        "text": "Content that AI can cite — and humans still click"
      },
      {
        "type": "paragraph",
        "text": "Google's own guidance for AI Overviews and AI Mode is refreshingly unglamorous: optimizing for generative AI search is **still SEO**. There is no special file to install and no requirement to chop articles into tiny pieces. What Google asks for is valuable, non-commodity content — first-hand experience, original numbers, clear structure, and information kept accurate and up to date. For a small business, that means publishing what only you know: real price ranges, before-and-after results, common customer mistakes, local case notes, and honest comparisons. Generic tips copied from other websites give AI nothing unique to cite and give readers no reason to click."
      },
      {
        "type": "callout",
        "text": "Practical rule: if your page could have been written by anyone, anywhere, it will struggle in AI search. If it contains your prices, your area, your process, and your proof, it becomes citable — and clickable."
      },
      {
        "type": "paragraph",
        "text": "Finally, change how you read the numbers. Impressions may rise while clicks fall, because your business can be seen inside an AI answer without a visit. Track actions that pay rent instead: calls, WhatsApp chats, direction requests, and quote requests. If traffic dips but inquiries hold steady, AI search may be filtering casual readers and sending fewer, more serious buyers. If both fall, fix profile, reviews, and service pages — in that order."
      },
      {
        "type": "paragraph",
        "text": "AI answers are not killing search for small businesses; they are raising the standard for being chosen. Businesses that keep their local profile sharp, publish genuinely useful local content, and measure leads instead of vanity traffic will still be found — and, more importantly, contacted. That is exactly the work our Performance & Growth and Digital Presence services are built for: making sure that when Google answers, your business is part of the answer."
      }
    ],
    "bodyId": [
      {
        "type": "paragraph",
        "text": "Coba cari pertanyaan sederhana tentang kategori bisnismu sendiri — “berapa harga buat website”, “kopi enak dekat kampus”, “cara memperbaiki atap bocor”. Kemungkinan besar Google sekarang menjawab sebelum menampilkan daftar tautan biru yang familiar. Ringkasan AI di posisi teratas itu memang memudahkan pencari, tapi bagi bisnis yang dulu mendapatkan kliknya, permainan berubah: **ditemukan tidak lagi sama dengan dikunjungi**."
      },
      {
        "type": "stat",
        "value": "8% vs 15%",
        "label": "Persentase kunjungan Google di mana pengguna mengklik hasil tradisional, dengan vs tanpa ringkasan AI (Pew Research Center, data browsing Maret 2025)"
      },
      {
        "type": "paragraph",
        "text": "Pew Research Center menganalisis browsing 900 orang dewasa di AS sepanjang Maret 2025, mencakup 68.879 pencarian Google. Saat ringkasan AI muncul, pengguna hanya mengklik hasil tradisional pada **8% kunjungan**, dibandingkan **15%** saat ringkasan tidak muncul. Klik pada tautan di dalam ringkasannya sendiri bahkan lebih jarang, sekitar **1%**. Artinya, kotak jawaban itu bukan sekadar menggeser tautanmu ke bawah — untuk banyak pencarian informasional, perjalanan berakhir sebelum websitemu sempat bicara."
      },
      {
        "type": "paragraph",
        "text": "Data pemasaran menunjukkan pola serupa. Seer Interactive melacak kueri informasional di akun-akun kliennya dan menemukan click-through rate organik pada kueri dengan AI Overview turun **61%** antara Juni 2024 dan September 2025. Tapi ada sisi menariknya: brand yang dikutip di dalam AI Overview meraih CTR organik sekitar **35% lebih tinggi** dibanding brand yang tidak dikutip di halaman hasil yang sama. Seer sendiri menegaskan ini korelasi, bukan bukti bahwa dikutip saja yang menyebabkan kenaikan — brand yang lebih kuat memang lebih sering dikutip. Meski begitu arahnya jelas: terlihat di dalam jawaban kini sama pentingnya dengan peringkat di bawahnya."
      },
      {
        "type": "heading",
        "text": "Peringkat #1 bukan lagi garis finis"
      },
      {
        "type": "paragraph",
        "text": "Kabar baiknya bagi usaha kecil di Indonesia: tidak semua pencarian berperilaku sama. Ringkasan AI paling sering muncul pada kueri informasional berbentuk pertanyaan — pencarian “apa”, “kenapa”, dan “bagaimana”. Pencarian dengan niat membeli berbeda: orang yang mengetik “rental PS terdekat”, “digital printing Babarsari”, atau “jasa AC panggilan Jogja” biasanya menginginkan tempat, harga, nomor telepon, dan rute. Pencarian seperti itu tetap berakhir pada telepon, chat, dan kunjungan — asalkan bisnismulah yang bisa ditampilkan Google dengan yakin."
      },
      {
        "type": "stat",
        "value": "46%",
        "label": "Persentase pencarian Google yang berniat lokal; 76% pencari “near me” mengunjungi bisnis terkait dalam satu hari (kompilasi Backlinko, 2025)"
      },
      {
        "type": "heading",
        "text": "Yang perlu dibereskan minggu ini (sebelum menulis konten lagi)"
      },
      {
        "type": "list",
        "items": [
          "**Klaim dan lengkapi Google Business Profile.** Kategori yang tepat, jam buka akurat termasuk hari libur, area layanan, nomor WhatsApp, dan minimal sepuluh foto asli tempat, produk, dan timmu — bukan foto stok.",
          "**Samakan nama, alamat, dan nomor telepon di semua tempat.** Profil Google, website, Instagram, dan listing marketplace harus identik persis, supaya Google tidak perlu menebak mana yang benar.",
          "**Kumpulkan dan balas ulasan.** Minta ulasan jujur dari pelanggan yang puas dan balas semuanya, termasuk yang negatif. Di pencarian lokal, ulasan segar adalah sinyal kepercayaan yang tidak bisa ditiru kompetitor dalam semalam.",
          "**Buat halaman layanan menjawab pertanyaan pembeli.** Kisaran harga, area layanan, proses, timeline, dan tombol WhatsApp yang jelas mengalahkan paragraf puitis. Tulis dengan kata yang benar-benar diketik pelanggan, termasuk kota atau kawasanmu.",
          "**Pastikan Google bisa mengindeksmu.** Daftarkan situs di Google Search Console, pastikan halaman penting terindeks, dan pastikan situs cepat dibuka di ponsel kelas menengah. Halaman yang tidak bisa di-crawl Google juga tidak bisa dikutip AI-nya."
        ]
      },
      {
        "type": "heading",
        "text": "Konten yang bisa dikutip AI — dan tetap diklik manusia"
      },
      {
        "type": "paragraph",
        "text": "Panduan resmi Google untuk AI Overviews dan AI Mode ternyata tidak glamor: optimasi untuk pencarian AI generatif **tetaplah SEO**. Tidak ada file khusus yang harus dipasang dan tidak ada kewajiban memotong artikel jadi potongan kecil. Yang diminta Google adalah konten bernilai dan tidak komoditas — pengalaman langsung, angka orisinal, struktur jelas, dan informasi yang akurat serta mutakhir. Bagi usaha kecil, artinya terbitkan hal yang hanya kamu yang tahu: kisaran harga nyata, hasil sebelum-sesudah, kesalahan umum pelanggan, catatan kasus lokal, dan perbandingan yang jujur. Tips generik hasil salinan dari website lain tidak memberi AI sesuatu yang unik untuk dikutip, dan tidak memberi pembaca alasan untuk klik."
      },
      {
        "type": "callout",
        "text": "Aturan praktisnya: kalau halamanmu bisa ditulis siapa saja, di mana saja, ia akan kesulitan di pencarian AI. Kalau isinya harga, area, proses, dan buktimu sendiri, ia menjadi layak dikutip — dan layak diklik."
      },
      {
        "type": "paragraph",
        "text": "Terakhir, ubah cara membaca angka. Impresi bisa naik sementara klik turun, karena bisnismu bisa terlihat di dalam jawaban AI tanpa kunjungan. Lacak tindakan yang membayar sewa: telepon masuk, chat WhatsApp, permintaan rute dari Google Maps, dan permintaan penawaran. Kalau traffic turun tapi inquiry stabil, pencarian AI mungkin sedang menyaring pembaca kasual dan mengirim pembeli yang lebih serius. Kalau keduanya turun, profil, ulasan, dan halaman layananmu perlu dibereskan — dengan urutan itu."
      },
      {
        "type": "paragraph",
        "text": "Jawaban AI tidak membunuh pencarian bagi usaha kecil; ia menaikkan standar untuk dipilih. Bisnis yang menjaga profil lokalnya rapi, menerbitkan konten lokal yang benar-benar berguna, dan mengukur leads alih-alih traffic vanity akan tetap ditemukan — dan yang lebih penting, dihubungi. Itulah pekerjaan yang dibangun layanan Performance & Growth dan Digital Presence kami: memastikan saat Google menjawab, bisnismu menjadi bagian dari jawabannya."
      }
    ],
    "type": "Journal",
    "categories": [
      "Marketing"
    ],
    "date": "2026-12-05",
    "readTime": "5 menit baca",
    "readingMinutes": 5,
    "author": "Ibrahim",
    "palette": [
      "#B8DFCE",
      "#FF9EC4"
    ],
    "sources": [
      "https://www.pewresearch.org/short-reads/2025/12/09/striking-findings-from-2025/",
      "https://developers-dot-devsite-v2-prod.appspot.com/search/docs/fundamentals/ai-optimization-guide",
      "https://kotajogja.co.id/2403/strategi-seo-umkm-jogja-agar-mudah-ditemukan-pelanggan/",
      "https://aecited.com/posts/ai-overviews-ctr-studies-compared/"
    ]
  },
  {
    "author": "Ibrahim",
    "body": [
      {
        "text": "Ask an Indonesian small-business owner where sales actually happen and the honest answer is rarely a website. It is a phone. Orders arrive as WhatsApp chats, questions come in at 11 p.m., and the catalog is a folder of photos forwarded one by one. That is the shape of Indonesian commerce: a 2024 Statistics Indonesia (BPS) survey found **94.76% of online businesses sell through instant-messaging apps** such as WhatsApp, far ahead of the 29.66% relying on social media. Your customers are not waiting for you to build a store. They are already chatting.",
        "type": "paragraph"
      },
      {
        "label": "of Indonesian internet users message a business on WhatsApp every day, according to Kantar research presented by Meta in August 2026 — up from 60% in 2024.",
        "type": "stat",
        "value": "71%"
      },
      {
        "text": "That figure, presented at the WhatsApp Business Summit in Jakarta on 11 August 2026, shows where the closing happens. But discovery — the moment a stranger first wants your product — increasingly happens on short video. TikTok Shop recorded about **US$13.1 billion in GMV in Indonesia in 2025** (Momentum Works), its second-largest market after the United States. Shopee still leads with roughly 54% share; TikTok Shop with Tokopedia holds about 38%. Video creates the craving; the marketplace and the chat window fight over who gets paid.",
        "type": "paragraph"
      },
      {
        "text": "Three rails, three different jobs",
        "type": "heading"
      },
      {
        "text": "The mistake many small businesses make is treating these channels as rivals. Each rail does a job the others cannot. Short video is your loudest salesperson: it demonstrates and reaches people who have never heard of you. Marketplaces are your cash register with built-in traffic and buyer protection — but you pay rent on every sale, and the rent is rising. From 18 May 2026, TikTok Shop raised its dynamic commission cap from Rp40,000 to **Rp650,000 per item**. It only bites on higher-priced products, but it proves platform fees are set by the platform, not you. WhatsApp is your relationship: no commission, direct access to repeat buyers, and where hesitant customers ask the questions that decide the sale.",
        "type": "paragraph"
      },
      {
        "items": [
          "**Short video (TikTok, Reels, Shorts):** discovery. Show the product working, not just sitting. One honest demo beats ten polished posters.",
          "**Marketplace (Shopee, TikTok Shop, Tokopedia):** transaction. Borrow their traffic and trust, but recalculate your margin per product after commissions and logistics fees.",
          "**WhatsApp Business:** retention. Catalog, quick replies, and broadcast to past buyers turn one-time orders into repeat customers you actually own.",
          "**Your own website:** credibility. The address you control, where margins, data, and the brand story are yours — even if most sales still close elsewhere."
        ],
        "type": "list"
      },
      {
        "text": "The WhatsApp playbook that actually works",
        "type": "heading"
      },
      {
        "text": "Most businesses have WhatsApp; few have a system inside it. Start free: a complete business profile, a catalog with clear photos and prices, and quick replies for the five questions you answer daily — price, stock, shipping, payment, opening hours. Meta's Business Agent, launched in Indonesia at the August 2026 summit, can answer routine chats automatically around the clock using your catalog, and 83% of surveyed Indonesian consumers said AI agents help them get information faster. Let it handle repetition; humans handle judgment.",
        "type": "paragraph"
      },
      {
        "text": "The 71 percent figure means 7 out of 10 adult internet users in Indonesia exchange WhatsApp chats with businesses every day. — Sandhya Devanathan, VP India & Southeast Asia, Meta",
        "type": "quote"
      },
      {
        "text": "Speed is the real conversion lever in chat commerce. A customer comparing three sellers usually buys from whoever answers first and clearly. That is why the catalog matters: with prices visible in chat, the conversation starts at \"I want this one\" instead of \"how much is it?\" Every message removed between interest and payment is margin kept. And because the number is yours, every satisfied buyer becomes a contact you can reach again without paying a platform — as long as you respect consent and never spam.",
        "type": "paragraph"
      },
      {
        "text": "Where your own website fits",
        "type": "heading"
      },
      {
        "text": "None of this makes a website obsolete; it changes its job. In 2026 a small-business website is less a checkout machine than a trust anchor: the link in your bio, on packaging, and in proposals, where your story, prices, and proof live under your own name. It is also insurance. Algorithms change, commission caps jump, accounts get restricted — a business running entirely through one platform is renting its future. Our recommended setup: a fast one-page or company site whose main call to action opens WhatsApp, fed by short video, with marketplace storefronts kept for reach. Each channel points at the others; none can switch you off.",
        "type": "paragraph"
      },
      {
        "text": "Rule of thumb: rent reach from platforms, but own the relationship. Video and marketplaces find customers; WhatsApp and your website keep them.",
        "type": "callout"
      },
      {
        "text": "Start this week, in order. First, fix your WhatsApp Business profile and catalog — free, and where your buyers already are. Second, post three short product videos, however rough, and watch the questions they generate. Third, recalculate marketplace margins with today's fees, not last year's. Then build the simple website that ties it together. In Indonesia's chat-first market, winners are not the businesses with the fanciest store. They are the ones who answer fastest, in the app their customers never close.",
        "type": "paragraph"
      }
    ],
    "bodyId": [
      {
        "text": "Tanya pemilik usaha kecil di Indonesia di mana penjualan sebenarnya terjadi, dan jawaban jujurnya jarang berupa website. Jawabannya adalah ponsel. Pesanan masuk sebagai chat WhatsApp, pertanyaan produk datang jam 11 malam, dan katalognya berupa folder foto yang diteruskan satu per satu. Itu bukan kegagalan adopsi digital — itulah bentuk perdagangan Indonesia. Survei Badan Pusat Statistik (BPS) tahun 2024 mencatat **94,76% pelaku usaha online di Indonesia berjualan lewat aplikasi pesan instan** seperti WhatsApp, jauh di atas 29,66% yang mengandalkan media sosial. Pelangganmu tidak menunggu kamu membangun toko. Mereka sudah sedang mengobrol.",
        "type": "paragraph"
      },
      {
        "label": "pengguna internet Indonesia mengirim pesan ke bisnis lewat WhatsApp setiap hari, menurut riset Kantar yang dipaparkan Meta pada Agustus 2026 — naik dari 60% pada 2024.",
        "type": "stat",
        "value": "71%"
      },
      {
        "text": "Angka itu, yang dipaparkan di WhatsApp Business Summit Jakarta pada 11 Agustus 2026, menunjukkan di mana transaksi ditutup. Tapi itu baru separuh cerita. Penemuan — momen ketika orang asing pertama kali menginginkan produkmu — makin sering terjadi di video pendek. TikTok Shop mencatat GMV sekitar **US$13,1 miliar di Indonesia pada 2025**, menurut Momentum Works, menjadikannya pasar TikTok Shop terbesar kedua di dunia setelah Amerika Serikat. Shopee masih memimpin dengan pangsa pasar sekitar 54%, sedangkan TikTok Shop bersama Tokopedia memegang sekitar 38%. Video menciptakan keinginan; marketplace dan jendela chat berebut siapa yang dibayar.",
        "type": "paragraph"
      },
      {
        "text": "Tiga rel, tiga tugas berbeda",
        "type": "heading"
      },
      {
        "text": "Kesalahan banyak usaha kecil adalah memperlakukan kanal-kanal ini sebagai rival lalu memilih satu. Setiap rel punya tugas yang tidak bisa dilakukan rel lain. Video pendek adalah sales terbesarmu: ia mendemonstrasikan, menghibur, dan menjangkau orang yang belum pernah mendengarmu. Marketplace adalah kasir dengan trafik dan perlindungan pembeli bawaan — tapi kamu membayar sewa di setiap penjualan, dan sewanya naik. Mulai 18 Mei 2026, TikTok Shop menaikkan batas maksimum Biaya Komisi Dinamis dari Rp40.000 menjadi **Rp650.000 per item**. Batas itu hanya terasa pada produk berharga tinggi, tapi ini pengingat bahwa biaya platform ditentukan platform, bukan kamu. WhatsApp, sementara itu, adalah relasimu: tanpa komisi, akses langsung ke pembeli berulang, dan tempat pelanggan yang ragu mengajukan pertanyaan penentu pembelian.",
        "type": "paragraph"
      },
      {
        "items": [
          "**Video pendek (TikTok, Reels, Shorts):** penemuan. Tunjukkan produknya bekerja, bukan cuma diam. Satu demo jujur mengalahkan sepuluh poster poles.",
          "**Marketplace (Shopee, TikTok Shop, Tokopedia):** transaksi. Pinjam trafik dan kepercayaan mereka, tapi hitung ulang margin per produk setelah komisi dan biaya logistik.",
          "**WhatsApp Business:** retensi. Katalog, balasan cepat, dan broadcast ke pembeli lama mengubah pesanan sekali jadi pelanggan berulang yang benar-benar kamu miliki.",
          "**Website milikmu sendiri:** kredibilitas. Alamat yang kamu kendalikan, tempat margin, data, dan cerita brand menjadi milikmu — meski sebagian besar penjualan tetap ditutup di tempat lain."
        ],
        "type": "list"
      },
      {
        "text": "Playbook WhatsApp yang benar-benar bekerja",
        "type": "heading"
      },
      {
        "text": "Kebanyakan bisnis sudah punya WhatsApp; sedikit yang punya sistem di dalamnya. Mulai dari lapisan gratis: profil bisnis yang lengkap, katalog dengan foto dan harga yang jelas, serta balasan cepat untuk lima pertanyaan yang kamu jawab setiap hari — harga, stok, ongkir, pembayaran, jam buka. Meta Business Agent, yang diluncurkan di Indonesia pada summit Agustus 2026, kini bisa menjawab chat rutin secara otomatis sepanjang waktu memakai katalog dan informasi bisnismu, dan 83% konsumen Indonesia yang disurvei mengatakan agen AI membantu mereka mendapat informasi lebih cepat. Kamu tidak perlu mencintai chatbot untuk memakainya menjawab pertanyaan berulang, sementara manusia menangani percakapan yang butuh pertimbangan.",
        "type": "paragraph"
      },
      {
        "text": "Angka 71 persen itu berarti 7 dari 10 orang dewasa pengguna internet di Indonesia berkirim chat WA dengan bisnis setiap hari. — Sandhya Devanathan, VP India & Southeast Asia, Meta",
        "type": "quote"
      },
      {
        "text": "Kecepatan adalah tuas konversi sebenarnya di chat commerce. Pelanggan yang membandingkan tiga penjual biasanya membeli dari yang menjawab paling dulu dan paling jelas. Karena itu katalog penting: ketika harga terlihat di dalam chat, percakapan dimulai dari \"saya mau yang ini\", bukan \"berapa harganya?\" Setiap pesan yang kamu hilangkan antara minat dan pembayaran adalah margin yang kamu simpan. Dan karena nomornya milikmu, setiap pembeli yang puas menjadi kontak yang bisa kamu jangkau lagi tanpa membayar platform — selama kamu menghormati izin dan tidak spam.",
        "type": "paragraph"
      },
      {
        "text": "Di mana posisi website milikmu sendiri",
        "type": "heading"
      },
      {
        "text": "Semua ini tidak membuat website usang; ia mengubah tugasnya. Website usaha kecil di 2026 bukan lagi mesin checkout, melainkan jangkar kepercayaan: tautan yang kamu taruh di bio, kemasan, dan proposal, tempat cerita, harga, dan buktimu tinggal atas namamu sendiri. Ia juga asuransi. Algoritma berubah, batas komisi melonjak belasan kali lipat, akun dibatasi — bisnis yang seluruh pendapatannya berjalan lewat satu platform sedang menyewa masa depannya. Susunan praktis yang kami rekomendasikan adalah situs satu halaman atau company profile cepat yang ajakan utamanya membuka WhatsApp, diumpan konten video pendek, dengan etalase marketplace dipertahankan untuk jangkauan. Setiap kanal menunjuk ke kanal lain; tidak ada yang bisa mematikanmu.",
        "type": "paragraph"
      },
      {
        "text": "Patokannya: sewa jangkauan dari platform, tapi miliki relasinya. Video dan marketplace menemukan pelanggan; WhatsApp dan websitemu mempertahankannya.",
        "type": "callout"
      },
      {
        "text": "Mulai minggu ini, berurutan. Pertama, bereskan profil dan katalog WhatsApp Business — gratis, dan di sanalah pembelimu berada. Kedua, unggah tiga video produk pendek, sekasar apa pun, dan perhatikan pertanyaan yang muncul. Ketiga, hitung ulang margin marketplace-mu dengan biaya hari ini, bukan tahun lalu. Lalu bangun website sederhana yang mengikat semuanya. Di pasar Indonesia yang mengutamakan chat, pemenangnya bukan bisnis dengan toko termewah. Pemenangnya adalah yang menjawab paling cepat, di aplikasi yang tidak pernah ditutup pelanggannya.",
        "type": "paragraph"
      }
    ],
    "categories": [
      "Marketing"
    ],
    "date": "2026-12-05",
    "excerpt": "In Indonesia, selling in 2026 runs on three rails: short video creates demand, marketplaces capture it, and WhatsApp closes it. Here is how a small business should split its energy across all three — without renting its whole future from a platform.",
    "excerptId": "Di Indonesia, jualan di 2026 berjalan di tiga rel: video pendek menciptakan permintaan, marketplace menangkapnya, dan WhatsApp menutup transaksinya. Ini cara usaha kecil membagi energi ke ketiganya — tanpa menyewa seluruh masa depannya dari satu platform.",
    "id": "jualan-di-whatsapp-tiktok-website",
    "palette": [
      "#F4C4D8",
      "#0F7A55"
    ],
    "photo": "https://www.nextinsurance.com/wp-content/uploads/2023/03/EDU_WC-Sole-Prop-1000-550.jpeg",
    "readTime": "5 menit baca",
    "readingMinutes": 5,
    "slug": "jualan-di-whatsapp-tiktok-website",
    "sources": [
      "https://blabak.com/brand-global-pindah-jualan-ke-kolom-chat-whatsapp-umkm-ri-ada-di-titik-krusial",
      "https://impostmedia.com/articles/view/data-social-commerce-dan-tiktok-shop-indonesia-terbaru",
      "https://sendwia.com/blog/rekap-whatsapp-business-summit-2026"
    ],
    "title": "Your Customers Already Live in WhatsApp. Your Shop Should Too",
    "titleId": "Pelangganmu Sudah Hidup di WhatsApp. Tokomu Seharusnya Juga",
    "type": "Journal"
  },
  {
    "id": "asisten-ai-jawab-chat-pelanggan-umkm",
    "slug": "asisten-ai-jawab-chat-pelanggan-umkm",
    "photo": "https://kira.id/images/blog/customer-service-trends-2026.jpg",
    "title": "Your Customers Chat at 10 P.M. Who Answers? The Case for an AI Assistant — With a Human Escape Hatch",
    "titleId": "Pelanggan Chat Jam 10 Malam, Siapa yang Jawab? Alasan UMKM Perlu Asisten AI — Asal Ada Jalan ke Manusia",
    "excerpt": "44% of Indonesian MSME owners want AI-powered replies on WhatsApp. Here is what an AI assistant can genuinely do for your shop, where it can go wrong, and a checklist to start safely.",
    "excerptId": "44% pemilik UMKM Indonesia menginginkan balasan berbasis AI di WhatsApp. Ini yang benar-benar bisa dilakukan asisten AI untuk toko Anda, di mana risikonya, dan checklist untuk memulai dengan aman.",
    "body": [
      {
        "type": "paragraph",
        "text": "It is 10 p.m. Your shop is closed, your admin has gone home, and a customer is asking on WhatsApp whether the blue one is still in stock and how much shipping to Sleman costs. By morning, they have bought from the shop that answered at 10:01. This is the quiet problem AI customer-service assistants are built to solve — and in Indonesia, where business runs on chat, it is no longer a big-company luxury."
      },
      {
        "type": "stat",
        "value": "44%",
        "label": "of Indonesian MSME owners in a Meta and YouGov survey named AI-powered customer replies on WhatsApp and Messenger as the capability they most want to use"
      },
      {
        "type": "heading",
        "text": "Why now: the demand is already here"
      },
      {
        "type": "paragraph",
        "text": "A Meta and YouGov survey of 3,983 small-business owners across nine Asia-Pacific markets, including Indonesia, found that **39% of Indonesian MSME owners see AI tools and autonomous AI agents as equally useful**. The most wanted capability was automated customer replies through messaging apps (44%), and the task owners are most willing to hand to an AI agent is answering customer questions (34%). Meta also reports weekly conversations through its business AI features on WhatsApp and Messenger grew tenfold to **10 million** since the start of 2026 — customers are already talking to these systems, whether your business uses one or not."
      },
      {
        "type": "paragraph",
        "text": "The example Meta highlights is Zayya, a modest-fashion business from Bogor run by Husnul Khotimah. Using Meta Business Agent for routine questions — prices, materials, sizes, purchase links — Zayya reports responses **15 to 30 times faster**, with around **80% of 185 customer conversations** handled by automated replies, saving roughly two to three hours of work a day. One business is not a benchmark, and vendor case studies deserve skepticism. But the pattern is believable: most customer chats are the same ten questions, asked again and again."
      },
      {
        "type": "heading",
        "text": "What an AI assistant is actually good at"
      },
      {
        "type": "list",
        "items": [
          "**Instant first response, around the clock.** Price, stock, opening hours, location, and shipping questions answered in seconds, including at night and on holidays.",
          "**Consistency.** Every customer gets the same accurate price list and policy wording, instead of whichever version the admin on duty remembers.",
          "**Triage.** The assistant collects name, order details, and intent before a human steps in, so your team starts with context instead of \"hello, how can I help?\"",
          "**Follow-up.** Order confirmations, payment reminders, and delivery updates sent automatically — the messages businesses most often forget.",
          "**Data.** Every repeated question is a signal: if fifty people ask about sizes, your product page is missing something."
        ]
      },
      {
        "type": "heading",
        "text": "The limits nobody puts in the brochure"
      },
      {
        "type": "paragraph",
        "text": "Here is the honest part. Gartner research cited in 2026 customer-service trend reporting found that **87% of customers say an option to reach a human agent is essential** when a company uses generative AI, and only **27% would try a chatbot again after a bad experience**. One confident wrong answer — an invented price, a promised discount that does not exist — can cost you the customer for good. AI models can hallucinate, especially when they are allowed to improvise beyond your actual product and policy information."
      },
      {
        "type": "paragraph",
        "text": "Privacy is the other limit. In the Meta and YouGov survey, **40% of MSME owners named privacy as their main concern** about autonomous AI agents. Chat logs contain names, phone numbers, addresses, and sometimes payment details. In Indonesia, PP 33/2026 sets a compliance deadline of **16 January 2027** for personal-data obligations, so where customer chats are stored — and who can read them — is becoming a legal question, not just an operational one. An assistant that answers from your own written sources, says \"I don't know\" when the answer is not there, and hands over cleanly to a person is the whole design, not a nice-to-have."
      },
      {
        "type": "callout",
        "text": "Rule of thumb: let AI answer what is written down, and let humans handle what is felt — complaints, negotiations, exceptions, and anything involving money disputes."
      },
      {
        "type": "heading",
        "text": "A practical starting checklist for MSMEs"
      },
      {
        "type": "list",
        "items": [
          "**Write your source of truth first.** One document with prices, stock rules, shipping, returns, and opening hours. The assistant is only as good as this file.",
          "**Start with the top 10 questions.** Automate those; leave everything else to your team while you learn.",
          "**Always offer a human exit.** A visible \"chat with admin\" option, and automatic handover when the customer is frustrated or the question is outside scope.",
          "**Keep the chat history in the handover.** Customers hate repeating themselves; your admin should see what the assistant already said.",
          "**Review transcripts weekly.** Fix wrong answers at the source document, not one chat at a time.",
          "**Mind the data.** Know where chat logs live, who has access, and how long they are kept — before the January 2027 deadline forces the question."
        ]
      },
      {
        "type": "paragraph",
        "text": "None of this requires replacing your team. Businesses getting value from AI assistants treat them as a night shift and first responder, not a substitute for judgment. At Agats, this is the kind of system we help brands set up: an assistant grounded in your real catalog and policies, on the channels customers already use, with a clear path to a human. The question is no longer whether your customers chat at 10 p.m. — they do. It is who answers."
      }
    ],
    "bodyId": [
      {
        "type": "paragraph",
        "text": "Jam 10 malam. Toko sudah tutup, admin sudah pulang, dan seorang pelanggan bertanya lewat WhatsApp apakah yang warna biru masih ada, berapa ongkir ke Sleman, dan apakah bisa bayar transfer. Besok paginya, dia sudah membeli di toko yang menjawab jam 22.01. Inilah masalah senyap yang ingin diselesaikan asisten AI untuk layanan pelanggan — dan di Indonesia, tempat bisnis berjalan lewat chat, ini bukan lagi kemewahan perusahaan besar."
      },
      {
        "type": "stat",
        "value": "44%",
        "label": "pemilik UMKM Indonesia dalam survei Meta dan YouGov menyebut balasan pelanggan berbasis AI di WhatsApp dan Messenger sebagai kemampuan yang paling ingin mereka manfaatkan"
      },
      {
        "type": "heading",
        "text": "Kenapa sekarang: permintaannya sudah ada"
      },
      {
        "type": "paragraph",
        "text": "Survei Meta dan YouGov terhadap 3.983 pemilik usaha kecil di sembilan pasar Asia Pasifik, termasuk Indonesia, menemukan **39% pemilik UMKM Indonesia menilai perangkat AI dan agen AI otonom sama-sama bermanfaat** bagi bisnis mereka. Kemampuan yang paling diminati adalah respons pelanggan otomatis melalui aplikasi perpesanan, dipilih 44% responden, dan tugas yang paling bersedia dipercayakan kepada agen AI adalah menjawab pertanyaan pelanggan (34%). Meta juga melaporkan percakapan mingguan melalui fitur AI bisnis di WhatsApp dan Messenger meningkat sepuluh kali lipat menjadi **10 juta percakapan** sejak awal 2026 — tanda bahwa pelanggan sudah berbicara dengan sistem seperti ini, entah bisnis Anda memakainya atau tidak."
      },
      {
        "type": "paragraph",
        "text": "Contoh yang disorot Meta adalah Zayya, bisnis fesyen modest asal Bogor milik Husnul Khotimah. Dengan Meta Business Agent untuk pertanyaan rutin — harga, bahan, ukuran, tautan pembelian — Zayya melaporkan waktu respons **15 sampai 30 kali lebih cepat**, dengan sekitar **80% dari 185 percakapan pelanggan** ditangani respons otomatis, menghemat kira-kira dua sampai tiga jam kerja setiap hari. Satu bisnis bukan patokan, dan studi kasus dari vendor memang layak disikapi skeptis. Tapi polanya masuk akal: sebagian besar chat pelanggan adalah sepuluh pertanyaan yang sama, ditanyakan berulang-ulang."
      },
      {
        "type": "heading",
        "text": "Untuk apa asisten AI sebenarnya bagus"
      },
      {
        "type": "list",
        "items": [
          "**Respons pertama instan, 24 jam.** Pertanyaan harga, stok, jam buka, lokasi, dan ongkir dijawab dalam hitungan detik, termasuk malam hari dan hari libur.",
          "**Konsistensi.** Setiap pelanggan menerima daftar harga dan redaksi kebijakan yang sama dan akurat, bukan versi yang diingat admin yang sedang bertugas.",
          "**Penyaringan awal.** Asisten mengumpulkan nama, detail pesanan, dan kebutuhan sebelum manusia turun tangan, sehingga tim Anda mulai dengan konteks, bukan \"halo, ada yang bisa dibantu?\"",
          "**Tindak lanjut.** Konfirmasi pesanan, pengingat pembayaran, dan update pengiriman terkirim otomatis — pesan-pesan yang paling sering dilupakan bisnis.",
          "**Data.** Setiap pertanyaan berulang adalah sinyal: kalau lima puluh orang menanyakan ukuran, halaman produk Anda kekurangan sesuatu."
        ]
      },
      {
        "type": "heading",
        "text": "Batasan yang tidak ditulis di brosur"
      },
      {
        "type": "paragraph",
        "text": "Ini bagian jujurnya. Riset Gartner yang dikutip dalam laporan tren customer service 2026 menemukan **87% pelanggan menganggap pilihan menghubungi agen manusia wajib ada** saat perusahaan memakai AI generatif, dan hanya **27% yang mau mencoba chatbot lagi setelah pengalaman buruk**. Satu jawaban salah yang terdengar yakin — harga karangan, janji diskon yang tidak ada — bisa membuat pelanggan pergi selamanya. Model AI bisa berhalusinasi, terutama kalau dibiarkan berimprovisasi di luar informasi produk dan kebijakan Anda yang sebenarnya."
      },
      {
        "type": "paragraph",
        "text": "Privasi adalah batasan lainnya. Dalam survei Meta dan YouGov, **40% pemilik UMKM menyebut privasi sebagai kekhawatiran utama** terkait agen AI otonom. Log chat berisi nama, nomor telepon, alamat, dan kadang detail pembayaran. Di Indonesia, PP 33/2026 menetapkan tenggat kepatuhan **16 Januari 2027** untuk kewajiban data pribadi, jadi di mana chat pelanggan Anda disimpan — dan siapa yang bisa membacanya — mulai menjadi pertanyaan hukum, bukan sekadar operasional. Asisten yang menjawab dari sumber tertulis Anda sendiri, berkata \"saya belum tahu\" saat jawabannya tidak ada, dan menyerahkan percakapan ke manusia dengan rapi bukanlah fitur tambahan; itulah inti desainnya."
      },
      {
        "type": "callout",
        "text": "Patokan sederhana: biarkan AI menjawab yang tertulis, dan manusia menangani yang terasa — keluhan, negosiasi, pengecualian, dan apa pun yang menyangkut sengketa uang."
      },
      {
        "type": "heading",
        "text": "Checklist memulai yang praktis untuk UMKM"
      },
      {
        "type": "list",
        "items": [
          "**Tulis sumber kebenaran Anda dulu.** Satu dokumen berisi harga, aturan stok, pengiriman, retur, dan jam buka. Asisten hanya sebaik dokumen ini.",
          "**Mulai dari 10 pertanyaan teratas.** Otomatiskan itu dulu; sisanya serahkan ke tim sambil Anda belajar.",
          "**Selalu sediakan jalan ke manusia.** Opsi \"chat dengan admin\" yang terlihat, dan serah terima otomatis saat pelanggan frustrasi atau pertanyaannya di luar cakupan.",
          "**Riwayat chat ikut saat serah terima.** Pelanggan benci mengulang cerita; admin Anda harus bisa melihat apa yang sudah dikatakan asisten.",
          "**Tinjau transkrip setiap minggu.** Perbaiki jawaban yang salah di dokumen sumbernya, bukan satu chat setiap kali.",
          "**Perhatikan datanya.** Ketahui di mana log chat disimpan, siapa yang punya akses, dan berapa lama disimpan — sebelum tenggat Januari 2027 memaksa pertanyaan itu."
        ]
      },
      {
        "type": "paragraph",
        "text": "Semua ini tidak mengharuskan Anda mengganti tim. Bisnis yang mendapat manfaat dari asisten AI memperlakukannya sebagai shift malam dan penanggap pertama, bukan pengganti pertimbangan manusia. Di Agats, sistem seperti inilah yang kami bantu siapkan untuk brand: asisten yang berpijak pada katalog dan kebijakan nyata Anda, terhubung ke kanal yang sudah dipakai pelanggan, dengan jalan yang jelas menuju manusia. Karena pertanyaannya bukan lagi apakah pelanggan Anda chat jam 10 malam — mereka memang chat. Pertanyaannya: siapa yang menjawab."
      }
    ],
    "type": "Journal",
    "categories": [
      "IT"
    ],
    "date": "2026-12-05",
    "readTime": "5 menit baca",
    "readingMinutes": 5,
    "author": "Ibrahim",
    "palette": [
      "#DCECE4",
      "#FF9EC4"
    ],
    "sources": [
      "https://olenka.id/survei-meta-39-umkm-indonesia-nilai-agen-ai-bermanfaat-untuk-bisnis",
      "https://kira.id/blog/customer-service-trends-2026"
    ]
  },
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
    price: "IDR 750K",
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
    price: "IDR 1.5M",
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
    price: "IDR 10M",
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
