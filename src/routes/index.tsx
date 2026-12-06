import { createFileRoute } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useEffect } from "react";
import p1 from "../assets/p1.jpg";
import p2 from "../assets/p2.jpg";
import p3 from "../assets/p3.jpg";

const Skyline = lazy(() => import("../components/Skyline"));

const COMPANY = "أركان الرياض للمقاولات";
// Placeholder until the real number is provided
const WHATSAPP = "966500000000";
const WA_LINK = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("السلام عليكم، أرغب في الاستفسار عن خدماتكم")}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${COMPANY} | مقاولات عامة في الرياض` },
      { name: "description", content: "مقاولات عامة، ترميم، وإدارة مشاريع في الرياض بجودة عالية والتزام بالمواعيد." },
      { property: "og:title", content: `${COMPANY} | مقاولات عامة في الرياض` },
      { property: "og:description", content: "مقاولات عامة، ترميم، وإدارة مشاريع في الرياض." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { n: "01", t: "المقاولات العامة", d: "تنفيذ المباني السكنية والتجارية من الأساسات حتى التسليم، وفق كود البناء السعودي وأعلى معايير السلامة." },
  { n: "02", t: "الترميم والتجديد", d: "إعادة تأهيل الفلل والمكاتب والواجهات بتشطيبات فاخرة تعيد للمبنى قيمته وحداثته." },
  { n: "03", t: "إدارة المشاريع", d: "تخطيط وجدولة ومتابعة إشرافية دقيقة تضمن التسليم في الوقت وضمن الميزانية." },
];

const projects = [
  { img: p1, t: "فيلا سكنية فاخرة", l: "حي الملقا، الرياض", y: "2025" },
  { img: p2, t: "برج مكاتب تجاري", l: "طريق الملك فهد، الرياض", y: "2024" },
  { img: p3, t: "ترميم مجلس وصالات", l: "حي النخيل، الرياض", y: "2024" },
];

const stats = [
  ["+15", "عامًا من الخبرة"],
  ["+120", "مشروعًا منجزًا"],
  ["+300", "مهندس وفني"],
  ["98%", "رضا العملاء"],
];

function WaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
    </svg>
  );
}

function Index() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary font-display text-lg font-bold text-primary-foreground">أ</span>
            <span className="truncate font-display text-lg font-bold">{COMPANY}</span>
            <span className="shrink-0 rounded-full border border-primary/60 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">نموذج تجريبي</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#services" className="hover:text-primary">خدماتنا</a>
            <a href="#projects" className="hover:text-primary">مشاريعنا</a>
            <a href="#about" className="hover:text-primary">من نحن</a>
            <a href="#contact" className="hover:text-primary">تواصل معنا</a>
          </nav>
        </div>
      </header>

      <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <Skyline />
          </Suspense>
        </ClientOnly>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-l from-background via-background/70 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-16">
          <p className="mb-4 text-sm tracking-widest text-primary">مقاولات عامة · الرياض</p>
          <h1 className="max-w-2xl font-display text-5xl leading-tight font-bold md:text-7xl">
            نبني <span className="text-gold-gradient">مستقبل الرياض</span> بإتقان
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            من الفكرة إلى التسليم، ننفّذ مشاريعكم السكنية والتجارية بجودة تليق بطموح رؤية المملكة 2030.
          </p>
          <div className="pointer-events-auto mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-md bg-primary px-7 py-3.5 font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition hover:bg-gold-glow">شاهد مشاريعنا</a>
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="rounded-md border border-primary/50 px-7 py-3.5 font-medium text-primary transition hover:bg-primary/10">اطلب عرض سعر</a>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-5 py-28">
        <div className="reveal mb-14">
          <p className="text-sm text-primary">خدماتنا</p>
          <h2 className="mt-2 font-display text-4xl font-bold">حلول متكاملة لكل مراحل البناء</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.n} className="reveal group rounded-lg border border-border bg-card p-8 transition hover:border-primary/60 hover:shadow-[var(--shadow-gold)]" style={{ transitionDelay: `${i * 120}ms` }}>
              <span className="font-display text-4xl text-primary/40 transition group-hover:text-primary">{s.n}</span>
              <h3 className="mt-6 text-2xl font-bold">{s.t}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="border-y border-border bg-card/40 py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="reveal mb-14">
            <p className="text-sm text-primary">أعمالنا</p>
            <h2 className="mt-2 font-display text-4xl font-bold">مشاريع منجزة نفخر بها</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((p, i) => (
              <figure key={p.t} className="reveal group overflow-hidden rounded-lg border border-border bg-card" style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={p.img} alt={p.t} loading="lazy" width={800} height={1000} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <figcaption className="flex items-center justify-between p-5">
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold">{p.t}</h3>
                    <p className="text-sm text-muted-foreground">{p.l}</p>
                  </div>
                  <span className="shrink-0 text-sm text-primary">{p.y}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl gap-14 px-5 py-28 md:grid-cols-2">
        <div className="reveal">
          <p className="text-sm text-primary">من نحن</p>
          <h2 className="mt-2 font-display text-4xl font-bold">خبرة سعودية، والتزام لا يتغير</h2>
          <p className="mt-6 leading-loose text-muted-foreground">
            تأسست {COMPANY} في الرياض لتقدّم خدمات مقاولات متكاملة بمعايير عالمية. يضم فريقنا نخبة من المهندسين والفنيين
            المؤهلين، ونعمل بشفافية كاملة مع عملائنا في كل مرحلة، من التصميم والتراخيص إلى التنفيذ والتسليم.
          </p>
        </div>
        <div className="reveal grid grid-cols-2 gap-4">
          {stats.map(([v, l]) => (
            <div key={l} className="rounded-lg border border-border bg-card p-6">
              <div className="font-display text-4xl font-bold text-gold-gradient">{v}</div>
              <div className="mt-2 text-sm text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="px-5 pb-28">
        <div className="reveal mx-auto max-w-6xl rounded-xl border border-primary/30 bg-card p-10 text-center md:p-16">
          <h2 className="font-display text-4xl font-bold">لنبدأ مشروعك القادم</h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">تواصل معنا الآن عبر واتساب واحصل على استشارة مجانية وعرض سعر خلال 24 ساعة.</p>
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-md bg-whatsapp px-8 py-4 text-lg font-bold text-primary-foreground transition hover:opacity-90">
            <WaIcon className="h-6 w-6" /> تواصل عبر واتساب
          </a>
          <div className="mt-10 grid gap-4 text-sm text-muted-foreground sm:grid-cols-3">
            <div>📍 الرياض، المملكة العربية السعودية</div>
            <div dir="ltr">+966 50 000 0000</div>
            <div>الأحد – الخميس، 8 ص – 6 م</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {COMPANY}. جميع الحقوق محفوظة.
      </footer>

      <a href={WA_LINK} target="_blank" rel="noreferrer" aria-label="واتساب" className="fixed bottom-6 left-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-lg transition hover:scale-110">
        <WaIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
