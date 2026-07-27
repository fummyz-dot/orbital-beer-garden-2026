import { useEffect, useRef, useState } from "react";
import { navigation } from "../data/content";
import {
  DepartureCountdown,
  DepartureCountdownProvider,
} from "./DepartureCountdown";
import { Logo } from "./Logo";

type HeaderProps = {
  onReservation: () => void;
};

export function Header({ onReservation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const openReservation = () => {
    closeMenu();
    onReservation();
  };

  return (
    <DepartureCountdownProvider>
      <header
        className={`site-header${scrolled ? " site-header--scrolled" : ""}`}
      >
        <div className="site-header__primary">
          <a className="site-header__brand" href="#top" aria-label="ページ上部へ">
            <Logo />
          </a>

          <nav
            className="site-header__desktop-nav"
            aria-label="メインナビゲーション"
          >
            <DepartureCountdown variant="header" />
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <button
              className="button button--header"
              type="button"
              onClick={onReservation}
            >
              ご予約
            </button>
          </nav>

          <button
            ref={menuButtonRef}
            className={`menu-toggle${menuOpen ? " menu-toggle--open" : ""}`}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>

        <div className="site-header__mobile-countdown">
          <DepartureCountdown variant="mobile" />
        </div>

        <div
          id="mobile-menu"
          className={`mobile-menu${menuOpen ? " mobile-menu--open" : ""}`}
          aria-hidden={!menuOpen}
        >
          <nav aria-label="モバイルナビゲーション">
            <p className="mobile-menu__index">
              サイト内メニュー
              <span aria-hidden="true">NAVIGATION / OBG 2026</span>
            </p>
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
            <button
              className="button button--gold button--wide"
              type="button"
              onClick={openReservation}
              tabIndex={menuOpen ? 0 : -1}
            >
              ご予約・搭乗申込み
            </button>
          </nav>
        </div>
      </header>
    </DepartureCountdownProvider>
  );
}
