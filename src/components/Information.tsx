import { information } from "../data/content";
import { siteImages } from "../data/images";
import { ProtectedText } from "./ProtectedText";
import { Reveal } from "./Reveal";
import { ResponsiveImage } from "./ResponsiveImage";
import { SectionHeading } from "./SectionHeading";

export function Information() {
  return (
    <section
      id="information"
      className="information section--silver"
      aria-labelledby="information-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="INFORMATION / FLIGHT INFORMATION"
            title="開催・運航情報"
            titleId="information-title"
            description="2026年夏季運航に関する基本情報。ご予約前に必ずご確認ください。"
          />
        </Reveal>
        <div className="information__layout">
          <Reveal className="information__table">
            <dl>
              {information.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <ProtectedText>{value}</ProtectedText>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="information__terminal" delay={100}>
            <div className="information__terminal-visual">
              <ResponsiveImage
                {...siteImages.information.terminal}
                className="information__terminal-image"
                sizes="(max-width: 980px) calc(100vw - 44px), 42vw"
                mobileBreakpoint={980}
              />
            </div>
            <div className="information__access">
              <span>
                出発ターミナル
                <small aria-hidden="true">DEPARTURE TERMINAL</small>
              </span>
              <h3>ORBITAL GATE TOKYO</h3>
              <p>
                <span>国内宇宙港 青海第2ターミナル</span>
                <span>
                  ご搭乗 180分前までにお越しください。
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
