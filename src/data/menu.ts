export interface MenuItem {
  nameEn: string;
  nameAr: string;
  price: string;
  kcal: number;
}

export interface MenuCategory {
  id: string;
  titleEn: string;
  titleAr: string;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    id: "cold-drinks",
    titleEn: "Cold Drinks & Juices",
    titleAr: "مشروبات باردة وعصائر",
    items: [
      { nameEn: "Ice Karkade", nameAr: "آيس كركديه", price: "8", kcal: 150 },
      { nameEn: "Ice Tea", nameAr: "آيس تي", price: "8", kcal: 10 },
      { nameEn: "Mesho Juice", nameAr: "ميشو", price: "8", kcal: 280 },
      { nameEn: "Mojito (Flavors)", nameAr: "موهيتو (نكهات)", price: "10 / 12", kcal: 150 },
      { nameEn: "Iced Spanish Latte", nameAr: "سبانش لاتيه مثلج", price: "16", kcal: 300 },
      { nameEn: "Iced Latte", nameAr: "آيس لاتيه", price: "14", kcal: 160 },
    ],
  },
  {
    id: "hot-coffee",
    titleEn: "Hot Coffee",
    titleAr: "قهوة ساخنة",
    items: [
      { nameEn: "Today's Coffee", nameAr: "قهوة اليوم", price: "7 / 9", kcal: 10 },
      { nameEn: "Turkish Coffee", nameAr: "قهوة تركية", price: "8", kcal: 20 },
      { nameEn: "Spanish Latte", nameAr: "سبانش لاتيه", price: "14", kcal: 300 },
      { nameEn: "Flat White", nameAr: "فلات وايت", price: "11", kcal: 160 },
      { nameEn: "Cappuccino", nameAr: "كابتشينو", price: "11", kcal: 150 },
      { nameEn: "Mocha", nameAr: "موكا", price: "16", kcal: 250 },
      { nameEn: "Hot Chocolate", nameAr: "هوت شوكلت", price: "14", kcal: 300 },
      { nameEn: "V-60 (Specialty Coffee)", nameAr: "القهوة المختصة", price: "14 / 16", kcal: 300 },
    ],
  },
  {
    id: "najdi-specialties",
    titleEn: "Najdi Specialties",
    titleAr: "مزاج نجدي الخاصة",
    items: [
      { nameEn: "Saudi Coffee (Cup)", nameAr: "القهوة السعودية (أكواب)", price: "8 / 6 / 3", kcal: 20 },
      { nameEn: "Mood Najdi Steam Tea", nameAr: "شاي بخار مزاج نجدي", price: "8 / 6", kcal: 5 },
      { nameEn: "Shalba", nameAr: "سحلب", price: "10 / 16", kcal: 120 },
      { nameEn: "Custard", nameAr: "كاسترد", price: "10 / 16", kcal: 150 },
    ],
  },
  {
    id: "cakes",
    titleEn: "Cakes & Desserts",
    titleAr: "كيك وحلويات",
    items: [
      { nameEn: "Mini Crunch Cake", nameAr: "ميني كرانشي", price: "10", kcal: 500 },
      { nameEn: "Tiramisu Cake", nameAr: "كيك التيراميسو", price: "18", kcal: 500 },
      { nameEn: "Snickers Cheesecake", nameAr: "تشيزكيك سنكرز", price: "18", kcal: 600 },
      { nameEn: "San Sebastian Cake", nameAr: "كيك سان سباستيان", price: "18", kcal: 500 },
      { nameEn: "Honey Cake", nameAr: "كيكة العسل", price: "10", kcal: 600 },
      { nameEn: "Mini San Sebastian Cake", nameAr: "ميني كيك سان سباستيان", price: "10", kcal: 350 },
      { nameEn: "English Cake", nameAr: "كيك الجليري", price: "4", kcal: 350 },
      { nameEn: "Date Cake", nameAr: "كيك التمر", price: "6", kcal: 450 },
    ],
  },
  {
    id: "bakery",
    titleEn: "Bakery",
    titleAr: "مخبوزات",
    items: [
      { nameEn: "Croissant", nameAr: "كرواسان", price: "7 / 6", kcal: 350 },
      { nameEn: "French Toast", nameAr: "فرنش توست", price: "14", kcal: 550 },
      { nameEn: "Brownie", nameAr: "براوني", price: "13", kcal: 500 },
      { nameEn: "6 Mini Brownies", nameAr: "6 ميني براوني", price: "12", kcal: 400 },
      { nameEn: "Cookies", nameAr: "كوكيز", price: "10", kcal: 400 },
      { nameEn: "Cake Muffin", nameAr: "مافن", price: "7", kcal: 500 },
      { nameEn: "Plain Bread", nameAr: "شبابي سادة", price: "5", kcal: 330 },
    ],
  },
];
