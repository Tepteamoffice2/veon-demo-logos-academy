// Facts of Logos IT Academy for the homepage. Source: veon/client.json (ids in comments). Nothing here is invented.

export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL as string | undefined) ?? "https://logos-academy.com/";

export const brand = {
  name: "Logos IT Academy", // company.name
  legal: "ТзОВ «Логос ІТ Груп»", // C-002
  since: 2011, // C-011
};

// company.contacts.* — exact numbers and accounts from client.json
export const sales = { label: "(067) 990-37-93", tel: "tel:+380679903793", e164: "+380679903793" }; // phones[0]
export const viber = "viber://chat?number=%2B380679903793"; // messengers[0]
export const support = { label: "(067) 553-99-30", tel: "tel:+380675539930" }; // phones[1], Київ і Харків
export const trialLviv = { label: "(067) 542-88-14", tel: "tel:+380675428814" }; // phones[2], Львів
export const tgLviv = "https://telegram.me/logos_support"; // messengers[2]
export const tgKyivKharkiv = "https://telegram.me/logosit_support"; // messengers[3]
export const mailSupport = "support@logos-academy.com"; // emails[0]
export const mailPartners = "partners@logos-academy.com"; // emails[1]

export type Category = "dev" | "qa" | "design" | "marketing" | "hr";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Усі" },
  { id: "dev", label: "Розробка" },
  { id: "qa", label: "Тестування" },
  { id: "design", label: "Дизайн" },
  { id: "marketing", label: "Маркетинг" },
  { id: "hr", label: "HR" },
];

export interface Program { name: string; months: number | null; cat: Category | null; slug: string; iso?: string }

// C-006, products_services[0]: тривалість у місяцях; Project Manager — «незабаром»
export const programs: Program[] = [
  { name: "Java Developer", months: 6, cat: "dev", slug: "java-developer", iso: "P6M" },
  { name: "Front-end Developer", months: 6, cat: "dev", slug: "front-end-developer", iso: "P6M" },
  { name: "QC/QA Engineer", months: 4, cat: "qa", slug: "qa-engineer", iso: "P4M" },
  { name: "Python Developer", months: 4, cat: "dev", slug: "python-developer", iso: "P4M" },
  { name: "UI/UX Designer", months: 4, cat: "design", slug: "ui-ux-designer", iso: "P4M" },
  { name: "iOS Developer", months: 4, cat: "dev", slug: "ios-developer", iso: "P4M" },
  { name: "IT HR Manager", months: 4, cat: "hr", slug: "it-hr-manager", iso: "P4M" },
  { name: "Веб-маркетинг", months: 3, cat: "marketing", slug: "web-marketing", iso: "P3M" },
  { name: "Project Manager", months: null, cat: null, slug: "project-manager" },
];

// C-007, products_services[1]: безкоштовні вступні курси по 3 дні (дати застарілі — не показуємо)
export const introCourses = ["Основи програмування", "Основи веб-розробки", "Основи тестування", "Основи Python", "Основи UI/UX"];

export interface City {
  id: string; name: string; address: string; addressNote?: string; format: string;
  rows: { label: string; text: string; href?: string }[];
}

// C-003, C-004, C-005, C-025, company.contacts.*
export const cities: City[] = [
  {
    id: "lviv", name: "Львів",
    address: "вул. Стрийська 48г (Lviv Tech City)",
    addressNote: "Перед візитом уточніть адресу в менеджера: на сайті академії вказано дві адреси Львова.",
    format: "Комплексні програми — онлайн",
    rows: [
      { label: "Безкоштовний пробний урок", text: trialLviv.label, href: trialLviv.tel },
      { label: "Підтримка студентів", text: "Telegram @logos_support", href: tgLviv },
    ],
  },
  {
    id: "kyiv", name: "Київ",
    address: "вул. Еспланадна 20, 8 поверх, офіс 810",
    format: "Комплексні програми — онлайн",
    rows: [
      { label: "Підтримка студентів", text: support.label, href: support.tel },
      { label: "Telegram підтримки", text: "@logosit_support", href: tgKyivKharkiv },
    ],
  },
  {
    id: "kharkiv", name: "Харків",
    address: "Адресу уточнюйте за телефоном",
    format: "Стаціонарно або онлайн",
    rows: [
      { label: "Підтримка студентів", text: support.label, href: support.tel },
      { label: "Telegram підтримки", text: "@logosit_support", href: tgKyivKharkiv },
    ],
  },
];
