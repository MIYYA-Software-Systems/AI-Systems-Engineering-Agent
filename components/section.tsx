export function Section({
  id,
  index,
  title,
  band = false,
  children,
}: {
  id: string;
  index: string;
  title: string;
  band?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={band ? "section band" : "section"} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <p className="index">{index}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
