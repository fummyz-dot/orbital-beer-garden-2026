import { experienceSteps } from "../data/content";
import { siteImages, type SiteImage } from "../data/images";
import { OrbitIcon } from "./OrbitIcon";
import { ProtectedText } from "./ProtectedText";
import { Reveal } from "./Reveal";
import { ResponsiveImage } from "./ResponsiveImage";
import { SectionHeading } from "./SectionHeading";

const experienceImages: Array<{
  step: string;
  englishStep: string;
  label: string;
  englishLabel: string;
  image: SiteImage;
  variant: string;
}> = [
  {
    step: "ステップ 02",
    englishStep: "STEP 02",
    label: "ロケットへ搭乗",
    englishLabel: "BOARDING",
    image: siteImages.experience.boarding,
    variant: "boarding",
  },
  {
    step: "ステップ 04",
    englishStep: "STEP 04",
    label: "ステーションへ接続",
    englishLabel: "DOCKING",
    image: siteImages.experience.docking,
    variant: "docking",
  },
  {
    step: "ステップ 05",
    englishStep: "STEP 05",
    label: "船外テラスへ移動",
    englishLabel: "AIRLOCK",
    image: siteImages.experience.airlock,
    variant: "airlock",
  },
];

export function ExperienceFlow() {
  return (
    <section
      id="experience"
      className="experience section--light"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="MISSION TIMELINE"
            title="地球を発ち、乾杯し、帰還するまで。"
            titleLines={[
              "地球を発ち、乾杯し、",
              "帰還するまで。",
            ]}
            titleId="experience-title"
            description="集合から帰還まで、専任クルーがすべての行程をご案内します。"
          />
        </Reveal>

        <ol className="experience__timeline">
          {experienceSteps.map((step, index) => (
            <Reveal
              as="li"
              className="experience__step"
              key={step.number}
              delay={index * 45}
            >
              <div className="experience__node" aria-hidden="true">
                <span>{step.number}</span>
              </div>
              <p className="experience__time">
                {index === 2 && <OrbitIcon name="rocket" />}
                {step.time}
              </p>
              <h3>
                <ProtectedText>{step.title}</ProtectedText>
              </h3>
              <span className="experience__line" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
        <div className="experience__gallery">
          {experienceImages.map((item, index) => (
            <Reveal
              className={`experience-media experience-media--${item.variant}`}
              key={item.image.id}
              delay={index * 80}
            >
              <div className="experience-media__fallback" aria-hidden="true">
                <span />
                <i />
                <b />
              </div>
              <ResponsiveImage
                {...item.image}
                sizes="(max-width: 767px) calc(100vw - 44px), 33vw"
              />
              <p>
                <span>
                  {item.step}
                  <small aria-hidden="true">{item.englishStep}</small>
                </span>
                <strong>
                  <ProtectedText>{item.label}</ProtectedText>
                  <small aria-hidden="true">{item.englishLabel}</small>
                </strong>
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal className="experience__note">
          <span aria-hidden="true">*</span>
          ※二次会会場までの送迎は含まれておりません。
        </Reveal>
      </div>
    </section>
  );
}
