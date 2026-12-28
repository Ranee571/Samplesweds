import type { Language } from './wedding'

export const languages = { en: 'English', ml: 'മലയാളം', ar: 'العربية' }
const en = {
  language: 'Language', title: 'Wedding invitation', wedding: 'The wedding of',
  enter: 'Open invitation', skip: 'Skip intro', replay: 'Replay opening',
  play: 'Play music', pause: 'Pause music', musicError: 'Music unavailable. Tap to retry.',
  family: 'Two families, one celebration',
  invitation: 'With the blessings of Allah, our families invite you to celebrate our marriage in the heart of Malabar.',
  countdown: 'Until our Nikah', married: 'Our Nikah day has arrived',
  units: ['Days', 'Hours', 'Minutes', 'Seconds'],
  celebrations: 'Wedding celebrations', events: 'Our events',
  directions: 'Get directions', map: 'Show map', hide: 'Hide map',
  gallery: 'Our album', previous: 'Previous photo', next: 'Next photo', close: 'Close gallery',
  share: 'Share on WhatsApp', thanks: 'Please keep us in your prayers.',
}
export type Copy = typeof en
export const translations: Record<Language, Copy> = {
  en,
  ml: {
    language: 'ഭാഷ', title: 'വിവാഹ ക്ഷണക്കത്ത്', wedding: 'വിവാഹ ക്ഷണം',
    enter: 'ക്ഷണക്കത്ത് തുറക്കുക', skip: 'ആമുഖം ഒഴിവാക്കുക', replay: 'ആമുഖം വീണ്ടും കാണുക',
    play: 'സംഗീതം കേൾക്കുക', pause: 'സംഗീതം നിർത്തുക', musicError: 'സംഗീതം ലഭ്യമല്ല. വീണ്ടും ശ്രമിക്കുക.',
    family: 'രണ്ട് കുടുംബങ്ങൾ, ഒരു ആഘോഷം',
    invitation: 'അല്ലാഹുവിന്റെ അനുഗ്രഹത്തോടെ മലബാറിൽ നടക്കുന്ന ഞങ്ങളുടെ വിവാഹത്തിലേക്ക് ഇരു കുടുംബങ്ങളും നിങ്ങളെ സ്നേഹപൂർവം ക്ഷണിക്കുന്നു.',
    countdown: 'നിക്കാഹിന് ഇനി', married: 'ഞങ്ങളുടെ നിക്കാഹ് ദിനം വന്നെത്തി',
    units: ['ദിവസം', 'മണിക്കൂർ', 'മിനിറ്റ്', 'സെക്കൻഡ്'],
    celebrations: 'വിവാഹാഘോഷങ്ങൾ', events: 'ചടങ്ങുകൾ',
    directions: 'വഴി കാണുക', map: 'മാപ്പ് കാണുക', hide: 'മാപ്പ് മറയ്ക്കുക',
    gallery: 'ഞങ്ങളുടെ ആൽബം', previous: 'മുൻ ചിത്രം', next: 'അടുത്ത ചിത്രം', close: 'ആൽബം അടയ്ക്കുക',
    share: 'വാട്സ്ആപ്പിൽ പങ്കിടുക', thanks: 'നിങ്ങളുടെ പ്രാർത്ഥനകളിൽ ഞങ്ങളെയും ഓർക്കണേ.',
  },
  ar: {
    language: 'اللغة', title: 'دعوة زفاف', wedding: 'دعوة لحضور زفاف',
    enter: 'افتح الدعوة', skip: 'تخطَّ المقدمة', replay: 'إعادة عرض المقدمة',
    play: 'تشغيل الموسيقى', pause: 'إيقاف الموسيقى', musicError: 'الموسيقى غير متاحة. اضغط للمحاولة مجددًا.',
    family: 'عائلتان وفرحة واحدة',
    invitation: 'ببركة الله، تدعوكم عائلتانا لمشاركتنا فرحة زفافنا في قلب مليبار.',
    countdown: 'الوقت المتبقي لعقد القران', married: 'حلّ يوم عقد قراننا',
    units: ['يوم', 'ساعة', 'دقيقة', 'ثانية'],
    celebrations: 'احتفالات الزفاف', events: 'مناسباتنا',
    directions: 'الاتجاهات', map: 'عرض الخريطة', hide: 'إخفاء الخريطة',
    gallery: 'ألبوم صورنا', previous: 'الصورة السابقة', next: 'الصورة التالية', close: 'إغلاق الألبوم',
    share: 'مشاركة عبر واتساب', thanks: 'لا تنسونا من دعائكم.',
  },
}
