type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  number?: string;
  centered?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  number,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${centered ? "section-heading-centered" : ""}`}>
      <div className="section-heading-top">
        <span className="eyebrow"><i />{eyebrow}</span>
        {number && <span className="section-index">{number}</span>}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
