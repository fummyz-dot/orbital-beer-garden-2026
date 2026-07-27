import { newsItems } from "../data/news";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function News() {
  return (
    <section className="news section--light" aria-labelledby="news-title">
      <div className="container news__layout">
        <Reveal>
          <SectionHeading
            eyebrow="NEWS / LATEST UPDATES"
            title="最新のお知らせ"
            titleLines={["最新の", "お知らせ"]}
            titleId="news-title"
            icon="rocket"
            badge="運航記録"
          />
        </Reveal>
        <Reveal className="news__list">
          {newsItems.map((item) => (
            <a className="news__item" href="#information" key={item.date}>
              <time dateTime={item.date.replaceAll(".", "-")}>{item.date}</time>
              <span>{item.title}</span>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
