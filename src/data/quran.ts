import type { QuranAyah, QuranSurahMeta } from '../types';

export const QURAN_SURAHS: QuranSurahMeta[] = [
  { number: 1, name: 'الفاتحة', urduName: 'سورۃ الفاتحہ', ayahs: 7, revelation: 'مکی', juzStart: 1 },
  { number: 2, name: 'البقرة', urduName: 'سورۃ البقرہ', ayahs: 286, revelation: 'مدنی', juzStart: 1 },
  { number: 3, name: 'آل عمران', urduName: 'سورۃ آل عمران', ayahs: 200, revelation: 'مدنی', juzStart: 3 },
  { number: 4, name: 'النساء', urduName: 'سورۃ النساء', ayahs: 176, revelation: 'مدنی', juzStart: 4 },
  { number: 5, name: 'المائدة', urduName: 'سورۃ المائدہ', ayahs: 120, revelation: 'مدنی', juzStart: 6 },
  { number: 6, name: 'الأنعام', urduName: 'سورۃ الانعام', ayahs: 165, revelation: 'مکی', juzStart: 7 },
  { number: 7, name: 'الأعراف', urduName: 'سورۃ الاعراف', ayahs: 206, revelation: 'مکی', juzStart: 8 },
  { number: 8, name: 'الأنفال', urduName: 'سورۃ الانفال', ayahs: 75, revelation: 'مدنی', juzStart: 9 },
  { number: 9, name: 'التوبة', urduName: 'سورۃ التوبہ', ayahs: 129, revelation: 'مدنی', juzStart: 10 },
  { number: 10, name: 'يونس', urduName: 'سورۃ یونس', ayahs: 109, revelation: 'مکی', juzStart: 11 },
  { number: 11, name: 'هود', urduName: 'سورۃ ہود', ayahs: 123, revelation: 'مکی', juzStart: 11 },
  { number: 12, name: 'يوسف', urduName: 'سورۃ یوسف', ayahs: 111, revelation: 'مکی', juzStart: 12 },
  { number: 13, name: 'الرعد', urduName: 'سورۃ الرعد', ayahs: 43, revelation: 'مدنی', juzStart: 13 },
  { number: 14, name: 'إبراهيم', urduName: 'سورۃ ابراہیم', ayahs: 52, revelation: 'مکی', juzStart: 13 },
  { number: 15, name: 'الحجر', urduName: 'سورۃ الحجر', ayahs: 99, revelation: 'مکی', juzStart: 14 },
  { number: 16, name: 'النحل', urduName: 'سورۃ النحل', ayahs: 128, revelation: 'مکی', juzStart: 14 },
  { number: 17, name: 'الإسراء', urduName: 'سورۃ بنی اسرائیل', ayahs: 111, revelation: 'مکی', juzStart: 15 },
  { number: 18, name: 'الكهف', urduName: 'سورۃ الکہف', ayahs: 110, revelation: 'مکی', juzStart: 15 },
  { number: 19, name: 'مريم', urduName: 'سورۃ مریم', ayahs: 98, revelation: 'مکی', juzStart: 16 },
  { number: 20, name: 'طه', urduName: 'سورۃ طہٰ', ayahs: 135, revelation: 'مکی', juzStart: 16 },
  { number: 21, name: 'الأنبياء', urduName: 'سورۃ الانبیاء', ayahs: 112, revelation: 'مکی', juzStart: 17 },
  { number: 22, name: 'الحج', urduName: 'سورۃ الحج', ayahs: 78, revelation: 'مدنی', juzStart: 17 },
  { number: 23, name: 'المؤمنون', urduName: 'سورۃ المؤمنون', ayahs: 118, revelation: 'مکی', juzStart: 18 },
  { number: 24, name: 'النور', urduName: 'سورۃ النور', ayahs: 64, revelation: 'مدنی', juzStart: 18 },
  { number: 25, name: 'الفرقان', urduName: 'سورۃ الفرقان', ayahs: 77, revelation: 'مکی', juzStart: 18 },
  { number: 26, name: 'الشعراء', urduName: 'سورۃ الشعراء', ayahs: 227, revelation: 'مکی', juzStart: 19 },
  { number: 27, name: 'النمل', urduName: 'سورۃ النمل', ayahs: 93, revelation: 'مکی', juzStart: 19 },
  { number: 28, name: 'القصص', urduName: 'سورۃ القصص', ayahs: 88, revelation: 'مکی', juzStart: 20 },
  { number: 29, name: 'العنكبوت', urduName: 'سورۃ العنکبوت', ayahs: 69, revelation: 'مکی', juzStart: 20 },
  { number: 30, name: 'الروم', urduName: 'سورۃ الروم', ayahs: 60, revelation: 'مکی', juzStart: 21 },
  { number: 31, name: 'لقمان', urduName: 'سورۃ لقمان', ayahs: 34, revelation: 'مکی', juzStart: 21 },
  { number: 32, name: 'السجدة', urduName: 'سورۃ السجدہ', ayahs: 30, revelation: 'مکی', juzStart: 21 },
  { number: 33, name: 'الأحزاب', urduName: 'سورۃ الاحزاب', ayahs: 73, revelation: 'مدنی', juzStart: 21 },
  { number: 34, name: 'سبأ', urduName: 'سورۃ سبا', ayahs: 54, revelation: 'مکی', juzStart: 22 },
  { number: 35, name: 'فاطر', urduName: 'سورۃ فاطر', ayahs: 45, revelation: 'مکی', juzStart: 22 },
  { number: 36, name: 'يس', urduName: 'سورۃ یٰس', ayahs: 83, revelation: 'مکی', juzStart: 22 },
  { number: 37, name: 'الصافات', urduName: 'سورۃ الصافات', ayahs: 182, revelation: 'مکی', juzStart: 23 },
  { number: 38, name: 'ص', urduName: 'سورۃ ص', ayahs: 88, revelation: 'مکی', juzStart: 23 },
  { number: 39, name: 'الزمر', urduName: 'سورۃ الزمر', ayahs: 75, revelation: 'مکی', juzStart: 23 },
  { number: 40, name: 'غافر', urduName: 'سورۃ المؤمن', ayahs: 85, revelation: 'مکی', juzStart: 24 },
  { number: 41, name: 'فصلت', urduName: 'سورۃ حٰم السجدہ', ayahs: 54, revelation: 'مکی', juzStart: 24 },
  { number: 42, name: 'الشورى', urduName: 'سورۃ الشوریٰ', ayahs: 53, revelation: 'مکی', juzStart: 25 },
  { number: 43, name: 'الزخرف', urduName: 'سورۃ الزخرف', ayahs: 89, revelation: 'مکی', juzStart: 25 },
  { number: 44, name: 'الدخان', urduName: 'سورۃ الدخان', ayahs: 59, revelation: 'مکی', juzStart: 25 },
  { number: 45, name: 'الجاثية', urduName: 'سورۃ الجاثیہ', ayahs: 37, revelation: 'مکی', juzStart: 25 },
  { number: 46, name: 'الأحقاف', urduName: 'سورۃ الاحقاف', ayahs: 35, revelation: 'مکی', juzStart: 26 },
  { number: 47, name: 'محمد', urduName: 'سورۃ محمد', ayahs: 38, revelation: 'مدنی', juzStart: 26 },
  { number: 48, name: 'الفتح', urduName: 'سورۃ الفتح', ayahs: 29, revelation: 'مدنی', juzStart: 26 },
  { number: 49, name: 'الحجرات', urduName: 'سورۃ الحجرات', ayahs: 18, revelation: 'مدنی', juzStart: 26 },
  { number: 50, name: 'ق', urduName: 'سورۃ ق', ayahs: 45, revelation: 'مکی', juzStart: 26 },
  { number: 51, name: 'الذاريات', urduName: 'سورۃ الذاریات', ayahs: 60, revelation: 'مکی', juzStart: 26 },
  { number: 52, name: 'الطور', urduName: 'سورۃ الطور', ayahs: 49, revelation: 'مکی', juzStart: 27 },
  { number: 53, name: 'النجم', urduName: 'سورۃ النجم', ayahs: 62, revelation: 'مکی', juzStart: 27 },
  { number: 54, name: 'القمر', urduName: 'سورۃ القمر', ayahs: 55, revelation: 'مکی', juzStart: 27 },
  { number: 55, name: 'الرحمن', urduName: 'سورۃ الرحمٰن', ayahs: 78, revelation: 'مدنی', juzStart: 27 },
  { number: 56, name: 'الواقعة', urduName: 'سورۃ الواقعہ', ayahs: 96, revelation: 'مکی', juzStart: 27 },
  { number: 57, name: 'الحديد', urduName: 'سورۃ الحدید', ayahs: 29, revelation: 'مدنی', juzStart: 27 },
  { number: 58, name: 'المجادلة', urduName: 'سورۃ المجادلہ', ayahs: 22, revelation: 'مدنی', juzStart: 28 },
  { number: 59, name: 'الحشر', urduName: 'سورۃ الحشر', ayahs: 24, revelation: 'مدنی', juzStart: 28 },
  { number: 60, name: 'الممتحنة', urduName: 'سورۃ الممتحنہ', ayahs: 13, revelation: 'مدنی', juzStart: 28 },
  { number: 61, name: 'الصف', urduName: 'سورۃ الصف', ayahs: 14, revelation: 'مدنی', juzStart: 28 },
  { number: 62, name: 'الجمعة', urduName: 'سورۃ الجمعہ', ayahs: 11, revelation: 'مدنی', juzStart: 28 },
  { number: 63, name: 'المنافقون', urduName: 'سورۃ المنافقون', ayahs: 11, revelation: 'مدنی', juzStart: 28 },
  { number: 64, name: 'التغابن', urduName: 'سورۃ التغابن', ayahs: 18, revelation: 'مدنی', juzStart: 28 },
  { number: 65, name: 'الطلاق', urduName: 'سورۃ الطلاق', ayahs: 12, revelation: 'مدنی', juzStart: 28 },
  { number: 66, name: 'التحريم', urduName: 'سورۃ التحریم', ayahs: 12, revelation: 'مدنی', juzStart: 28 },
  { number: 67, name: 'الملك', urduName: 'سورۃ الملک', ayahs: 30, revelation: 'مکی', juzStart: 29 },
  { number: 68, name: 'القلم', urduName: 'سورۃ القلم', ayahs: 52, revelation: 'مکی', juzStart: 29 },
  { number: 69, name: 'الحاقة', urduName: 'سورۃ الحاقہ', ayahs: 52, revelation: 'مکی', juzStart: 29 },
  { number: 70, name: 'المعارج', urduName: 'سورۃ المعارج', ayahs: 44, revelation: 'مکی', juzStart: 29 },
  { number: 71, name: 'نوح', urduName: 'سورۃ نوح', ayahs: 28, revelation: 'مکی', juzStart: 29 },
  { number: 72, name: 'الجن', urduName: 'سورۃ الجن', ayahs: 28, revelation: 'مکی', juzStart: 29 },
  { number: 73, name: 'المزمل', urduName: 'سورۃ المزمل', ayahs: 20, revelation: 'مکی', juzStart: 29 },
  { number: 74, name: 'المدثر', urduName: 'سورۃ المدثر', ayahs: 56, revelation: 'مکی', juzStart: 29 },
  { number: 75, name: 'القيامة', urduName: 'سورۃ القیامہ', ayahs: 40, revelation: 'مکی', juzStart: 29 },
  { number: 76, name: 'الإنسان', urduName: 'سورۃ الدہر', ayahs: 31, revelation: 'مدنی', juzStart: 29 },
  { number: 77, name: 'المرسلات', urduName: 'سورۃ المرسلات', ayahs: 50, revelation: 'مکی', juzStart: 29 },
  { number: 78, name: 'النبأ', urduName: 'سورۃ النبا', ayahs: 40, revelation: 'مکی', juzStart: 30 },
  { number: 79, name: 'النازعات', urduName: 'سورۃ النازعات', ayahs: 46, revelation: 'مکی', juzStart: 30 },
  { number: 80, name: 'عبس', urduName: 'سورۃ عبس', ayahs: 42, revelation: 'مکی', juzStart: 30 },
  { number: 81, name: 'التكوير', urduName: 'سورۃ التکویر', ayahs: 29, revelation: 'مکی', juzStart: 30 },
  { number: 82, name: 'الانفطار', urduName: 'سورۃ الانفطار', ayahs: 19, revelation: 'مکی', juzStart: 30 },
  { number: 83, name: 'المطففين', urduName: 'سورۃ المطففین', ayahs: 36, revelation: 'مکی', juzStart: 30 },
  { number: 84, name: 'الانشقاق', urduName: 'سورۃ الانشقاق', ayahs: 25, revelation: 'مکی', juzStart: 30 },
  { number: 85, name: 'البروج', urduName: 'سورۃ البروج', ayahs: 22, revelation: 'مکی', juzStart: 30 },
  { number: 86, name: 'الطارق', urduName: 'سورۃ الطارق', ayahs: 17, revelation: 'مکی', juzStart: 30 },
  { number: 87, name: 'الأعلى', urduName: 'سورۃ الاعلیٰ', ayahs: 19, revelation: 'مکی', juzStart: 30 },
  { number: 88, name: 'الغاشية', urduName: 'سورۃ الغاشیہ', ayahs: 26, revelation: 'مکی', juzStart: 30 },
  { number: 89, name: 'الفجر', urduName: 'سورۃ الفجر', ayahs: 30, revelation: 'مکی', juzStart: 30 },
  { number: 90, name: 'البلد', urduName: 'سورۃ البلد', ayahs: 20, revelation: 'مکی', juzStart: 30 },
  { number: 91, name: 'الشمس', urduName: 'سورۃ الشمس', ayahs: 15, revelation: 'مکی', juzStart: 30 },
  { number: 92, name: 'الليل', urduName: 'سورۃ اللیل', ayahs: 21, revelation: 'مکی', juzStart: 30 },
  { number: 93, name: 'الضحى', urduName: 'سورۃ الضحیٰ', ayahs: 11, revelation: 'مکی', juzStart: 30 },
  { number: 94, name: 'الشرح', urduName: 'سورۃ الم نشرح', ayahs: 8, revelation: 'مکی', juzStart: 30 },
  { number: 95, name: 'التين', urduName: 'سورۃ التین', ayahs: 8, revelation: 'مکی', juzStart: 30 },
  { number: 96, name: 'العلق', urduName: 'سورۃ العلق', ayahs: 19, revelation: 'مکی', juzStart: 30 },
  { number: 97, name: 'القدر', urduName: 'سورۃ القدر', ayahs: 5, revelation: 'مکی', juzStart: 30 },
  { number: 98, name: 'البينة', urduName: 'سورۃ البینہ', ayahs: 8, revelation: 'مدنی', juzStart: 30 },
  { number: 99, name: 'الزلزلة', urduName: 'سورۃ الزلزال', ayahs: 8, revelation: 'مدنی', juzStart: 30 },
  { number: 100, name: 'العاديات', urduName: 'سورۃ العادیات', ayahs: 11, revelation: 'مکی', juzStart: 30 },
  { number: 101, name: 'القارعة', urduName: 'سورۃ القارعہ', ayahs: 11, revelation: 'مکی', juzStart: 30 },
  { number: 102, name: 'التكاثر', urduName: 'سورۃ التکاثر', ayahs: 8, revelation: 'مکی', juzStart: 30 },
  { number: 103, name: 'العصر', urduName: 'سورۃ العصر', ayahs: 3, revelation: 'مکی', juzStart: 30 },
  { number: 104, name: 'الهمزة', urduName: 'سورۃ الہمزہ', ayahs: 9, revelation: 'مکی', juzStart: 30 },
  { number: 105, name: 'الفيل', urduName: 'سورۃ الفیل', ayahs: 5, revelation: 'مکی', juzStart: 30 },
  { number: 106, name: 'قريش', urduName: 'سورۃ قریش', ayahs: 4, revelation: 'مکی', juzStart: 30 },
  { number: 107, name: 'الماعون', urduName: 'سورۃ الماعون', ayahs: 7, revelation: 'مکی', juzStart: 30 },
  { number: 108, name: 'الكوثر', urduName: 'سورۃ الکوثر', ayahs: 3, revelation: 'مکی', juzStart: 30 },
  { number: 109, name: 'الكافرون', urduName: 'سورۃ الکافرون', ayahs: 6, revelation: 'مکی', juzStart: 30 },
  { number: 110, name: 'النصر', urduName: 'سورۃ النصر', ayahs: 3, revelation: 'مدنی', juzStart: 30 },
  { number: 111, name: 'المسد', urduName: 'سورۃ اللہب', ayahs: 5, revelation: 'مکی', juzStart: 30 },
  { number: 112, name: 'الإخلاص', urduName: 'سورۃ الاخلاص', ayahs: 4, revelation: 'مکی', juzStart: 30 },
  { number: 113, name: 'الفلق', urduName: 'سورۃ الفلق', ayahs: 5, revelation: 'مکی', juzStart: 30 },
  { number: 114, name: 'الناس', urduName: 'سورۃ الناس', ayahs: 6, revelation: 'مکی', juzStart: 30 },
];

export const OFFLINE_SURAHS: Record<number, QuranAyah[]> = {
  1: [
    {
      numberInSurah: 1,
      arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      urdu: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔',
    },
    {
      numberInSurah: 2,
      arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      urdu: 'سب طرح کی تعریف خدا ہی کو (سزاوار) ہے جو تمام مخلوقات کا پروردگار ہے۔',
    },
    {
      numberInSurah: 3,
      arabic: 'الرَّحْمَٰنِ الرَّحِيمِ',
      urdu: 'بڑا مہربان نہایت رحم والا۔',
    },
    {
      numberInSurah: 4,
      arabic: 'مَالِكِ يَوْمِ الدِّينِ',
      urdu: 'انصاف کے دن کا حاکم۔',
    },
    {
      numberInSurah: 5,
      arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      urdu: 'اے پروردگار ہم تیری ہی عبادت کرتے ہیں اور تجھی سے مدد مانگتے ہیں۔',
    },
    {
      numberInSurah: 6,
      arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
      urdu: 'ہم کو سیدھے رستے چلا۔',
    },
    {
      numberInSurah: 7,
      arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
      urdu: 'ان لوگوں کے رستے جن پر تو اپنا فضل و کرم کرتا رہا، نہ ان کے جن پر غصہ ہوتا رہا اور نہ گمراہوں کے۔',
    },
  ],
  103: [
    { numberInSurah: 1, arabic: 'وَالْعَصْرِ', urdu: 'زمانے کی قسم۔' },
    { numberInSurah: 2, arabic: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ', urdu: 'کہ انسان نقصان میں ہے۔' },
    {
      numberInSurah: 3,
      arabic: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
      urdu: 'مگر وہ لوگ جو ایمان لائے اور نیک کام کرتے رہے اور آپس میں حق (بات) کی تلقین اور صبر کی تاکید کرتے رہے۔',
    },
  ],
  108: [
    { numberInSurah: 1, arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', urdu: 'اے محمدﷺ ہم نے تم کو کوثر عطا فرمائی ہے۔' },
    { numberInSurah: 2, arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', urdu: 'تو اپنے پروردگار کے لیے نماز پڑھا کرو اور قربانی دیا کرو۔' },
    { numberInSurah: 3, arabic: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', urdu: 'کچھ شک نہیں کہ تمہارا دشمن ہی بے اولاد (اور نامراد) ہے۔' },
  ],
  112: [
    { numberInSurah: 1, arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', urdu: 'کہو کہ وہ (ذات پاک جس کا نام) اللہ (ہے) ایک ہے۔' },
    { numberInSurah: 2, arabic: 'اللَّهُ الصَّمَدُ', urdu: 'اللہ بےنیاز ہے۔' },
    { numberInSurah: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', urdu: 'نہ کسی کا باپ ہے اور نہ کسی کا بیٹا۔' },
    { numberInSurah: 4, arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', urdu: 'اور کوئی اس کا ہمسر نہیں۔' },
  ],
  113: [
    { numberInSurah: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', urdu: 'کہو کہ میں صبح کے پروردگار کی پناہ مانگتا ہوں۔' },
    { numberInSurah: 2, arabic: 'مِن شَرِّ مَا خَلَقَ', urdu: 'ہر چیز کی برائی سے جو اس نے پیدا کی۔' },
    { numberInSurah: 3, arabic: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', urdu: 'اور شب تاریک کی برائی سے جب اس کا اندھیرا چھا جائے۔' },
    { numberInSurah: 4, arabic: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', urdu: 'اور گنڈوں پر پڑھ پڑھ کر پھونکنے والیوں کی برائی سے۔' },
    { numberInSurah: 5, arabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', urdu: 'اور حسد کرنے والے کی برائی سے جب حسد کرنے لگے۔' },
  ],
  114: [
    { numberInSurah: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', urdu: 'کہو کہ میں لوگوں کے پروردگار کی پناہ مانگتا ہوں۔' },
    { numberInSurah: 2, arabic: 'مَلِكِ النَّاسِ', urdu: '(یعنی) لوگوں کے حقیقی بادشاہ کی۔' },
    { numberInSurah: 3, arabic: 'إِلَٰهِ النَّاسِ', urdu: 'لوگوں کے معبود برحق کی۔' },
    { numberInSurah: 4, arabic: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', urdu: '(شیطان) وسوسہ انداز کی برائی سے جو (اللہ کا نام سن کر) پیچھے ہٹ جاتا ہے۔' },
    { numberInSurah: 5, arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', urdu: 'جو لوگوں کے دلوں میں وسوسے ڈالتا ہے۔' },
    { numberInSurah: 6, arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ', urdu: 'وہ جنّات میں سے ہو یا انسانوں میں سے۔' },
  ],
};

const QURAN_CACHE_PREFIX = 'darulkutub_surah_v1_';

export async function fetchSurahAyahs(surahNumber: number): Promise<{ ayahs: QuranAyah[]; offline: boolean }> {
  // Check local cache first
  try {
    const cached = localStorage.getItem(`${QURAN_CACHE_PREFIX}${surahNumber}`);
    if (cached) {
      return { ayahs: JSON.parse(cached) as QuranAyah[], offline: false };
    }
  } catch {
    // ignore storage errors
  }

  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,ur.jalandhry`,
    );
    if (!res.ok) throw new Error('Network error');
    const json = await res.json();
    const arabicList = json?.data?.[0]?.ayahs as Array<{ numberInSurah: number; text: string }> | undefined;
    const urduList = json?.data?.[1]?.ayahs as Array<{ numberInSurah: number; text: string }> | undefined;

    if (!arabicList || !urduList) throw new Error('Invalid response');

    const ayahs: QuranAyah[] = arabicList.map((a, idx) => ({
      numberInSurah: a.numberInSurah,
      arabic: a.text,
      urdu: urduList[idx]?.text ?? '',
    }));

    try {
      localStorage.setItem(`${QURAN_CACHE_PREFIX}${surahNumber}`, JSON.stringify(ayahs));
    } catch {
      // ignore quota errors
    }

    return { ayahs, offline: false };
  } catch {
    if (OFFLINE_SURAHS[surahNumber]) {
      return { ayahs: OFFLINE_SURAHS[surahNumber], offline: true };
    }
    throw new Error('انٹرنیٹ کنکشن دستیاب نہیں ہے۔');
  }
}

export const QUICK_SURAH_NUMBERS = [1, 36, 55, 56, 67, 18, 112, 113, 114];
