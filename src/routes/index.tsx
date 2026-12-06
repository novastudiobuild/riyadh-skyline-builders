import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Clock3,
  DraftingCompass,
  HardHat,
  Layers3,
  Lightbulb,
  MapPin,
  Phone,
  ShieldCheck,
  Hammer,
} from "lucide-react";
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
  { icon: Building2, title: "المقاولات العامة", description: "تنفيذ سكني وتجاري من الأساسات إلى التسليم." },
  { icon: Hammer, title: "الترميم والتجديد", description: "تجديد الفلل والمكاتب بتشطيبات عصرية." },
  { icon: ClipboardCheck, title: "إدارة المشاريع", description: "جدولة ومتابعة تضمن الوقت والميزانية." },
  { icon: DraftingCompass, title: "التصميم والتراخيص", description: "تنسيق التصاميم وإجراءات الاعتماد بكفاءة." },
  { icon: HardHat, title: "الإشراف الهندسي", description: "مراقبة التنفيذ وفق كود البناء السعودي." },
  { icon: Layers3, title: "التشطيبات الفاخرة", description: "تفاصيل راقية ترفع قيمة كل مساحة." },
];

const projects = [
  { img: p1, location: "حي الملقا، الرياض", title: "فيلا سكنية فاخرة", impact: "مساحات عصرية بتشطيبات راقية." },
  { img: p2, location: "طريق الملك فهد، الرياض", title: "برج مكاتب تجاري", impact: "بيئة عمل متكاملة بكفاءة أعلى." },
  { img: p3, location: "حي النخيل، الرياض", title: "ترميم مجلس وصالات", impact: "تجديد كامل يحفظ الطابع ويعزز الراحة." },
];

const stats = [
  { value: "+15", label: "سنوات خبرة" },
  { value: "+120", label: "مشروع منجز" },
  { value: "+300", label: "مهندس وفني" },
  { value: "98%", label: "رضا العملاء" },
];

const commitments = [
  { icon: ShieldCheck, title: "السلامة", description: "بيئة عمل آمنة في كل موقع." },
  { icon: BadgeCheck, title: "الجودة", description: "معايير دقيقة في كل تفصيل." },
  { icon: Clock3, title: "الالتزام بالمواعيد", description: "تسليم واضح وفق الجدول المتفق عليه." },
  { icon: Lightbulb, title: "الابتكار", description: "حلول أذكى لبناء أكثر كفاءة." },
];

function WaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
    </svg>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="reveal mx-auto mb-16 max-w-3xl text-center md:mb-20">
      <h2 className="font-display text-4xl leading-tight font-light tracking-tight md:text-6xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-[60ch] text-base leading-8 text-muted-foreground md:text-lg">{subtitle}</p>
    </div>
  );
}

function Index() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3" aria-label={COMPANY}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 font-display text-xl font-medium text-primary">أ</span>
            <span className="truncate font-display text-lg font-medium">{COMPANY}</span>
            <span className="shrink-0 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">نموذج تجريبي</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex" aria-label="التنقل الرئيسي">
            <a href="#services" className="transition-colors hover:text-primary">خدماتنا</a>
            <a href="#projects" className="transition-colors hover:text-primary">مشاريعنا</a>
            <a href="#about" className="transition-colors hover:text-primary">من نحن</a>
            <a href="#contact" className="transition-colors hover:text-primary">تواصل معنا</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden">
          <ClientOnly fallback={null}>
            <Suspense fallback={null}>
              <Skyline />
            </Suspense>
          </ClientOnly>
          <div className="pointer-events-none absolute inset-0 bg-background/45" />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-transparent to-background/40" />
          <div className="relative mx-auto w-full max-w-5xl px-5 pt-20 text-center">
            <h1 className="font-display text-6xl leading-[1.15] font-light tracking-tight md:text-8xl lg:text-9xl">
              نبني <span className="text-gold-gradient">ما لا يُبنى</span>
            </h1>
            <p className="mx-auto mt-7 max-w-[60ch] text-lg leading-8 text-muted-foreground md:text-xl">
              ننفّذ مشاريع الرياض السكنية والتجارية بجودة تليق بطموحك.
            </p>
            <div className="mt-10 flex flex-row items-center justify-center gap-3 md:gap-4">
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition hover:bg-gold-glow md:px-8 md:text-base">
                اطلب عرض سعر
              </a>
              <a href="#projects" className="rounded-full border border-primary/50 bg-background/20 px-6 py-3.5 text-sm font-medium text-primary backdrop-blur-sm transition hover:bg-primary/10 md:px-8 md:text-base">
                شاهد مشاريعنا
              </a>
            </div>
          </div>
        </section>

        <section aria-label="أرقام الشركة" className="border-y border-border bg-card/30">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-5 py-16 md:grid-cols-4 md:px-8 md:py-20">
            {stats.map((stat, index) => (
              <div key={stat.label} className="reveal text-center" style={{ transitionDelay: `${index * 100}ms` }}>
                <div dir="ltr" className="font-display text-5xl font-light text-primary md:text-6xl">{stat.value}</div>
                <div className="mt-3 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-40 md:px-8 md:py-56">
          <SectionHeading title="حلول متكاملة للبناء" subtitle="من الفكرة إلى التسليم، خبرة واحدة تدير كل التفاصيل." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="reveal rounded-2xl border border-border bg-card p-8 transition duration-300 hover:border-primary/40 hover:bg-accent/40" style={{ transitionDelay: `${(index % 3) * 100}ms` }}>
                  <Icon className="h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden />
                  <h3 className="mt-7 text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{service.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="projects" className="scroll-mt-20 border-y border-border bg-card/30 py-40 md:py-56">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHeading title="مشاريع تترك أثرًا" subtitle="نماذج من أعمالنا السكنية والتجارية في الرياض." />
            <div className="grid gap-7 lg:grid-cols-3">
              {projects.map((project, index) => (
                <figure key={project.title} className="reveal group overflow-hidden rounded-2xl border border-border bg-card" style={{ transitionDelay: `${index * 120}ms` }}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={project.img} alt={project.title} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <figcaption className="p-7">
                    <p className="text-sm text-primary">{project.location}</p>
                    <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
                    <p className="mt-3 leading-7 text-muted-foreground">{project.impact}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-40 md:px-8 md:py-56">
          <SectionHeading title="لماذا أركان الرياض؟" subtitle="خبرة سعودية ومعايير عالمية، من الفكرة إلى التسليم." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((commitment, index) => {
              const Icon = commitment.icon;
              return (
                <article key={commitment.title} className="reveal rounded-2xl border border-border bg-card p-8 text-center" style={{ transitionDelay: `${index * 100}ms` }}>
                  <Icon className="mx-auto h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden />
                  <h3 className="mt-6 text-xl font-semibold">{commitment.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{commitment.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-border bg-card/30 px-5 py-40 text-center md:py-56">
          <div className="reveal mx-auto max-w-4xl">
            <h2 className="font-display text-5xl leading-tight font-light tracking-tight md:text-7xl">لنبدأ مشروعك القادم</h2>
            <p className="mx-auto mt-6 max-w-[60ch] text-lg leading-8 text-muted-foreground">استشارة مجانية وعرض سعر واضح خلال 24 ساعة.</p>
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition hover:bg-gold-glow">
              <WaIcon className="h-6 w-6" />
              تواصل عبر واتساب
            </a>
            <div className="mt-14 flex flex-col items-center justify-center gap-5 text-sm text-muted-foreground md:flex-row md:gap-10">
              <a href="tel:+966500000000" dir="ltr" className="flex items-center gap-2 transition-colors hover:text-primary">
                <Phone className="h-4 w-4" aria-hidden /> +966 50 000 0000
              </a>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden /> الرياض، السعودية</div>
              <div className="flex items-center gap-2"><Clock3 className="h-4 w-4" aria-hidden /> الأحد – الخميس، 8 ص – 6 م</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10 text-sm text-muted-foreground">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3 md:px-8">
          <div>
            <div className="font-display text-lg font-medium text-foreground">{COMPANY}</div>
            <p className="mt-2">مقاولات عامة في الرياض.</p>
          </div>
          <nav className="flex gap-6 md:justify-center" aria-label="روابط التذييل">
            <a href="#services" className="transition-colors hover:text-primary">الخدمات</a>
            <a href="#projects" className="transition-colors hover:text-primary">المشاريع</a>
            <a href="#about" className="transition-colors hover:text-primary">من نحن</a>
          </nav>
          <p className="md:text-left">© {new Date().getFullYear()} {COMPANY}</p>
        </div>
      </footer>
    </div>
  );
}
