import {
  drinkItems,
  foodItems,
  signatureMenuItems,
  type SignatureMenuItem,
} from "../data/menu";
import { siteImages, type SiteImage } from "../data/images";
import { ProtectedText } from "./ProtectedText";
import { Reveal } from "./Reveal";
import { ResponsiveImage } from "./ResponsiveImage";
import { SectionHeading } from "./SectionHeading";

const signatureMenuImages: Record<SignatureMenuItem["id"], SiteImage> = {
  caprese: siteImages.food.signatureCaprese,
  sausage: siteImages.food.signatureSausage,
  lager: siteImages.food.signatureLager,
  stout: siteImages.food.signatureStout,
};

function MenuList({
  title,
  englishTitle,
  subtitle,
  items,
}: {
  title: string;
  englishTitle: string;
  subtitle: string;
  items: Array<string | { name: string; english: string }>;
}) {
  return (
    <div className="menu-panel">
      <div className="menu-panel__heading">
        <div>
          <p aria-hidden="true">{englishTitle}</p>
          <h3>{title}</h3>
        </div>
        <small className="nowrap">
          <ProtectedText>{subtitle}</ProtectedText>
        </small>
      </div>
      <ul>
        {items.map((item, index) => {
          const name = typeof item === "string" ? item : item.name;
          return (
            <li key={name}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>
                {name}
              </strong>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FoodMedia({
  type,
  image,
}: {
  type: "food" | "drink";
  label: string;
  image: SiteImage;
}) {
  return (
    <div className={`food-drink__visual food-drink__visual--${type}`}>
      <div className="food-drink__fallback" aria-hidden="true">
        {type === "food" ? (
          <div className="food-drink__dish">
            <span />
            <span />
            <span />
            <span />
          </div>
        ) : (
          <div className="food-drink__draft">
            <span />
            <i />
          </div>
        )}
      </div>
      <ResponsiveImage
        {...image}
        sizes="(max-width: 767px) calc(100vw - 44px), 50vw"
      />
    </div>
  );
}

export function FoodDrink() {
  return (
    <section
      id="food-drink"
      className="food-drink section--light"
      aria-labelledby="food-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="FOOD & DRINK / ORBITAL GASTRONOMY"
            title="料理・ドリンク"
            titleId="food-title"
            description="軌道上でも、香り、温度、食感を妥協しない。無重力環境のためのフルコースです。"
          />
        </Reveal>

        <div className="food-drink__media-grid">
          <Reveal>
            <FoodMedia
              type="food"
              label="EARTH TO TABLE"
              image={siteImages.food.bbq}
            />
          </Reveal>
          <Reveal delay={90}>
            <FoodMedia
              type="drink"
              label="ORBITAL DRAFT BEER"
              image={siteImages.food.draftBeer}
            />
          </Reveal>
        </div>

        <Reveal as="article" className="drink-story">
          <header className="drink-story__heading">
            <p aria-hidden="true">ORBITAL DRAFT BEER</p>
            <h3>
              <span className="drink-story__title-line">
                宇宙で飲む、
              </span>
              <span className="drink-story__title-line">
                最高の生ビール。
              </span>
            </h3>
          </header>
          <div className="drink-story__lead">
            <p>
              <ProtectedText>
                地上400kmでも、最初の一杯は、やはり生ビールです。
              </ProtectedText>
            </p>
            <p>
              宇宙人マーク入りの専用ジョッキに、銀河の渦をイメージしたきめ細かな泡。
            </p>
            <p>
              青い地球を眺めながら、地上と変わらない安心感と、<br />
              地上では味わえない一杯をお楽しみください。
            </p>
          </div>
          <aside className="drink-story__note">
            <p>
              このジョッキは、軌道上での視認性と乾杯時の識別性を高めるため、
              宇宙人マークを正式採用しています。
            </p>
            <p>なお、異星系企業との資本関係は現在確認されていません。</p>
          </aside>
          <ul className="drink-story__cautions" aria-label="生ビールに関する注意事項">
            <li>※泡の銀河模様には個体差があります</li>
            <li>※宇宙人マークによる味覚への影響は確認されていません</li>
            <li>※ジョッキは記念品に含まれません</li>
            <li>※宇宙人のお客様には別規格の容器をご用意します</li>
            <li>※飲み過ぎた場合も、地球は回り続けます</li>
          </ul>
        </Reveal>

        <section
          className="signature-menu"
          aria-labelledby="signature-menu-title"
        >
          <Reveal as="header" className="signature-menu__heading">
            <p aria-hidden="true">
              SIGNATURE MENU / ORBITAL SPECIALTIES
            </p>
            <h3 id="signature-menu-title">
              宇宙でしか成立しない、4つの名物。
            </h3>
            <p>
              料理は浮き、煙は周回し、ビールは重力まで味方につけます。
            </p>
          </Reveal>
          <div className="signature-menu__grid">
            {signatureMenuItems.map((item, index) => (
              <Reveal
                as="article"
                className="signature-menu-card"
                delay={index * 70}
                key={item.id}
              >
                <div className="signature-menu-card__media">
                  <ResponsiveImage
                    {...signatureMenuImages[item.id]}
                    className="signature-menu-card__image"
                    sizes="(max-width: 767px) calc(100vw - 44px), 42vw"
                  />
                </div>
                <div className="signature-menu-card__body">
                  <p className="signature-menu-card__english">
                    {item.english}
                  </p>
                  <h4>
                    <ProtectedText>{item.name}</ProtectedText>
                  </h4>
                  <p className="signature-menu-card__description">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="food-drink__grid">
          <Reveal>
            <MenuList
              title="コース料理"
              englishTitle="FOOD"
              subtitle="コース内容"
              items={foodItems}
            />
          </Reveal>
          <Reveal delay={100}>
            <MenuList
              title="飲み放題ドリンク"
              englishTitle="DRINK / ORBITAL FREE FLOW"
              subtitle="90分間"
              items={drinkItems}
            />
          </Reveal>
        </div>
        <Reveal className="food-drink__note">
          <span className="food-drink__glass" aria-hidden="true" />
          <p>
            すべてのドリンクは、船外活動対応の専用加圧ジョッキで提供されます。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
