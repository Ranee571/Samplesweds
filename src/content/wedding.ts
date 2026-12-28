export type Language = 'en' | 'ml' | 'ar'
export type EventId = 'mylanchi' | 'nikah' | 'walima'
type LocalText = Record<Language, string>
const text = (en: string, ml: string, ar: string): LocalText => ({ en, ml, ar })

export const wedding = {
  bride: {
    name: text('Amina', 'ആമിന', 'آمنة'),
    family: text('Daughter of Nazeer & Fathima Rahman', 'നസീർ റഹ്മാന്റെയും ഫാത്തിമയുടെയും മകൾ', 'ابنة نذير رحمن وفاطمة'),
  },
  groom: {
    name: text('Zayan', 'സയാൻ', 'زيان'),
    family: text('Son of Basheer & Mariyam Ali', 'ബഷീർ അലിയുടെയും മറിയത്തിന്റെയും മകൻ', 'ابن بشير علي ومريم'),
  },
  location: text('Kozhikode, Kerala', 'കോഴിക്കോട്, കേരളം', 'كوزيكود، كيرالا'),
  timeZone: 'Asia/Kolkata',
  music: './media/jasmine.mp3',
  gallery: [
    { src: './media/couple.webp', alt: text('A garden portrait of the couple', 'പൂന്തോട്ടത്തിൽ വധൂവരന്മാർ', 'العروسان في الحديقة') },
    { src: './media/henna.webp', alt: text('Jasmine in the bride’s hennaed hands', 'മൈലാഞ്ചിയിട്ട കൈകളിൽ മുല്ലപ്പൂക്കൾ', 'الياسمين في يدي العروس المنقوشتين بالحناء') },
    { src: './media/home.webp', alt: text('The courtyard dressed for the wedding', 'വിവാഹത്തിനായി അലങ്കരിച്ച നടുമുറ്റം', 'فناء البيت المزيّن للزفاف') },
    { src: './media/sunset.webp', alt: text('Walking together by the backwaters at sunset', 'സന്ധ്യയിൽ കായലോരത്തൂടെ ഒരുമിച്ച്', 'العروسان على ضفاف البحيرة عند الغروب') },
  ],
}

interface Celebration {
  title: LocalText
  start: string
  venue: LocalText
  address: LocalText
  mapQuery: string
  directions?: string
  photo: string
}

// Use an exact place name or "latitude,longitude" for the map.
// Set directions to override the default Google Maps route.
export const events: Record<EventId, Celebration> = {
  mylanchi: {
    title: text('Mylanchi', 'മൈലാഞ്ചി', 'ليلة الحناء'),
    start: '2027-12-17T18:30:00+05:30',
    venue: text('The Raviz Kadavu', 'ദി റാവിസ് കടവ്', 'ذا رافيز كادافو'),
    address: text('Azhinjilam, Kozhikode', 'അഴിഞ്ഞിലം, കോഴിക്കോട്', 'أزينجيلام، كوزيكود'),
    mapQuery: 'The Raviz Kadavu, Azhinjilam, Kerala',
    photo: './media/henna.webp',
  },
  nikah: {
    title: text('Nikah', 'നിക്കാഹ്', 'عقد القران'),
    start: '2027-12-18T11:00:00+05:30',
    venue: text('Mishkal Mosque', 'മിശ്കാൽ പള്ളി', 'مسجد مشكال'),
    address: text('Kuttichira, Kozhikode', 'കുറ്റിച്ചിറ, കോഴിക്കോട്', 'كوتيتشيرا، كوزيكود'),
    mapQuery: 'Mishkal Mosque, Kuttichira, Kozhikode, Kerala',
    photo: './media/home.webp',
  },
  walima: {
    title: text('Walima', 'വലീമ', 'الوليمة'),
    start: '2027-12-19T19:00:00+05:30',
    venue: text('The Gateway Hotel', 'ദി ഗേറ്റ്‌വേ ഹോട്ടൽ', 'فندق غيت واي'),
    address: text('P. T. Usha Road, Kozhikode', 'പി. ടി. ഉഷ റോഡ്, കോഴിക്കോട്', 'شارع بي تي أوشا، كوزيكود'),
    mapQuery: 'The Gateway Hotel, PT Usha Road, Kozhikode, Kerala',
    photo: './media/sunset.webp',
  },
}
