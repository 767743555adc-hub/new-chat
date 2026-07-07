import { Search } from "lucide-react";
import { useFloatingNav } from "../hooks/useFloatingNav";

export function NavBar({ navItems }) {
  const isFloating = useFloatingNav();

  return (
    <nav className={`nav container site-nav${isFloating ? " is-floating" : ""}`} aria-label="主导航">
      <a className="brand" href="#hero" aria-label="返回首页">
        <span className="brand-mark">CJ</span>
        <span>
          陈金龙
          <small>AIGC PORTFOLIO</small>
        </span>
      </a>
      <div className="nav-links">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
      <a className="nav-cta" href="#contact">
        <span>联系我</span>
        <Search size={17} />
      </a>
    </nav>
  );
}