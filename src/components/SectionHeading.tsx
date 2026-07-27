import { OrbitIcon, type OrbitIconName } from "./OrbitIcon";
import { ProtectedText } from "./ProtectedText";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  titleLines?: string[];
  titleId?: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  icon?: OrbitIconName;
  badge?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  titleLines,
  titleId,
  description,
  align = "left",
  dark = false,
  icon,
  badge,
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading section-heading--${align}${dark ? " section-heading--dark" : ""}`}
    >
      <div className="section-heading__meta">
        {icon && <OrbitIcon name={icon} />}
        <p className="section-heading__eyebrow" aria-hidden="true">
          {eyebrow}
        </p>
        {badge && <span className="ui-badge">{badge}</span>}
      </div>
      <h2 id={titleId} className="section-heading__title">
        {titleLines ? (
          titleLines.map((line, index) => (
            <span
              className="section-heading__title-line"
              key={`${line}-${index}`}
            >
              <ProtectedText>{line}</ProtectedText>
            </span>
          ))
        ) : (
          <ProtectedText>{title}</ProtectedText>
        )}
      </h2>
      {description && (
        <p className="section-heading__description">
          <ProtectedText>{description}</ProtectedText>
        </p>
      )}
    </header>
  );
}
