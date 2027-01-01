// Guruh boshqaruvi sozlamalari
export const CONFIG = {
  brand: 'English with Usmonov',
  title: 'Guruh boshqaruvi',
  teacher: 'Sardor Usmonov',
  telegram: '@EnglishwithUsmonov',
  phone: '+998 90 897 97 72',

  // Hozirgi test saytingiz bilan BIR XIL Supabase loyihasi (kalit ommaviy "publishable" kalit, xavfsiz).
  supabaseUrl: 'https://gvngtrhhwjodokjftxko.supabase.co',
  supabaseAnonKey: 'sb_publishable_ZLvkVK3dQcFBb6jR2zs10A_sj5w2rWw',

  // Telegram bot foydalanuvchi nomi (@ belgisiz), masalan: UsmonovGroupBot. Bo'sh bo'lsa, botga havola ko'rinmaydi.
  // Bot funksiyasi manzili (e'lon yuborish uchun)
  botFunction: 'https://gvngtrhhwjodokjftxko.supabase.co/functions/v1/quick-handler',
  botUsername: 'friendseduappbot',

  // Faqat DEMO rejimida (Supabase ulanmaganda) o'qituvchi paroli
  localAdminPassword: 'admin123',
};
