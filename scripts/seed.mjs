import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import mysql from "mysql2/promise";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

// Load .env.local first, fallback to .env
dotenv.config({ path: path.join(ROOT_DIR, ".env.local") });
dotenv.config({ path: path.join(ROOT_DIR, ".env") });

const args = process.argv.slice(2);
const ifEmpty = args.includes("--if-empty");
const onlyQuran = args.includes("--quran");
const onlyHadith = args.includes("--hadith");
const seedAll = !onlyQuran && !onlyHadith;

const limitSurahsArg = args.find((a) => a.startsWith("--limit-surahs="));
const limitSurahs = limitSurahsArg ? Number(limitSurahsArg.split("=")[1]) : 114;

const booksArg = args.find((a) => a.startsWith("--books="));
const requestedBooks = booksArg
  ? booksArg.split("=")[1].split(",").map((s) => s.trim())
  : null;

const pad3 = (n) => String(n).padStart(3, "0");

async function fetchJson(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "IslamicMuhammad-Seeder/1.0" },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${url}`);
      }
      return await res.json();
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
    }
  }
}

function stripHtml(html) {
  if (!html) return "";
  return html
    .replace(/<sup[^>]*>.*?<\/sup>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const NAMES_OF_ALLAH = [
  [1, "الرَّحْمَنُ", "Ar-Rahman", "The Entirely Merciful"],
  [2, "الرَّحِيمُ", "Ar-Rahim", "The Especially Merciful"],
  [3, "الْمَلِكُ", "Al-Malik", "The King and Owner of Dominion"],
  [4, "الْقُدُّوسُ", "Al-Quddus", "The Absolutely Pure"],
  [5, "السَّلَامُ", "As-Salam", "The Perfection and Giver of Peace"],
  [6, "الْمُؤْمِنُ", "Al-Mu'min", "The One Who gives Emaan and Security"],
  [7, "الْمُهَيْمِنُ", "Al-Muhaymin", "The Guardian, The Witness, The Overseer"],
  [8, "الْعَزِيزُ", "Al-Aziz", "The All Mighty"],
  [9, "الْجَبَّارُ", "Al-Jabbar", "The Compeller, The Restorer"],
  [10, "الْمُتَكَبِّرُ", "Al-Mutakabbir", "The Supreme, The Majestic"],
  [11, "الْخَالِقُ", "Al-Khaliq", "The Creator, The Maker"],
  [12, "الْبَارِئُ", "Al-Bari'", "The Originator"],
  [13, "الْمُصَوِّرُ", "Al-Musawwir", "The Fashioner"],
  [14, "الْغَفَّارُ", "Al-Ghaffar", "The All- and Oft-Forgiving"],
  [15, "الْقَهَّارُ", "Al-Qahhar", "The Subduer, The Ever-Dominating"],
  [16, "الْوَهَّابُ", "Al-Wahhab", "The Giver of Gifts"],
  [17, "الرَّزَّاقُ", "Ar-Razzaq", "The Provider"],
  [18, "الْفَتَّاحُ", "Al-Fattah", "The Opener, The Judge"],
  [19, "الْعَلِيمُ", "Al-'Alim", "The All-Knowing, The Omniscient"],
  [20, "الْقَابِضُ", "Al-Qabid", "The Withholder"],
  [21, "الْبَاسِطُ", "Al-Basit", "The Extender"],
  [22, "الْخَافِضُ", "Al-Khafid", "The Reducer, The Abaser"],
  [23, "الرَّافِعُ", "Ar-Rafi'", "The Exalter, The Elevator"],
  [24, "الْمُعِزُّ", "Al-Mu'izz", "The Honourer, The Bestower"],
  [25, "الْمُذِلُّ", "Al-Mudhill", "The Dishonourer, The Humiliator"],
  [26, "السَّمِيعُ", "As-Sami'", "The All-Hearing"],
  [27, "الْبَصِيرُ", "Al-Basir", "The All-Seeing"],
  [28, "الْحَكَمُ", "Al-Hakam", "The Judge, The Giver of Justice"],
  [29, "الْعَدْلُ", "Al-'Adl", "The Utterly Just"],
  [30, "اللَّطِيفُ", "Al-Latif", "The Subtle One, The Most Gentle"],
  [31, "الْخَبِيرُ", "Al-Khabir", "The Acquainted, The All-Aware"],
  [32, "الْحَلِيمُ", "Al-Halim", "The Most Forbearing"],
  [33, "الْعَظِيمُ", "Al-'Azim", "The Magnificent, The Supreme"],
  [34, "الْغَفُورُ", "Al-Ghafur", "The Forgiving, The Exceedingly Forgiving"],
  [35, "الشَّكُورُ", "Ash-Shakur", "The Most Appreciative"],
  [36, "الْعَلِيُّ", "Al-'Aliyy", "The Most High, The Exalted"],
  [37, "الْكَبِيرُ", "Al-Kabir", "The Greatest, The Most Grand"],
  [38, "الْحَفِيظُ", "Al-Hafiz", "The Preserver, The All-Heedful"],
  [39, "الْمُقِيتُ", "Al-Muqit", "The Sustainer"],
  [40, "الْحَسِيبُ", "Al-Hasib", "The Reckoner, The Sufficient"],
  [41, "الْجَلِيلُ", "Al-Jalil", "The Majestic"],
  [42, "الْكَرِيمُ", "Al-Karim", "The Most Generous, The Most Esteemed"],
  [43, "الرَّقِيبُ", "Ar-Raqib", "The Watchful"],
  [44, "الْمُجِيبُ", "Al-Mujib", "The Responsive One"],
  [45, "الْوَاسِعُ", "Al-Wasi'", "The All-Encompassing, The Boundless"],
  [46, "الْحَكِيمُ", "Al-Hakim", "The All-Wise"],
  [47, "الْوَدُودُ", "Al-Wadud", "The Most Loving"],
  [48, "الْمَجِيدُ", "Al-Majid", "The Glorious, The Most Honorable"],
  [49, "الْبَاعِثُ", "Al-Ba'ith", "The Resurrector, The Raiser of the Dead"],
  [50, "الشَّهِيدُ", "Ash-Shahid", "The All- and Ever Witnessing"],
  [51, "الْحَقُّ", "Al-Haqq", "The Absolute Truth"],
  [52, "الْوَكِيلُ", "Al-Wakil", "The Trustee, The Disposer of Affairs"],
  [53, "الْقَوِيُّ", "Al-Qawiyy", "The All-Strong"],
  [54, "الْمَتِينُ", "Al-Matin", "The Firm, The Steadfast"],
  [55, "الْوَلِيُّ", "Al-Waliyy", "The Protecting Associate"],
  [56, "الْحَمِيدُ", "Al-Hamid", "The Praiseworthy"],
  [57, "الْمُحْصِي", "Al-Muhsi", "The All-Enumerating, The Counter"],
  [58, "الْمُبْدِئُ", "Al-Mubdi'", "The Originator, The Initiator"],
  [59, "الْمُعِيدُ", "Al-Mu'id", "The Restorer, The Reinstater"],
  [60, "الْمُحْيِي", "Al-Muhyi", "The Giver of Life"],
  [61, "الْمُمِيتُ", "Al-Mumit", "The Bringer of Death, The Destroyer"],
  [62, "الْحَيُّ", "Al-Hayy", "The Ever-Living"],
  [63, "الْقَيُّومُ", "Al-Qayyum", "The Sustainer, The Self-Subsisting"],
  [64, "الْوَاجِدُ", "Al-Wajid", "The Perceiver"],
  [65, "الْمَاجِدُ", "Al-Majid", "The Illustrious, The Magnificent"],
  [66, "الْوَاحِدُ", "Al-Wahid", "The One"],
  [67, "الْأَحَدُ", "Al-Ahad", "The Unique, The Only One"],
  [68, "الصَّمَدُ", "As-Samad", "The Eternal, Satisfier of Needs"],
  [69, "الْقَادِرُ", "Al-Qadir", "The Capable, The Powerful"],
  [70, "الْمُقْتَدِرُ", "Al-Muqtadir", "The Omnipotent"],
  [71, "الْمُقَدِّمُ", "Al-Muqaddim", "The Expediter, The Promoter"],
  [72, "الْمُؤَخِّرُ", "Al-Mu'akhkhir", "The Delayer, The Retarder"],
  [73, "الْأَوَّلُ", "Al-Awwal", "The First"],
  [74, "الْآخِرُ", "Al-Akhir", "The Last"],
  [75, "الظَّاهِرُ", "Az-Zahir", "The Manifest"],
  [76, "الْبَاطِنُ", "Al-Batin", "The Hidden One, Knower of the Hidden"],
  [77, "الْوَالِي", "Al-Wali", "The Governor, The Patron"],
  [78, "الْمُتَعَالِي", "Al-Muta'ali", "The Self Exalted"],
  [79, "الْبَرُّ", "Al-Barr", "The Source of Goodness, The Kind Benefactor"],
  [80, "التَّوَّابُ", "At-Tawwab", "The Ever-Pardoning, The Relenting"],
  [81, "الْمُنْتَقِمُ", "Al-Muntaqim", "The Avenger"],
  [82, "الْعَفُوُّ", "Al-'Afuww", "The Pardoner"],
  [83, "الرَّؤُوفُ", "Ar-Ra'uf", "The Most Kind"],
  [84, "مَالِكُ الْمُلْكِ", "Malik-ul-Mulk", "Master of the Kingdom"],
  [85, "ذُو الْجَلَالِ وَالْإِكْرَامِ", "Dhul-Jalali wal-Ikram", "Possessor of Glory and Honour"],
  [86, "الْمُقْسِطُ", "Al-Muqsit", "The Equitable, The Just"],
  [87, "الْجَامِعُ", "Al-Jami'", "The Gatherer, The Uniter"],
  [88, "الْغَنِيُّ", "Al-Ghaniyy", "The Self-Sufficient, The Wealthy"],
  [89, "الْمُغْنِي", "Al-Mughni", "The Enricher"],
  [90, "الْمَانِعُ", "Al-Mani'", "The Withholder"],
  [91, "الضَّارُّ", "Ad-Darr", "The Distresser"],
  [92, "النَّافِعُ", "An-Nafi'", "The Propitious, The Benefactor"],
  [93, "النُّورُ", "An-Nur", "The Light, The Illuminator"],
  [94, "الْهَادِي", "Al-Hadi", "The Guide"],
  [95, "الْبَدِيعُ", "Al-Badi'", "The Incomparable Originator"],
  [96, "الْبَاقِي", "Al-Baqi", "The Ever-Surviving, The Everlasting"],
  [97, "الْوَارِثُ", "Al-Warith", "The Inheritor, The Heir"],
  [98, "الرَّشِيدُ", "Ar-Rashid", "The Guide, Infallible Teacher"],
  [99, "الصَّبُورُ", "As-Sabur", "The Forbearing, The Patient"],
];

const HADITH_BOOKS_META = [
  { slug: "bukhari", name_en: "Sahih al-Bukhari", name_ur: "صحیح بخاری", name_ar: "صحيح البخاري", sort: 1 },
  { slug: "muslim", name_en: "Sahih Muslim", name_ur: "صحیح مسلم", name_ar: "صحيح مسلم", sort: 2 },
  { slug: "tirmidhi", name_en: "Jami at-Tirmidhi", name_ur: "جامع ترمذی", name_ar: "جامع الترمذي", sort: 3 },
  { slug: "abudawud", name_en: "Sunan Abu Dawood", name_ur: "سنن ابوداؤد", name_ar: "سنن أبي داود", sort: 4 },
  { slug: "nasai", name_en: "Sunan an-Nasai", name_ur: "سنن نسائی", name_ar: "سنن النسائي", sort: 5 },
  { slug: "ibnmajah", name_en: "Sunan Ibn Majah", name_ur: "سنن ابن ماجہ", name_ar: "سنن ابن ماجه", sort: 6 },
  { slug: "malik", name_en: "Muwatta Imam Malik", name_ur: "مؤطا امام مالک", name_ar: "موطأ مالك", sort: 7 },
];

async function initDatabase() {
  const host = process.env.MYSQL_HOST || "localhost";
  const port = Number(process.env.MYSQL_PORT || 3306);
  const user = process.env.MYSQL_USER || "root";
  const password = process.env.MYSQL_PASSWORD || "";
  const database = process.env.MYSQL_DATABASE || "islamic_muhammad";

  const conn = await mysql.createConnection({
    host,
    port,
    user,
    password,
    charset: "utf8mb4",
    multipleStatements: true,
  });

  await conn.query(
    `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await conn.changeUser({ database });

  const schemaSql = fs.readFileSync(
    path.join(ROOT_DIR, "database", "schema.sql"),
    "utf8"
  );
  await conn.query(schemaSql);
  console.log(`✓ Connected to MySQL database "${database}" and verified schema.`);
  return conn;
}

async function seedNamesOfAllah(conn) {
  console.log("\n→ Seeding 99 Names of Allah...");
  const sql = `
    INSERT INTO names_of_allah (id, name_ar, transliteration, meaning_en)
    VALUES ?
    ON DUPLICATE KEY UPDATE
      name_ar = VALUES(name_ar),
      transliteration = VALUES(transliteration),
      meaning_en = VALUES(meaning_en)
  `;
  await conn.query(sql, [NAMES_OF_ALLAH]);
  console.log("✓ Seeded 99 Names of Allah.");
}

async function seedQuran(conn) {
  console.log(`\n→ Seeding Quran (up to ${limitSurahs} Surahs) from api.quran.com/api/v4 & EveryAyah...`);
  const chaptersRes = await fetchJson("https://api.quran.com/api/v4/chapters?language=en");
  const chapters = (chaptersRes.chapters || []).slice(0, limitSurahs);

  for (const ch of chapters) {
    // Full surah audio from Islamic Network / Quranicaudio (Alafasy)
    const surahAudio = `https://download.quranicaudio.com/quran/mishaari_raashid_al_afaasee/${pad3(ch.id)}.mp3`;

    await conn.execute(
      `INSERT INTO surahs (id, name_ar, name_en, name_translit, revelation_place, verses_count, audio_url)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         name_ar = VALUES(name_ar),
         name_en = VALUES(name_en),
         name_translit = VALUES(name_translit),
         revelation_place = VALUES(revelation_place),
         verses_count = VALUES(verses_count),
         audio_url = VALUES(audio_url)`,
      [
        ch.id,
        ch.name_arabic,
        ch.translated_name?.name || ch.name_simple,
        ch.name_simple,
        ch.revelation_place || "makkah",
        ch.verses_count,
        surahAudio,
      ]
    );

    // Fetch verses with Arabic Uthmani, English (131), Urdu (97), and word-by-word
    const versesRes = await fetchJson(
      `https://api.quran.com/api/v4/verses/by_chapter/${ch.id}?language=en&words=true&translations=131,97&fields=text_uthmani&word_fields=text_uthmani,transliteration,translation&per_page=300`
    );

    // Fetch Tafsir Ibn Kathir English (169)
    let tafsirMap = new Map();
    try {
      const tafsirRes = await fetchJson(
        `https://api.quran.com/api/v4/tafsirs/169/by_chapter/${ch.id}?per_page=300`
      );
      for (const t of tafsirRes.tafsirs || []) {
        tafsirMap.set(t.verse_key, stripHtml(t.text));
      }
    } catch {
      // Optional tafsir fallback
    }

    const rows = [];
    for (const v of versesRes.verses || []) {
      const enTrans = (v.translations || []).find((t) => t.resource_id === 131);
      const urTrans = (v.translations || []).find((t) => t.resource_id === 97);

      const words = (v.words || [])
        .filter((w) => w.char_type_name === "word")
        .map((w) => ({
          position: w.position,
          text_ar: w.text_uthmani || w.text,
          transliteration: w.transliteration?.text || "",
          translation_en: w.translation?.text || "",
        }));

      const audioUrl = `https://everyayah.com/data/Alafasy_128kbps/${pad3(ch.id)}${pad3(v.verse_number)}.mp3`;

      rows.push([
        ch.id,
        v.verse_number,
        v.verse_key,
        v.text_uthmani || "",
        stripHtml(enTrans?.text || ""),
        stripHtml(urTrans?.text || ""),
        audioUrl,
        tafsirMap.get(v.verse_key) || "",
        "",
        JSON.stringify(words),
      ]);
    }

    if (rows.length > 0) {
      await conn.query(
        `INSERT INTO verses (surah_id, verse_number, verse_key, text_ar, text_en, text_ur, audio_url, tafsir_en, tafsir_ur, words_json)
         VALUES ?
         ON DUPLICATE KEY UPDATE
           text_ar = VALUES(text_ar),
           text_en = VALUES(text_en),
           text_ur = VALUES(text_ur),
           audio_url = VALUES(audio_url),
           tafsir_en = VALUES(tafsir_en),
           words_json = VALUES(words_json)`,
        [rows]
      );
    }

    console.log(`  ✓ Surah ${ch.id}/${chapters.length}: ${ch.name_simple} (${rows.length} verses)`);
  }
}

async function seedHadiths(conn) {
  const books = requestedBooks
    ? HADITH_BOOKS_META.filter((b) => requestedBooks.includes(b.slug))
    : HADITH_BOOKS_META;

  console.log(`\n→ Seeding ${books.length} Hadith books from fawazahmed0/hadith-api...`);

  for (const book of books) {
    console.log(`\n  Fetching ${book.name_en} (${book.slug})...`);
    const base = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions";

    const [araData, engData, urdData] = await Promise.all([
      fetchJson(`${base}/ara-${book.slug}.min.json`).catch(() =>
        fetchJson(`${base}/ara-${book.slug}.json`)
      ),
      fetchJson(`${base}/eng-${book.slug}.min.json`).catch(() => null),
      fetchJson(`${base}/urd-${book.slug}.min.json`).catch(() => null),
    ]);

    const araList = araData?.hadiths || [];
    const engMap = new Map((engData?.hadiths || []).map((h) => [h.hadithnumber, h]));
    const urdMap = new Map((urdData?.hadiths || []).map((h) => [h.hadithnumber, h]));

    await conn.execute(
      `INSERT INTO hadith_books (slug, name_en, name_ur, name_ar, total_hadiths, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         name_en = VALUES(name_en),
         name_ur = VALUES(name_ur),
         name_ar = VALUES(name_ar),
         total_hadiths = VALUES(total_hadiths),
         sort_order = VALUES(sort_order)`,
      [book.slug, book.name_en, book.name_ur, book.name_ar, araList.length, book.sort]
    );

    // Build chapters from sections metadata
    const engSections = engData?.metadata?.sections || {};
    const urdSections = urdData?.metadata?.sections || {};
    const araSections = araData?.metadata?.sections || {};

    const chapterCounts = new Map();
    for (const h of araList) {
      const chNum = Number(h.reference?.book ?? 0);
      chapterCounts.set(chNum, (chapterCounts.get(chNum) || 0) + 1);
    }

    const sectionKeys = new Set([
      ...Object.keys(engSections),
      ...Object.keys(araSections),
      ...Array.from(chapterCounts.keys()).map(String),
    ]);

    const chapterRows = [];
    for (const k of sectionKeys) {
      const num = Number(k);
      if (Number.isNaN(num)) continue;
      chapterRows.push([
        book.slug,
        num,
        engSections[k] || `Chapter ${num}`,
        urdSections[k] || "",
        araSections[k] || "",
        chapterCounts.get(num) || 0,
      ]);
    }

    if (chapterRows.length > 0) {
      await conn.query(
        `INSERT INTO hadith_chapters (book_slug, chapter_number, title_en, title_ur, title_ar, hadith_count)
         VALUES ?
         ON DUPLICATE KEY UPDATE
           title_en = VALUES(title_en),
           title_ur = VALUES(title_ur),
           title_ar = VALUES(title_ar),
           hadith_count = VALUES(hadith_count)`,
        [chapterRows]
      );
    }

    // Batch insert hadiths in chunks of 500
    const CHUNK_SIZE = 500;
    for (let i = 0; i < araList.length; i += CHUNK_SIZE) {
      const chunk = araList.slice(i, i + CHUNK_SIZE).map((h) => {
        const eng = engMap.get(h.hadithnumber);
        const urd = urdMap.get(h.hadithnumber);
        const gradeObj = (h.grades && h.grades[0]) || (eng?.grades && eng.grades[0]);
        const gradeText = gradeObj ? `${gradeObj.grade}${gradeObj.name ? ` (${gradeObj.name})` : ""}` : "";
        const chNum = Number(h.reference?.book ?? 0);
        const refText = `Book ${chNum}, Hadith ${h.reference?.hadith ?? h.hadithnumber}`;

        return [
          book.slug,
          chNum,
          Number(h.hadithnumber),
          h.text || "",
          eng?.text || "",
          urd?.text || "",
          gradeText.slice(0, 150),
          refText.slice(0, 255),
        ];
      });

      await conn.query(
        `INSERT INTO hadiths (book_slug, chapter_number, hadith_number, text_ar, text_en, text_ur, grade, reference_text)
         VALUES ?
         ON DUPLICATE KEY UPDATE
           chapter_number = VALUES(chapter_number),
           text_ar = VALUES(text_ar),
           text_en = VALUES(text_en),
           text_ur = VALUES(text_ur),
           grade = VALUES(grade),
           reference_text = VALUES(reference_text)`,
        [chunk]
      );
    }

    console.log(`  ✓ ${book.name_en}: ${araList.length} hadiths, ${chapterRows.length} chapters seeded.`);
  }
}

async function getTableCount(conn, table) {
  const [rows] = await conn.query(`SELECT COUNT(*) AS cnt FROM \`${table}\``);
  return Number(rows[0]?.cnt || 0);
}

async function main() {
  const conn = await initDatabase();
  try {
    if (ifEmpty) {
      const [namesCnt, surahsCnt, booksCnt] = await Promise.all([
        getTableCount(conn, "names_of_allah"),
        getTableCount(conn, "surahs"),
        getTableCount(conn, "hadith_books"),
      ]);

      if (namesCnt > 0 && surahsCnt >= 114 && booksCnt >= HADITH_BOOKS_META.length) {
        console.log("✓ Database already seeded. Skipping auto-seed.");
        return;
      }

      if (namesCnt === 0) await seedNamesOfAllah(conn);
      if (surahsCnt < 114) await seedQuran(conn);
      if (booksCnt < HADITH_BOOKS_META.length) await seedHadiths(conn);
      console.log("\n✅ Auto-seed completed successfully!");
      return;
    }

    if (seedAll || onlyQuran) {
      await seedNamesOfAllah(conn);
      await seedQuran(conn);
    }
    if (seedAll || onlyHadith) {
      await seedHadiths(conn);
    }
    console.log("\n✅ All requested data has been seeded into MySQL successfully!");
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error("\n❌ Seed failed:", err);
  process.exit(1);
});
