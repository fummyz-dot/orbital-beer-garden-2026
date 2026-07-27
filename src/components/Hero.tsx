import { siteImages } from "../data/images";
import { ProtectedText } from "./ProtectedText";
import { ResponsiveImage } from "./ResponsiveImage";

type HeroProps = {
  onReservation: () => void;
};

export function Hero({ onReservation }: HeroProps) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__space" aria-hidden="true">
        <div className="star-field star-field--one" />
        <div className="star-field star-field--two" />
        <div className="hero__orbit hero__orbit--one" />
        <div className="hero__orbit hero__orbit--two" />
        <div className="earth">
          <span className="earth__cloud earth__cloud--one" />
          <span className="earth__cloud earth__cloud--two" />
          <span className="earth__land earth__land--one" />
          <span className="earth__land earth__land--two" />
          <span className="earth__atmosphere" />
        </div>
        <div className="station">
          <div className="station__solar station__solar--left" />
          <div className="station__solar station__solar--right" />
          <div className="station__core">
            <span />
            <span />
            <span />
          </div>
          <div className="station__terrace">
            <i />
            <i />
            <i />
            <b />
            <b />
            <b />
          </div>
        </div>
      </div>
      <ResponsiveImage
        {...siteImages.hero}
        className="hero__media"
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
      />

      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__content container">
        <div className="hero__copy">
          <p className="hero__kicker nowrap">ORBITAL BEER GARDEN 2026</p>
          <h1 id="hero-title">
            <span>ビアガーデンも、</span>
            <span>
              <em>ついに宇宙へ。</em>
            </span>
          </h1>
          <p className="hero__lead">
            <span>
              専用ロケットで<span className="nowrap">地上400km</span>。
            </span>
            <span>地球を眺めて、生ビールとBBQ。</span>
          </p>
          <p className="hero__humor">
            <ProtectedText>
              本日は、異星系のお客様もご来店中です。
            </ProtectedText>
          </p>
          <div className="hero__actions">
            <a className="button button--gold" href="#plan">
              体験プランを見る
              <span aria-hidden="true">↘</span>
            </a>
            <button
              className="button button--glass"
              type="button"
              onClick={onReservation}
            >
              空席・運航状況を確認する
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="hero__meta" aria-label="開催概要">
          <p>
            <span>
              開催期間
              <small className="english-caption" aria-hidden="true">
                SEASON
              </small>
            </span>
            <strong className="hero__meta-value nowrap">
              2026年 夏季限定
            </strong>
          </p>
          <p>
            <span>
              開催条件
              <small className="english-caption" aria-hidden="true">
                CONDITIONS
              </small>
            </span>
            <strong className="hero__meta-value nowrap">
              地上400km・完全予約制
            </strong>
          </p>
          <p className="hero__price">
            <span>
              料金
              <small className="english-caption" aria-hidden="true">
                FARE / PER PERSON
              </small>
            </span>
            <strong className="hero__price-value nowrap">
              <small>お一人様</small>
              <b>8,000,000</b>
              <small>円（税込）から</small>
            </strong>
          </p>
        </div>
      </div>

      <a className="hero__scroll" href="#operation" aria-label="次のセクションへ">
        <span>続きを見る</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
