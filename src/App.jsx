import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Mail,
  Salad,
  Pizza,
  ChefHat,
  Leaf
} from "lucide-react";

// --- Simple in-file router ---
const PAGES = { HOME: "home", ABOUT: "about", MENU: "menu", BLOG: "blog", CONTACT: "contact" };

const NAV_LINKS = [
  { label: "בית", page: PAGES.HOME },
  { label: "אודות", page: PAGES.ABOUT },
  { label: "תפריט", page: PAGES.MENU },
  { label: "בלוג ומבצעים", page: PAGES.BLOG },
  { label: "יצירת קשר", page: PAGES.CONTACT }
];

export default function App() {
  const [page, setPage] = useState(PAGES.HOME);

  return (
    <div dir="rtl" className="min-h-screen bg-[#faf8f3] text-stone-800">
      <TopBar onNav={setPage} active={page} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24">
        {page === PAGES.HOME && <Home onReserve={() => setPage(PAGES.CONTACT)} onMenu={() => setPage(PAGES.MENU)} />}
        {page === PAGES.ABOUT && <About />}
        {page === PAGES.MENU && <MenuPage />}
        {page === PAGES.BLOG && <Blog />}
        {page === PAGES.CONTACT && <Contact />}
      </main>
      <Footer onNav={setPage} />
    </div>
  );
}

function TopBar({ onNav, active }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigate = page => {
    onNav(page);
    setMobileOpen(false);
  };

  return (
    <header className="backdrop-blur sticky top-0 z-40 border-b border-emerald-100/70 bg-white/70">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        <div className="flex items-center gap-3">
          <Leaf className="w-8 h-8" />
          <span className="font-serif text-2xl tracking-widest">VERDE</span>
          <span className="hidden sm:inline text-sm text-stone-500 ml-2">בר & יין · בהשראה איטלקית</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <NavLink
              key={link.page}
              label={link.label}
              active={active === link.page}
              onClick={() => handleNavigate(link.page)}
            />
          ))}
        </nav>
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-full border border-emerald-200 p-2 text-emerald-700"
          aria-label="פתח תפריט הניווט"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(prev => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <a
          href="tel:+972559222270"
          className="hidden md:inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm bg-emerald-600 text-white shadow-sm hover:shadow-md"
        >
          <Phone className="w-4 h-4" /> התקשר
        </a>
      </div>
      {mobileOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-emerald-100 bg-white/95"
        >
          <ul className="px-4 py-4 space-y-2">
            {NAV_LINKS.map(link => (
              <li key={link.page}>
                <button
                  onClick={() => handleNavigate(link.page)}
                  className={`w-full text-right rounded-xl px-3 py-2 text-sm transition-colors ${
                    active === link.page ? "bg-emerald-100 text-emerald-700" : "text-stone-700 hover:bg-emerald-50"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
    </header>
  );
}

function NavLink({ label, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`text-sm tracking-wide hover:text-emerald-700 ${active ? "text-emerald-700 font-semibold" : "text-stone-700"}`}
    >
      {label}
    </button>
  );
}

function Badge({ children }) {
  return <span className="rounded-full bg-emerald-50 text-emerald-700 text-xs px-3 py-1 border border-emerald-100">{children}</span>;
}

function Card({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl p-6 shadow-sm bg-white border border-emerald-50"
    >
      {children}
    </motion.div>
  );
}

function Home({ onReserve, onMenu }) {
  return (
    <section>
      <Hero onReserve={onReserve} onMenu={onMenu} />
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <Salad className="w-5 h-5" />
            <h3 className="font-semibold text-lg">טרי, עונתי ומקומי</h3>
          </div>
          <p className="text-sm leading-6">
            תוצרת ים‑תיכונית, שמן זית ובצק עבודת יד נפגשים עם קלאסיקות איטלקיות בניחוח מקומי. ידידותי לצמחונים, ויש גם אפשרויות ללא
            גלוטן.
          </p>
        </Card>
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <Pizza className="w-5 h-5" />
            <h3 className="font-semibold text-lg">מהתנור</h3>
          </div>
          <p className="text-sm leading-6">פיצות פינסה, אנטיפסטי ופסטות שמתחברות נהדר לתפריט היינות. אפריטיבו מדי יום.</p>
        </Card>
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <ChefHat className="w-5 h-5" />
            <h3 className="font-semibold text-lg">נעשה באהבה</h3>
          </div>
          <p className="text-sm leading-6">אירוח לפני הכול. וייב הרצלייני רגוע, נגיעות איטלקיות וצוות חם שמכיר אתכם בשם.</p>
        </Card>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4" /> שעות פעילות
          </h3>
          <ul className="text-sm leading-7">
            <li>
              <Badge>בוקר</Badge> 08:00–13:00
            </li>
            <li>
              <Badge>צהריים</Badge> 12:00–17:00
            </li>
            <li>
              <Badge>ערב</Badge> 18:00–23:00
            </li>
          </ul>
        </Card>
        <Card>
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> איך מגיעים
          </h3>
          <p className="text-sm">נתן אלתרמן 44, הרצליה</p>
          <div className="mt-3 flex gap-3">
            <a
              className="rounded-xl border px-3 py-2 text-sm"
              href="https://maps.google.com/?q=VERDE%2044%20Natan%20Alterman%20Herzliya"
              target="_blank"
              rel="noreferrer"
            >
              פתחו מפה
            </a>
            <a className="rounded-xl border px-3 py-2 text-sm" href="tel:+972559222270">
              התקשרו 055‑922‑2270
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
}

function Hero({ onReserve, onMenu }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl bg-gradient-to-br from-emerald-100 to-emerald-50 border border-emerald-200/60 p-8 md:p-12 shadow-sm"
    >
      <div className="md:flex items-center justify-between gap-8">
        <div>
          <p className="uppercase text-xs tracking-[0.3em] text-emerald-700">רוח איטלקית · הרצליה</p>
          <h1 className="font-serif text-4xl md:text-5xl mt-2">ברוכים הבאים ל‑VERDE</h1>
          <p className="mt-4 max-w-2xl leading-7">
            בר ויין‑קיצ'ן ביתי עם מוטיבים איטלקיים, תפריט עונתי ואווירה שכונתית חמה. בואו לבוקר נינוח, ארוחת צהריים קלילה או לאפריטיבו של ערב עם
            אנטיפסטי ופיצה.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={onMenu} className="rounded-2xl bg-emerald-700 text-white px-5 py-2.5 shadow hover:shadow-md">
              צפו בתפריט
            </button>
            <button onClick={onReserve} className="rounded-2xl border border-emerald-300 px-5 py-2.5">
              הזמנת שולחן
            </button>
          </div>
        </div>
        <div className="mt-8 md:mt-0 w-full md:w-[420px]">
          <div className="aspect-[4/3] rounded-3xl bg-white border border-emerald-200 shadow-inner flex items-center justify-center">
            <span className="text-stone-400 text-sm">Image placeholder (interior / dish)</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-8">
      {eyebrow && <p className="uppercase text-xs tracking-[0.3em] text-emerald-700">{eyebrow}</p>}
      <h2 className="font-serif text-3xl mt-1">{title}</h2>
      {subtitle && <p className="mt-2 text-stone-600 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}

function About() {
  return (
    <section dir="rtl">
      <SectionTitle
        eyebrow="אודות"
        title="ורדה – בית ליין ואוכל טוב בהרצליה"
        subtitle="מטבח בהשראה איטלקית, חומרי גלם מקומיים, ואווירה חמה שכיף לחזור אליה."
      />
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <h3 className="font-semibold text-lg mb-3">הסיפור שלנו</h3>
          <p className="leading-8">
            VERDE נולד מתוך אהבה למטבח האיטלקי הפשוט‑אך‑מדויק ולתרבות האירוח המקומית. אצלנו תמצאו תפריט עונתי שמכבד את חומרי הגלם – ירקות טריים,
            גבינות איכותיות ושמן זית מעולה – לצד בצק שמוכן מדי בוקר. המקום מעוצב בגווני ירוק עדין, עץ טבעי ונגיעות נוסטלגיות מאיטליה.
          </p>
          <p className="leading-8 mt-4">
            אנחנו מאמינים באוכל שמחבר אנשים. יש פה מקום לזוג בארוחת בוקר, למשפחות בצהריים, ולחברים שמרימים לצ'ינצ'ין באפריטיבו של הערב. נשמח
            לארח אתכם!
          </p>
        </Card>
        <Card>
          <h3 className="font-semibold text-lg mb-3">מה בתפריט?</h3>
          <ul className="leading-8 list-disc pr-5">
            <li>סלטים טריים עם רוטבי הבית ושמן זית כתית מעולה</li>
            <li>פסטות בעבודת יד ורביולי עונתי</li>
            <li>פיצות בסגנון פינסה/נפוליטני דק ופריך</li>
            <li>מבחר יינות בוטיק וקוקטיילים רעננים</li>
            <li>אופציות צמחוניות וטבעוניות; יש גם אפשרות ללא גלוטן*</li>
          </ul>
          <p className="text-xs text-stone-500 mt-3">*בהתאם לזמינות המטבח – שאלו את הצוות בעת ההזמנה.</p>
        </Card>
      </div>
    </section>
  );
}

const SAMPLE_MENU = [
  {
    cat: "פתיחים",
    items: [
      { name: "לחם ועוד קצת", price: 28, desc: "מבחר לחמי מחמצת עם חמאה ושמן זית" },
      { name: "חצילים בקסטה", price: 24, desc: "חצילים, סוכריות עגבנייה ושמן זית" },
      { name: "ברוסקטה עגבניות", price: 39, desc: "עגבניות, שום, בזיליקום ושמן זית" }
    ]
  },
  {
    cat: "פסטה",
    items: [
      { name: "פסטה רוזה", price: 64, desc: "שמנת עגבניות ופרמזן" },
      { name: "אגליוליו", price: 67, desc: "שום, צ'ילי ושמן זית" },
      { name: "רביולי גבינות", price: 62, desc: "ברוטב עגבניות עדין" }
    ]
  },
  {
    cat: "פיצה",
    items: [
      { name: "מרגריטה", price: 63, desc: "רוטב עגבניות, מוצרלה, בזיליקום" },
      { name: "קונצ'רטו", price: 72, desc: "גבינת עיזים, דבש, פלפל שחור" },
      { name: "פטריות לבנות", price: 78, desc: "מסקרפונה, פטריות, פרמזן" }
    ]
  },
  {
    cat: "קינוחים",
    items: [
      { name: "טירמיסו", price: 34, desc: "קלאסי ומעודן" },
      { name: "פנה‑קוטה", price: 32, desc: "וניל וקרמל מלוח" }
    ]
  }
];

function MenuPage() {
  return (
    <section>
      <SectionTitle eyebrow="תפריט" title="תפריט עונתי" subtitle="בוקר · צהריים · ערב" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SAMPLE_MENU.map(section => (
          <Card key={section.cat}>
            <h3 className="font-semibold text-lg mb-2">{section.cat}</h3>
            <ul className="divide-y">
              {section.items.map((i, idx) => (
                <li key={idx} className="py-3">
                  <div className="flex justify-between">
                    <span className="font-medium">{i.name}</span>
                    <span className="text-emerald-700">₪{i.price}</span>
                  </div>
                  <p className="text-sm text-stone-600">{i.desc}</p>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <p className="text-xs text-stone-500 mt-6">
        התפריט עשוי להשתנות על בסיס חומרים עונתיים. המחירים בדוגמה זו להמחשה בלבד.
      </p>
    </section>
  );
}

const POSTS = [
  {
    title: "Aperitivo Verde – שני עד חמישי",
    date: "2025-11-01",
    excerpt: "2‑for‑1 על קוקטיילים נבחרים בין 17:00–19:00, לצד ברוסקטות על חשבון הבית.",
    tag: "מבצע"
  },
  {
    title: "בקרוב תפריט חורף",
    date: "2025-12-01",
    excerpt: "פסטות מחממות, מרקים עשירים ויין איטלקי בכוסות – הצצה מוקדמת.",
    tag: "עדכון"
  },
  {
    title: "Business Lunch בהרצליה",
    date: "2025-10-15",
    excerpt: "מנה ראשונה + עיקרית + שתייה קלה ב‑₪69–89, ימים א'–ה' 12:00–17:00.",
    tag: "עסקית"
  }
];

function Blog() {
  return (
    <section>
      <SectionTitle eyebrow="בלוג ומבצעים" title="חדשות, סיפורים והטבות" subtitle="מוטיבים איטלקיים, רוח שכונתית." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {POSTS.map((p, idx) => (
          <Card key={idx}>
            <div className="flex items-center justify-between mb-2">
              <Badge>{p.tag}</Badge>
              <span className="text-xs text-stone-500">{new Date(p.date).toLocaleDateString()}</span>
            </div>
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm mt-2 text-stone-700">{p.excerpt}</p>
            <button className="mt-4 text-sm rounded-xl border px-3 py-2">קראו עוד</button>
          </Card>
        ))}
      </div>
      <Newsletter />
    </section>
  );
}

function Newsletter() {
  return (
    <Card>
      <div className="md:flex items-center justify-between gap-6">
        <div>
          <h3 className="font-semibold text-lg">הצטרפו לרשימת התפוצה</h3>
          <p className="text-sm text-stone-600">קבלו מבצעים, עדכוני תפריט ואירועים – בלי ספאם.</p>
        </div>
        <form className="mt-4 md:mt-0 flex gap-3 w-full md:w-auto">
          <input
            type="email"
            required
            placeholder="you@example.com | האימייל שלכם"
            className="flex-1 md:w-80 rounded-xl border px-4 py-2 outline-none"
          />
          <button className="rounded-xl bg-emerald-700 text-white px-5 py-2">הרשמה</button>
        </form>
      </div>
    </Card>
  );
}

function Contact() {
  return (
    <section dir="rtl">
      <SectionTitle eyebrow="יצירת קשר" title="הזמנות ופנייה אלינו" />
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-lg mb-2">הזמנות</h3>
          <p className="text-sm">התקשרו או שלחו מייל – הצוות יאשר את ההזמנה.</p>
          <div className="mt-4 space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a href="tel:+972559222270">055‑922‑2270</a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a href="mailto:hello@verde.co.il">hello@verde.co.il</a>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4" />08:00–23:00 (לפי זמני השירות)
            </p>
          </div>
        </Card>
        <Card>
          <h3 className="font-semibold text-lg mb-2">מיקום</h3>
          <p className="text-sm flex items-center gap-2">
            <MapPin className="w-4 h-4" />נתן אלתרמן 44, הרצליה
          </p>
          <div className="mt-3 aspect-[4/3] rounded-2xl overflow-hidden border">
            <iframe
              title="map"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=34.843,32.166&z=16&output=embed"
            ></iframe>
          </div>
        </Card>
      </div>
    </section>
  );
}

function Footer({ onNav }) {
  return (
    <footer className="mt-12 border-t border-emerald-100" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="w-5 h-5" />
            <span className="font-serif text-xl tracking-widest">VERDE</span>
          </div>
          <p>בר ויין בהשראה איטלקית בהרצליה.</p>
          <div className="flex gap-3 mt-3">
            <a className="rounded-full border p-2" href="#" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a className="rounded-full border p-2" href="#" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">בואו לבקר</h4>
          <ul className="space-y-2">
            <li>44 Natan Alterman St, Herzliya</li>
            <li>א'-ה' 08:00–23:00 · ו'-ש' לפי עדכונים</li>
            <li>
              <a className="underline" href="tel:+972559222270">
                055‑922‑2270
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">גלו</h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => onNav(PAGES.MENU)} className="underline">
                תפריט
              </button>
            </li>
            <li>
              <button onClick={() => onNav(PAGES.ABOUT)} className="underline">
                אודות
              </button>
            </li>
            <li>
              <button onClick={() => onNav(PAGES.BLOG)} className="underline">
                בלוג ומבצעים
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">עדכונים במייל</h4>
          <form className="flex gap-2">
            <input className="rounded-xl border px-3 py-2 w-full" placeholder="האימייל שלכם" />
            <button className="rounded-xl bg-emerald-700 text-white px-4">צרפו אותי</button>
          </form>
        </div>
      </div>
      <div className="text-center text-xs text-stone-500 pb-8">© {new Date().getFullYear()} VERDE. כל הזכויות שמורות.</div>
    </footer>
  );
}
