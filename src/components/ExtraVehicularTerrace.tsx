import { extraVehicularTerrace } from "../data/content";
import { siteImages } from "../data/images";
import { OrbitIcon } from "./OrbitIcon";
import { ProtectedText } from "./ProtectedText";
import { ResponsiveImage } from "./ResponsiveImage";
import { Reveal } from "./Reveal";

export function ExtraVehicularTerrace() {
  return (
    <section
      id="extra-vehicular-terrace"
      className="eva-terrace section--blue"
      aria-labelledby="eva-terrace-title"
    >
      <div className="container">
        <Reveal className="eva-terrace__heading">
          <div className="eva-terrace__eyebrow">
            <OrbitIcon name="rocket" />
            <span aria-hidden="true">EXTRA VEHICULAR BEER TERRACE</span>
            <span className="ui-badge ui-badge--gold">特別体験</span>
          </div>
          <div className="eva-terrace__title-row">
            <h2 id="eva-terrace-title">
              <ProtectedText>船外ビールテラス特別体験</ProtectedText>
            </h2>
            <p>
              <ProtectedText>体験時間30分</ProtectedText>
              <small aria-hidden="true">30 MINUTES ONLY</small>
            </p>
          </div>
        </Reveal>

        <div className="eva-terrace__main">
          <Reveal className="eva-terrace__visual">
            <div className="eva-terrace__visual-fallback" aria-hidden="true">
              <span />
              <i />
              <b />
            </div>
            <ResponsiveImage
              {...siteImages.experience.extraVehicularTerrace}
              className="eva-terrace__image"
              sizes="(max-width: 767px) calc(100vw - 44px), 56vw"
            />
            <p aria-hidden="true">
              EVBT / TERRACE 02
              <span>TETHER VERIFIED</span>
            </p>
          </Reveal>

          <Reveal className="eva-terrace__copy" delay={90}>
            {extraVehicularTerrace.description.map((paragraph) => (
              <p key={paragraph}>
                <ProtectedText>{paragraph}</ProtectedText>
              </p>
            ))}
            <ul className="eva-terrace__requirements">
            {extraVehicularTerrace.requirements.map((item) => (
              <li key={item}>
                <span
                  className="eva-terrace__requirement-icon"
                  aria-hidden="true"
                >
                  ◇
                </span>

                <span className="eva-terrace__requirement-text">
                  <ProtectedText>{item}</ProtectedText>
                </span>
              </li>
            ))}
          </ul>
          </Reveal>
        </div>

        <Reveal className="eva-terrace__option" delay={100}>
          <div className="eva-terrace__price">
            <span>
              <ProtectedText>船外ビールテラス追加オプション</ProtectedText>
              <small aria-hidden="true">
                EXTRA VEHICULAR BEER TERRACE OPTION
              </small>
            </span>
            <p>
              <ProtectedText>30分 / 1名様</ProtectedText>
            </p>
            <strong>
              <small>¥</small>
              1,200,000
            </strong>
          </div>
          <div className="eva-terrace__included">
            <div>
              <span className="ui-badge">内容</span>
              <h3>オプションに含まれるもの</h3>
            </div>
            <ul>
              {extraVehicularTerrace.included.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="eva-terrace__caution" delay={120}>
          <div className="eva-terrace__caution-heading">
            <span className="ui-badge ui-badge--caution">ご注意</span>
            <p>
              船外体験に関する注意事項
              <small aria-hidden="true">EXTRA VEHICULAR SERVICE NOTES</small>
            </p>
          </div>
          <ul>
            {extraVehicularTerrace.cautions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
