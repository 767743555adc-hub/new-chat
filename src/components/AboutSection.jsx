import { Mail, MapPin } from "lucide-react";
import { BorderGlow } from "./BorderGlow.jsx";

export function AboutSection({ metrics, experiences }) {
  return (
      <section className="about section-block" id="about">
        <div className="container two-column">
          <BorderGlow className="glow-card-frame portrait-glow" edgeSensitivity={24} glowRadius={42} glowIntensity={0.72} fillOpacity={0.18} animated>
            <div className="portrait-panel">
            <div className="portrait portrait-photo-frame">
              <img
                className="portrait-photo"
                src="/media/profile-photo.jpg"
                alt="陈金龙个人照片"
              />
              <div className="portrait-grid" />
              <div className="portrait-photo-mark">
                <span>CHEN JINLONG</span>
                <strong>AIGC VIDEO GENERATOR</strong>
              </div>
            </div>
            <div className="contact-strip">
              <span>
                <MapPin size={16} />
                厦门湖里区
              </span>
              <span>
                <Mail size={16} />
                3499106910@qq.com
              </span>
            </div>
            </div>
          </BorderGlow>

          <div className="about-content">
            <p className="section-kicker">Profile</p>
            <h2>专注 AI 视频生成与短剧交付。</h2>
            <p>
              我是陈金龙，求职方向为 AIGC 视频生成师，兼具 AI 短剧制作、真人短剧 AI
              复刻、项目协作与商业试稿交付经验。曾担任 AIGC 项目组组长，负责项目制作统筹、
              组员任务分配、新人培训、项目进度管理及商业试稿交付。
            </p>
            <p>
              熟悉从剧本内容到视频成片的完整制作流程，能够独立完成剧本拆解、
              角色 / 场景 / 道具资产提取、分镜规划、提示词设计、视频生成、
              画面一致性优化、基础剪辑与交付。
            </p>
            <div className="metrics">
              {metrics.map((metric) => (
                <BorderGlow
                  className="glow-card-frame metric-glow"
                  key={metric.label}
                  edgeSensitivity={26}
                  glowRadius={30}
                  glowIntensity={0.72}
                  fillOpacity={0.18}
                >
                  <div className="metric">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
                </BorderGlow>
              ))}
            </div>
          </div>
        </div>

        <div className="container timeline">
          {experiences.map((item) => (
            <BorderGlow
              className="glow-card-frame timeline-glow"
              key={item.company}
              edgeSensitivity={22}
              glowRadius={36}
              glowIntensity={0.78}
              fillOpacity={0.2}
            >
              <article className="timeline-item">
              <div>
                <span>{item.period}</span>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </div>
              <p>{item.detail}</p>
            </article>
            </BorderGlow>
          ))}
        </div>
      </section>

  );
}