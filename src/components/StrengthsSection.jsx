import { BorderGlow } from "./BorderGlow.jsx";

export function StrengthsSection({ strengths, tags }) {
  return (
      <section className="strengths section-block" id="strengths">
        <div className="container section-head">
          <p className="section-kicker">Capabilities</p>
          <h2>个人优势</h2>
          <p>
            能够同时理解内容、生成、交付和团队协作，把 AI 视频制作中的不确定性拆成可执行流程。
          </p>
        </div>

        <div className="container strength-grid">
          {strengths.map((item) => {
            const Icon = item.icon;
            return (
              <BorderGlow
                className="glow-card-frame strength-glow"
                key={item.title}
                edgeSensitivity={26}
                glowRadius={34}
                glowIntensity={0.76}
                fillOpacity={0.18}
              >
                <article className="strength-card">
                <div className="icon-box">
                  <Icon size={24} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
              </BorderGlow>
            );
          })}
        </div>

        <div className="container tag-cloud" aria-label="技能标签">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>

  );
}