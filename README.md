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

## Customizing the Color Scheme
All colors for both Light Mode (`:root`) and Dark Mode (`html.dark`) live in a single file:
- `src/styles/theme-colors.css`
