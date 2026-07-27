import { information } from "../data/content";
import { ProtectedText } from "./ProtectedText";
import { Reveal } from "./Reveal";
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
          <Reveal className="information__map" delay={100}>
            <div className="information__map-visual" role="img" aria-label="ORBITAL GATE TOKYOの抽象アクセスマップ">
              <span className="information__map-grid" />
              <span className="information__map-orbit" />
              <span className="information__map-point">
                <i />
              </span>
              <p>ORBITAL<br />GATE<br />TOKYO</p>
              <small>35.6762° N / 139.6503° E</small>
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
                  ご搭乗<ProtectedText>180分</ProtectedText>前までにお越しください。
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
