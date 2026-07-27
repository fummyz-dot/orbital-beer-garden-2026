import { campaigns } from "../data/content";
import { siteImages } from "../data/images";
import { ProtectedText } from "./ProtectedText";
import { Reveal } from "./Reveal";
import { ResponsiveImage } from "./ResponsiveImage";
import { SectionHeading } from "./SectionHeading";

type CampaignProps = {
  onReservation: () => void;
};

export function Campaign({ onReservation }: CampaignProps) {
  return (
    <section className="campaign section--dark" aria-labelledby="campaign-title">
      <div className="campaign__orb" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="CAMPAIGN / SPECIAL OFFERS"
            title="キャンペーン"
            titleId="campaign-title"
            description="この夏の打ち上げに向けた、3つの優待をご用意しました。"
            dark
            icon="alien"
            badge="期間限定"
          />
        </Reveal>
        <div className="campaign__grid">
          {campaigns.map((campaign, index) => (
            <Reveal
              as="article"
              className="campaign-card"
              key={campaign.title}
              delay={index * 90}
            >
              <p className="campaign-card__number">{campaign.number}</p>
              <div>
                <div className="campaign-card__meta">
                  <p className="campaign-card__label">
                    期間限定優待
                    <small aria-hidden="true">LIMITED OFFER</small>
                  </p>
                  <span className="ui-badge">{campaign.badge}</span>
                </div>
                <h3>
                  {campaign.title}
                  <small aria-hidden="true">{campaign.englishTitle}</small>
                </h3>
                {index === 2 && (
                  <div className="campaign-card__media">
                    <div className="campaign-card__media-fallback" aria-hidden="true">
                      <span />
                      <i />
                    </div>
                    <ResponsiveImage
                      {...siteImages.campaign.earthPhotoSession}
                      sizes="(max-width: 980px) calc(100vw - 88px), 33vw"
                    />
                  </div>
                )}
                <p>
                  <ProtectedText>{campaign.lead}</ProtectedText>
                </p>
                <strong>
                  <ProtectedText>{campaign.detail}</ProtectedText>
                </strong>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="campaign__cta">
          <div>
            <span aria-hidden="true">SEATS ARE LIMITED TO 24 PER FLIGHT</span>
            <p>各便24席。軌道上の席数には限りがあります。</p>
          </div>
          <button className="button button--gold" type="button" onClick={onReservation}>
            ご予約・空席確認
            <span aria-hidden="true">→</span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
