import { useState } from "react";
import { faqItems } from "../data/faq";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="faq section--light" aria-labelledby="faq-title">
      <div className="container faq__layout">
        <div className="faq__side">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ / QUESTIONS & ANSWERS"
              title="よくある質問"
              titleLines={["よくある", "質問"]}
              titleId="faq-title"
              icon="alien"
              badge="ご案内"
            />
          </Reveal>
          <p className="faq__description">
            <span>ご搭乗前によくお寄せいただく質問を</span>
            <span>まとめています。</span>
          </p>
          <Reveal className="faq__contact">
            <span>
              搭乗サポート窓口
              <small aria-hidden="true">MISSION SUPPORT DESK</small>
            </span>
            <p>その他のご質問は、事前説明会にて承ります。</p>
          </Reveal>
        </div>
        <Reveal className="faq__list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <article className={`faq-item${isOpen ? " faq-item--open" : ""}`} key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    aria-label={`${item.question}を${isOpen ? "閉じる" : "開く"}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="faq-item__q">Q</span>
                    <span>{item.question}</span>
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  className="faq-item__answer"
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                >
                  <div>
                    <span>A</span>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
