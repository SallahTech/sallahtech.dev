// Everything you'll want to change lives here.

export const SITE = {
  name: "Baboucarr Sallah",
  domain: "sallahtech.dev",
  email: "sallahbbc@gmail.com",
  github: "https://github.com/SallahTech",
  linkedin: "https://www.linkedin.com/in/sallah-baboucarr/",
  booking: "https://cal.com/sallahtech/intro",
  // TODO: put your CV PDF in /public and point to it
  cv: "/Baboucarr_Sallah_CV.pdf",
  location: "Kyrenia, 35.3°N",
  timeZone: "Asia/Famagusta",
};

export type Service = { title: string; body: string; price: string };

export const SERVICES: Service[] = [
  {
    title: "Pull data out of documents",
    body: "Invoices, forms, schedules and photos turned into clean data in your app. Anything uncertain gets flagged for a person.",
    price: "from $1,200",
  },
  {
    title: "Search and answers over your content",
    body: "Help centres, internal docs and support triage that show their sources and say when they don't know.",
    price: "from $2,000",
  },
  {
    title: "Automations that ask first",
    body: "Workflows that do the work, then wait for your approval before anything changes.",
    price: "from $2,500",
  },
  {
    title: "Make a slow React app fast",
    body: "A fixed-price performance audit, with the fixes quoted after. I once took a trading platform from a 3-minute load to 5 seconds.",
    price: "$600 audit",
  },
];
