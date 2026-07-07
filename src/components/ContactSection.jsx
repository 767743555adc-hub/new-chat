import { ArrowUpRight, Mail } from "lucide-react";
import { BorderGlow } from "./BorderGlow.jsx";

export function ContactSection() {
  return (
      <section className="contact-page" id="contact">
        <BorderGlow className="container glow-card-frame contact-glow" edgeSensitivity={20} glowRadius={50} glowIntensity={0.82} fillOpacity={0.2} animated>
        <div className="contact-inner">
          <p className="section-kicker">Contact</p>
          <h2>期待加入更成熟的 AIGC 视频生成与 AI 短剧制作团队。</h2>
          <p>
            期望岗位：AIGC 视频生成师 / AI 视频生成师 / AI 短剧制作 /
            AIGC 内容制作。
          </p>
          <div className="contact-actions">
            <a className="primary-btn" href="mailto:3499106910@qq.com">
              <Mail size={18} />
              3499106910@qq.com
            </a>
            <a className="ghost-btn" href="#hero">
              回到顶部
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="footer-note">
            <span>Chen Jinlong Portfolio</span>
            <span>AIGC Video Generator / AI Short Drama / Visual Delivery</span>
          </div>
        </div>
        </BorderGlow>
      </section>
  );
}