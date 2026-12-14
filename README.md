# Islam e Muhammad (`islamemuhammad.com`)

A Next.js + MySQL replica of an Islamic Quran & Hadith encyclopedia, featuring:
- **Light Mode & Dark Mode** toggle
- **Single Centralized Color Scheme File**: Edit `src/styles/theme-colors.css` to change the entire website's color palette
- **Authentic Typography**: Uses the Arabic, Urdu (Nastaliq), and English (Rubik) webfont stack from `cdn.jsdelivr.net/gh/pkcid/arabic-fonts/`
- **Al-Quran**: 114 Surahs, verse-by-verse & full-surah audio recitations, Urdu & English translations, Tafseer, Word-by-Word, and Root analysis
- **Al-Hadees**: Major Hadith collections (Bukhari, Muslim, Tirmidhi, Abu Dawood, Nasai, Ibn Majah, Muwatta Malik) with chapters, grades, and Arabic/Urdu/English texts
- **99 Names of Allah**

## Setup Instructions

1. **Configure MySQL Credentials**
   Update `.env.local` with your MySQL host, user, password, and database name (`islamic_muhammad`):
   ```env
   MYSQL_HOST=localhost
   MYSQL_PORT=3306
   MYSQL_USER=root
   MYSQL_PASSWORD=your_password
   MYSQL_DATABASE=islamic_muhammad
   ```

2. **Populate the MySQL Database**
   Run the seeding script to automatically create the database, tables (`database/schema.sql`), and fetch all Quran, Audio URLs, Names of Allah, and Hadith data from the free public APIs:
   ```bash
   # Seed everything (Quran + 99 Names + all 7 Hadith books)
   npm run seed

   # Or seed separately:
   npm run seed:quran
   npm run seed:hadith

   # Optional: quick test seed with fewer surahs/books
   node scripts/seed.mjs --limit-surahs=5 --books=bukhari
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Hostinger Node.js Auto-Seeding on Deployment
This project includes [src/instrumentation.ts](src/instrumentation.ts), which automatically runs `node scripts/seed.mjs --if-empty` in the background when the Next.js server starts:
- If MySQL tables are empty on first deployment, it creates the schema and populates all Quran, Audio, 99 Names, and Hadith data automatically without blocking server startup.
- If the database is already populated, it exits immediately without re-seeding.
- To disable auto-seeding on startup, set `AUTO_SEED_ON_START=false` in your environment variables.

## Customizing the Color Scheme
All colors for both Light Mode (`:root`) and Dark Mode (`html.dark`) live in a single file:
- `src/styles/theme-colors.css`
