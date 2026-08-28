/**
 * Editorial content placeholders: reviews and FAQ copy.
 * Review quotes are NOT real and must be replaced with actual Google
 * reviews before launch — each is clearly marked below.
 */

export interface Review {
  quote: string;
  author: string;
  isPlaceholder: true;
}

export const reviews: Review[] = [
  {
    quote: "[GERÇEK GOOGLE YORUMU EKLENECEK]",
    author: "Google Misafiri",
    isPlaceholder: true,
  },
  {
    quote: "[GERÇEK GOOGLE YORUMU EKLENECEK]",
    author: "Google Misafiri",
    isPlaceholder: true,
  },
  {
    quote: "[GERÇEK GOOGLE YORUMU EKLENECEK]",
    author: "Google Misafiri",
    isPlaceholder: true,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Ćevapi nedir?",
    answer:
      "Ćevapi, baharatlı kıymadan elde şekillendirilip ızgarada pişirilen küçük sosislerdir; Boşnak ve daha geniş Balkan mutfağının bir klasiğidir. Bizimkiler elde şekillendirilir ve siparişe özel açık ateşte taze pişirilir.",
  },
  {
    question: "Ćevapi neyle servis edilir?",
    answer:
      "Geleneksel olarak sıcak somun, çiğ doğranmış soğan ve kaymak — zengin, kremamsı bir süt ürünü — ile servis edilir. Basit bir kombinasyondur ve mesele de tam olarak budur.",
  },
  {
    question: "Kaymak var mı?",
    answer: "Evet — kaymak, her ćevapi veya ızgara siparişinde yan ürün olarak sunulur.",
  },
  {
    question: "Vejetaryen seçenekleriniz var mı?",
    answer:
      "Menümüz ağırlıklı olarak ızgaraya odaklıdır, ancak ızgara sebze, taze salata, somun ve patates kızartması gibi vejetaryen yan ürünler sunuyoruz. Tam listesi için garsonunuza sorabilirsiniz.",
  },
  {
    question: "Rezervasyon alıyor musunuz?",
    answer:
      "[REZERVASYON POLİTİKASI RESTORAN TARAFINDAN ONAYLANACAK] — grup büyüklüğünüz için müsaitliği kontrol etmek üzere lütfen bizi doğrudan arayın.",
  },
  {
    question: "Paket servisi var mı?",
    answer: "Evet, paket servisi mevcuttur — önceden ararsanız siparişiniz alım için hazır olur.",
  },
  {
    question: "Eve teslimat yapıyor musunuz?",
    answer:
      "Temassız teslimat mevcuttur. [TESLİMAT PLATFORMLARI / KAPSAMA ALANI RESTORAN TARAFINDAN ONAYLANACAK]",
  },
  {
    question: "Park yeri nerede?",
    answer: "[KORDONBOYU KONUMU YAKININDAKİ PARK SEÇENEKLERİ RESTORAN TARAFINDAN ONAYLANACAK]",
  },
  {
    question: "Çalışma saatleriniz nedir?",
    answer:
      "Her gün açığız — haftalık tam program için aşağıdaki Bize Ulaşın bölümüne göz atın. [SAATLER RESTORAN TARAFINDAN ONAYLANACAK]",
  },
  {
    question: "Gruplara hizmet veriyor musunuz?",
    answer:
      "Kalabalık masaları ve grupları memnuniyetle karşılıyoruz. [GRUP / CATERING POLİTİKASI RESTORAN TARAFINDAN ONAYLANACAK] — hazırlık yapabilmemiz için önceden arayın.",
  },
];
