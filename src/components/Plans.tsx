import { plans } from "../data/plans";
import { siteImages, type SiteImage } from "../data/images";
import { ProtectedText } from "./ProtectedText";
import { Reveal } from "./Reveal";
import { ResponsiveImage } from "./ResponsiveImage";
import { SectionHeading } from "./SectionHeading";

type PlansProps = {
  onReservation: () => void;
};

export function Plans({ onReservation }: PlansProps) {
  const planImages: Array<SiteImage | undefined> = [
    undefined,
    siteImages.plans.premium,
    siteImages.plans.private,
  ];

  return (
    <section id="plan" className="plans section--blue" aria-labelledby="plan-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="PLAN / FLIGHT & DINING"
            title="体験プラン"
            titleId="plan-title"
            description="すべてのプランに、地球までの往復と軌道上での乾杯が含まれます。"
            dark
          />
        </Reveal>
        <div className="plans__grid">
          {plans.map((plan, index) => {
            const image = planImages[index];
            const [currency, unitDetail] = plan.unit.split(" ／ ");
            return (
            <Reveal
              as="article"
              className={`plan-card${plan.recommended ? " plan-card--featured" : ""}`}
              key={plan.name}
              delay={index * 90}
            >
              {plan.recommended && (
                <p className="plan-card__badge">おすすめ</p>
              )}
              <p className="plan-card__index">
                プラン {String(index + 1).padStart(2, "0")}
                <small aria-hidden="true">
                  ORBIT CLASS / {String(index + 1).padStart(2, "0")}
                </small>
              </p>
              <h3>
                <ProtectedText>{plan.name}</ProtectedText>
                <small aria-hidden="true">{plan.englishName}</small>
              </h3>
              <p className="plan-card__description">
                <ProtectedText>{plan.description}</ProtectedText>
              </p>
              {image && (
                <div className="plan-card__media">
                  <div className="plan-card__media-fallback" aria-hidden="true">
                    <span />
                    <i />
                  </div>
                  <ResponsiveImage
                    {...image}
                    sizes="(max-width: 767px) calc(100vw - 94px), (max-width: 1120px) 50vw, 33vw"
                  />
                </div>
              )}
              <div className="plan-card__price">
                <span className="plan-card__price-label">料金</span>
                <span className="plan-card__amount nowrap">
                  <strong>{plan.price}</strong>
                  <small>{currency}</small>
                </span>
                {unitDetail && (
                  <small className="plan-card__unit nowrap">
                    ／ <ProtectedText>{unitDetail}</ProtectedText>
                  </small>
                )}
                <em>（税込）</em>
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">—</span>
                    <ProtectedText>{feature}</ProtectedText>
                  </li>
                ))}
              </ul>
              <button
                className={`button ${plan.recommended ? "button--gold" : "button--outline"} button--wide`}
                type="button"
                onClick={onReservation}
              >
                このプランで搭乗を申し込む
                <span aria-hidden="true">→</span>
              </button>
            </Reveal>
            );
          })}
        </div>
        <p className="plans__footnote">
          表示価格にはロケット燃料費・安全訓練費・帰還船回収費が含まれます。
        </p>
      </div>
    </section>
  );
}
