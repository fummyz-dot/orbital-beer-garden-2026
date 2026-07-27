import { navigation } from "../data/content";
import { Logo } from "./Logo";
import { OrbitIcon } from "./OrbitIcon";
import { ProtectedText } from "./ProtectedText";

type FooterProps = {
  onReservation: () => void;
};

export function Footer({ onReservation }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a href="#top" aria-label="ページ上部へ">
              <Logo />
            </a>
            <p>
              <span>空の先のビアガーデン</span>
              <span>
                <ProtectedText>地上400km・2026年夏季</ProtectedText>
              </span>
              <small aria-hidden="true">
                BEER GARDEN BEYOND THE SKY / EARTH ORBIT 400km
              </small>
            </p>
          </div>
          <nav className="site-footer__nav" aria-label="フッターナビゲーション">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <button type="button" onClick={onReservation}>
              ご予約・搭乗申込み
            </button>
          </nav>
          <div className="site-footer__social">
            <p>
              <OrbitIcon name="alien" />
              公式ミッション情報
              <small aria-hidden="true">FOLLOW THE MISSION</small>
            </p>
            <div>
              <a href="#top" aria-label="架空のInstagram">
                IG
              </a>
              <a href="#top" aria-label="架空のX">
                X
              </a>
              <a href="#top" aria-label="架空のYouTube">
                YT
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__company">
          <div>
            <span>
              運営（架空）
              <small aria-hidden="true">OPERATED BY</small>
            </span>
            <p>ORBITAL HOSPITALITY LAB.</p>
          </div>
          <nav aria-label="ポリシーナビゲーション">
            <a href="#information">利用規約</a>
            <a href="#information">プライバシーポリシー</a>
            <a href="#information">安全への取り組み</a>
          </nav>
        </div>

        <div className="site-footer__disclaimer">
          <span>
            架空サイトについて
            <small aria-hidden="true">FICTIONAL WEBSITE NOTICE</small>
          </span>
          <p>
            本サイトは、友人間のイベントを目的として制作された架空のWebサイトです。掲載されている施設、料金、運航情報、サービスおよび運営会社は実在しません。
          </p>
        </div>

        <div className="site-footer__bottom">
          <p>Copyright © 2026 ORBITAL HOSPITALITY LAB.</p>
          <a href="#top">ページ上部へ ↑</a>
        </div>
      </div>
    </footer>
  );
}
