export const translations = {
  uz: {
    nav: {
      home: "Bosh sahifa",
      about: "Men haqimda",
      skills: "Ko'nikmalar",
      projects: "Loyihalar",
      contact: "Bog'lanish",
    },
    hero: {
      greeting: "SALOM, MEN",
      role: "Full Stack Developer",
      desc: "3 yillik dasturlash tajribasi. Frontend va Backend bo'yicha sertifikat egasi. Zamonaviy web ilovalar yaratishga ixtisoslashgan.",
      viewProjects: "Loyihalarni ko'rish",
      contact: "Bog'lanish",
    },
    about: {
      title: "Men Haqimda",
      p1: "Men Nuriddinov Umidjon — 2005 yil 20-sentabrda Samarqand viloyatida tug'ilganman. O'rta ta'lim maktabini tugatganman.",
      p2: "Dasturlash bilan 3 yil shug'ullanaman. Frontend bo'yicha 2 yil, Backend bo'yicha 1 yil tajribaga egaman. Ikkalasidan ham sertifikat va diplomlarim mavjud.",
      p3: "Ingliz va rus tillarini o'rtacha darajada bilaman. Zamonaviy web texnologiyalar bilan ishlab, foydalanuvchilarga qulay va chiroyli ilovalar yaratishni yaxshi ko'raman.",
      cv: "CV Yuklab olish",
      stats: {
        exp: "Yillik tajriba",
        cert: "Sertifikatlar",
        born: "Tug'ilgan yil",
        city: "Shahar",
      },
    },
    skills: { title: "Ko'nikmalar" },
    projects: {
      title: "Loyihalar",
      github: "GitHub",
      live: "Live Demo",
    },
    contact: {
      title: "Bog'lanish",
      desc: "Loyiha yoki hamkorlik bo'yicha murojaat qilishingiz mumkin. Har doim javob beraman.",
      name: "Ismingiz",
      email: "Email manzilingiz",
      message: "Xabaringiz...",
      send: "Yuborish",
      sent: "Yuborildi ✓",
      address: "Samarqand, O'zbekiston",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "HI, I'M",
      role: "Full Stack Developer",
      desc: "3 years of programming experience. Certified in Frontend and Backend development. Specialized in building modern web applications.",
      viewProjects: "View Projects",
      contact: "Contact Me",
    },
    about: {
      title: "About Me",
      p1: "I'm Nuriddinov Umidjon — born on September 20, 2005 in Samarkand region. I completed my secondary education.",
      p2: "I have 3 years of programming experience: 2 years in Frontend and 1 year in Backend. I hold certificates and diplomas in both.",
      p3: "I have intermediate knowledge of English and Russian. I enjoy building user-friendly and beautiful applications using modern web technologies.",
      cv: "Download CV",
      stats: {
        exp: "Years Experience",
        cert: "Certificates",
        born: "Birth Year",
        city: "City",
      },
    },
    skills: { title: "Skills" },
    projects: {
      title: "Projects",
      github: "GitHub",
      live: "Live Demo",
    },
    contact: {
      title: "Contact",
      desc: "Feel free to reach out for projects or collaboration. I always respond.",
      name: "Your Name",
      email: "Your Email",
      message: "Your message...",
      send: "Send",
      sent: "Sent ✓",
      address: "Samarkand, Uzbekistan",
    },
  },
} as const;

export type Lang = keyof typeof translations;
export type Translations = typeof translations.uz;
