import { features } from "../data/content";
import { siteImages, type SiteImage } from "../data/images";
import { ProtectedText } from "./ProtectedText";
import { Reveal } from "./Reveal";
import { ResponsiveImage } from "./ResponsiveImage";
import { SectionHeading } from "./SectionHeading";

const featureImages: Record<string, SiteImage> = {
  rocket: siteImages.features.rocket,
  terrace: siteImages.features.terrace,
  bbq: siteImages.features.bbq,
};

const featureSpecs = [
  { label: "約12分で地球低軌道へ", english: "12 MIN / LOW EARTH ORBIT" },
  { label: "地球側24席", english: "24 SEATS / EARTH-SIDE VIEW" },
  { label: "90分飲み放題", english: "90 MIN / FREE-FLOW DRINKS" },
] as const;

function FeatureVisual({
  type,
  image,
}: {
  type: string;
  image: SiteImage;
}) {
  return (
    <div className={`feature-visual feature-visual--${type}`}>
      <div className="feature-visual__fallback" aria-hidden="true">
        <span className="feature-visual__grid" />
        <span className="feature-visual__planet" />
        <span className="feature-visual__subject">
          <i />
          <i />
          <i />
        </span>
      </div>
      <ResponsiveImage
        {...image}
        className="feature-visual__image"
        sizes="(max-width: 767px) calc(100vw - 44px), 55vw"
      />
      <span className="feature-visual__data" aria-hidden="true">
        OBG / {type.toUpperCase()}
      </span>
      <span className="feature-visual__corner" aria-hidden="true">
        <i />
      </span>
    </div>
  );
}

export function Features() {
  return (
    <section className="features section--dark" aria-labelledby="features-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="THREE SIGNATURES"
            title="地上では出会えない、3つの体験。"
            titleId="features-title"
            description="移動、眺望、食事。そのすべてを軌道上のために再設計しました。"
            dark
          />
        </Reveal>
        <div className="features__list">
          {features.map((feature, index) => {
            const spec = featureSpecs[index] ?? featureSpecs[0];
            return (
              <article className="feature" key={feature.number}>
                <Reveal className="feature__visual">
                  <FeatureVisual
                    type={feature.visual}
                    image={featureImages[feature.visual] ?? siteImages.features.rocket}
                  />
                </Reveal>
                <Reveal className="feature__copy" delay={100}>
                  <p className="feature__number">
                    FEATURE <strong>{feature.number}</strong>
                  </p>
                  <h3>
                    <ProtectedText>{feature.title}</ProtectedText>
                  </h3>
                  <p>
                    <ProtectedText>{feature.description}</ProtectedText>
                  </p>
                  <span className="feature__spec">
                    <strong>
                      <ProtectedText>{spec.label}</ProtectedText>
                    </strong>
                    <small aria-hidden="true">{spec.english}</small>
                  </span>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
