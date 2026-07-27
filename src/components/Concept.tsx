import { conceptParagraphs, orbitalResearch } from "../data/concept";
import { siteImages } from "../data/images";
import { OrbitIcon } from "./OrbitIcon";
import { ProtectedText } from "./ProtectedText";
import { Reveal } from "./Reveal";
import { ResponsiveImage } from "./ResponsiveImage";

export function Concept() {
  return (
    <section id="concept" className="concept section--light">
      <div className="concept__halo" aria-hidden="true">
        <span />
      </div>
      <div className="container concept__layout">
        <Reveal className="concept__heading">
          <p className="section-label" aria-hidden="true">
            OUR PHILOSOPHY
          </p>
          <h2>
            <span>宇宙ビアガーデンの</span>
            <span>
              <em>構想</em>
            </span>
          </h2>
          <p className="concept__english-title" aria-hidden="true">
            BEER GARDEN BEYOND THE SKY
          </p>
          <p className="concept__coordinate" aria-hidden="true">
            N 35.6° / E 139.7° / H 400km
          </p>
        </Reveal>
        <Reveal className="concept__media" delay={80}>
          <div className="managed-image managed-image--concept">
            <div className="managed-image__fallback concept-image-fallback" aria-hidden="true">
              <span />
              <i />
              <i />
            </div>
            <ResponsiveImage
              {...siteImages.concept}
              sizes="(max-width: 767px) calc(100vw - 44px), 42vw"
            />
            <p aria-hidden="true">ORBITAL CHEERS TEST / 2,800</p>
          </div>
        </Reveal>
        <Reveal className="concept__body" delay={120}>
          {conceptParagraphs.map((paragraph) => (
            <p
              className={
                paragraph.variant
                  ? `concept__${paragraph.variant}`
                  : undefined
              }
              key={paragraph.lines[0]}
            >
              {paragraph.lines.map((line, index) => (
                <span key={`${line}-${index}`}>
                  <ProtectedText>{line}</ProtectedText>
                </span>
              ))}
            </p>
          ))}
        </Reveal>
        <Reveal as="aside" className="concept-research" delay={160}>
          <header className="concept-research__heading">
            <div className="concept-research__eyebrow">
              <OrbitIcon name="rocket" />
              <p aria-hidden="true">ORBITAL RESEARCH</p>
            </div>
            <h3 id="orbital-research-title">軌道上研究実績</h3>
          </header>
          <dl
            className="concept-research__metrics"
            aria-labelledby="orbital-research-title"
          >
            {orbitalResearch.map((metric) => (
              <div className="concept-research__metric" key={metric.label}>
                <dt>
                  {metric.icon && <OrbitIcon name={metric.icon} />}
                  <span>{metric.label}</span>
                </dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
