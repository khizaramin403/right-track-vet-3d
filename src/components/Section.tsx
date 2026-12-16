export default function Section({ id, eyebrow, title, intro, tone = "light", children }: {
  id?: string; eyebrow: string; title: string; intro?: string; tone?: "light" | "cream" | "dark"; children: React.ReactNode;
}) {
  const bg = tone === "dark" ? "bg-ink text-white" : tone === "cream" ? "bg-cream" : "bg-offwhite";
  return (
    <section id={id} className={`${bg} py-14 md:py-24`}>
      <div className="container-x">
        <div className="mb-8 max-w-xl md:mb-12">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h2>
          {intro && <p className={`mt-3 text-[15px] leading-relaxed ${tone === "dark" ? "text-white/65" : "text-ink/65"}`}>{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
