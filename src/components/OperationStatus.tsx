import { statusItems } from "../data/content";
import { OrbitIcon } from "./OrbitIcon";
import { Reveal } from "./Reveal";

export function OperationStatus() {
  return (
    <section id="operation" className="operation section--dark">
      <div className="container">
        <Reveal className="operation__header">
          <div>
            <p className="section-label" aria-hidden="true">
              TODAY&apos;S FLIGHT STATUS
            </p>
            <h2>本日の運航状況</h2>
          </div>
          <div className="operation__ready">
            <span className="status-pulse" aria-hidden="true" />
            <OrbitIcon name="rocket" />
            <p>
              <span>運航状態</span>
              <strong>打ち上げ準備完了</strong>
              <small aria-hidden="true">LAUNCH READY</small>
            </p>
          </div>
          <p className="operation__message">
            打ち上げ準備は正常に進行しています。安全ホースも所定の位置です。
          </p>
        </Reveal>

        <div className="operation__metrics">
          {statusItems.map((item, index) => (
            <Reveal
              className="operation__metric"
              key={item.label}
              delay={index * 55}
            >
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <small aria-hidden="true">{item.english}</small>
              <i aria-hidden="true" />
            </Reveal>
          ))}
        </div>
        <p className="operation__update">
          <span>●</span> 最終更新 2026.07.23 / 12:00 JST
        </p>
      </div>
    </section>
  );
}
