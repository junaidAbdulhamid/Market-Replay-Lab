import { MarketDataBreadcrumb, MarketDataLinks } from "./market-data-markup";
import type { ChangeEvent, ReactNode } from "react";
import { workspaceNavigation, executionNavigation, overviewNavigation } from "../../src/data/shell";
import type { PaletteItem, ResearchPage, shellContext, shellStatus } from "../../src/data/shell";

const shellIntelligenceNavigation = {
  title: "Intelligence",
  pages: [
    { href: "/ml-research", label: "ML Research", shortcut: "G M", active: true },
    { href: "/ai-research", label: "AI Research", shortcut: "G I", active: false },
  ],
};

export function TopBar({ engine, modeSwitch, openPal, research = false, currentBreadcrumb }: { engine?: boolean; modeSwitch?: ReactNode; openPal: () => void; research?: boolean; currentBreadcrumb?: ReactNode }) {
  return <div className={"top-wrap"} style={{"display": "contents"}}>
    <header className={"top"}>
      <div className={"logo"}>
        <svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M2.5 15H9.5"} stroke={"#E5E7EB"} strokeWidth={"2"} />
          <path d={"M9.5 15H21.5"} stroke={"#626B78"} strokeWidth={"2"} />
          <path d={"M9.5 15 13.5 7.5H21.5"} stroke={"#6B9EFF"} strokeWidth={"2"} />
          <circle cx={"9.5"} cy={"15"} r={"2"} fill={"#0C0E12"} stroke={"#E5E7EB"} strokeWidth={"1.6"} />
        </svg>
      </div>
      <span className={"brand"}>
        {"Market Replay Lab "}
        {!engine && <span>{"/ lab-01"}</span>}
      </span>
      <i className={"vsep"} />
      {currentBreadcrumb ?? (research ? <MarketDataBreadcrumb /> : (
      <div className={"crumb"}>
        <span>{"Overview"}</span>
        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"m9 6 6 6-6 6"} />
        </svg>
        <b>{"Workspace Overview"}</b>
      </div>
      ))}
      <span className={"sp"} />
      {modeSwitch}
      {!engine && <a className={"exp"} href={"/experiments"} title={"Active experiment pair"}>
        <i className={"ab a"}>{"A"}</i>
        <span className={"mono"}>{"run_0a41"}</span>
        <i className={"vs"}>{"↔"}</i>
        <i className={"ab b"}>{"B"}</i>
        <span className={"mono"}>{"run_0a42"}</span>
        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"m6 9 6 6 6-6"} />
        </svg>
      </a>}
      <button className={"search"} onClick={openPal} aria-label={"Open command palette"}>
        <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <circle cx={"11"} cy={"11"} r={"6"} />
          <path d={"m20 20-4.2-4.2"} />
        </svg>
        <span>{"Search or jump to…"}</span>
        <span className={"kbd"}>{"⌘K"}</span>
      </button>
      {!engine && <span className={"feed"}>
        <i className={"dot g"} />
        {"feed ok"}
      </span>}
      <span className={"paper"} title={"No real-money trading. Simulated fills only."}>
        <i className={"dot y"} />
        {"PAPER MODE"}
      </span>
      <span style={{"width": "10px"}} />
      <button className={"ib"} title={"Notifications"} aria-label={"Notifications"}>
        <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4"} />
        </svg>
      </button>
      <a className={"ib"} href={"/settings"} title={"Settings"} aria-label={"Settings"}>
        <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M4 7h10M18 7h2M4 17h2M10 17h10"} />
          <circle cx={"16"} cy={"7"} r={"2"} />
          <circle cx={"8"} cy={"17"} r={"2"} />
        </svg>
      </a>
      {!engine && <span className={"av"}>{"JA"}</span>}
    </header>
  </div>;
}

export function WorkspaceRail({ toggleNav, research = false, execution = false, account = false, intelligence = false }: { toggleNav: () => void; research?: boolean; execution?: boolean; account?: boolean; intelligence?: boolean }) {
  return <nav className={"rail"} aria-label={"Workspaces"}>
    <a className={research || execution || account ? "ri " : "ri on"} href={"/"} title={"Overview  ·  ⌥1"} aria-label={"Overview"}>
      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <rect x={"3"} y={"3"} width={"7"} height={"7"} rx={"1"} />
        <rect x={"14"} y={"3"} width={"7"} height={"4"} rx={"1"} />
        <rect x={"14"} y={"10"} width={"7"} height={"11"} rx={"1"} />
        <rect x={"3"} y={"13"} width={"7"} height={"8"} rx={"1"} />
      </svg>
    </a>
    <a className={research && !intelligence ? "ri on" : "ri "} href={"/market-data"} title={"Research  ·  ⌥2"} aria-label={"Research"}>
      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <path d={"M9 3h6M10 3v6l-5.2 9.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 9V3"} />
        <path d={"M7.5 15h9"} />
      </svg>
    </a>
    <a className={execution ? "ri on" : "ri "} href={"/replay"} title={"Execution  ·  ⌥3"} aria-label={"Execution"}>
      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <path d={"M13 2 4 14h7l-1 8 9-12h-7z"} />
      </svg>
    </a>
    <a className={account ? "ri on" : "ri "} href={"/portfolio"} title={"Account  ·  ⌥4"} aria-label={"Account"}>
      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <rect x={"3"} y={"7"} width={"18"} height={"13"} rx={"2"} />
        <path d={"M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 13h18"} />
      </svg>
    </a>
    <a className={intelligence ? "ri on" : "ri "} href={"/ml-research"} title={"Intelligence  ·  ⌥5"} aria-label={"Intelligence"}>
      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <rect x={"7"} y={"7"} width={"10"} height={"10"} rx={"1.5"} />
        <path d={"M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"} />
      </svg>
    </a>
    <a className={"ri "} href={"/system-health"} title={"Infrastructure  ·  ⌥6"} aria-label={"Infrastructure"}>
      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <path d={"M3 12h4l3-8 4 16 3-8h4"} />
      </svg>
    </a>
    <span style={{"flex": "1"}} />
    <button className={"ri"} onClick={toggleNav} title={"Toggle navigation panel  ·  ⌘B"} aria-label={"Toggle navigation panel"}>
      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
        <path d={"M9 4v16"} />
      </svg>
    </button>
    <a className={"ri "} href={"/settings"} title={"Settings  ·  ⌘,"} aria-label={"Settings"}>
      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <path d={"M4 7h10M18 7h2M4 17h2M10 17h10"} />
        <circle cx={"16"} cy={"7"} r={"2"} />
        <circle cx={"8"} cy={"17"} r={"2"} />
      </svg>
    </a>
  </nav>;
}

export function ContextPanel({ toggleNav, research = false, intelligence = false, execution, account, active = "market-data", data }: { toggleNav: () => void; research?: boolean; intelligence?: boolean; account?: "risk" | "portfolio"; execution?: "replay" | "exchange" | "orders"; active?: ResearchPage; data: typeof shellContext }) {
  return <aside className={"ctx"}>
    <div className={"ctxh"}>
      <span>{intelligence ? shellIntelligenceNavigation.title : account ? workspaceNavigation[3].name : research ? data.title.research : execution ? data.title.execution : data.title.overview}</span>
      <button className={"ib"} style={{"width": "22px", "height": "22px"}} onClick={toggleNav} title={"Collapse panel"} aria-label={"Collapse navigation panel"}>
        <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"m9 6 6 6-6 6"} />
        </svg>
      </button>
    </div>
    {intelligence ? shellIntelligenceNavigation.pages.map(item => <a key={item.href} href={item.href} className={item.href === "/" + active ? "ni on" : "ni "}><span>{item.label}</span><span className="kbd">{item.shortcut}</span></a>) : research ? <MarketDataLinks active={active} /> : execution || account ? (account ? workspaceNavigation[3].pages : executionNavigation).map(item => (
      <a key={item.href} href={item.href} className={item.href === `/${execution ?? account}` ? "ni on" : "ni "}>
        <span>{item.label}</span><span className="kbd">{item.shortcut}</span>
      </a>
    )) : (
    overviewNavigation.map(item => (
      <a key={item.href} className="ni on" href={item.href}>
        <span>{item.label}</span>
        <span className="kbd">{item.shortcut}</span>
      </a>
    ))
    )}
    <div className={"ctxs"}>{data.carriedLabel}</div>
    <div className={"cc"}>
      <div>
        <i className={"ab a"}>{data.carried.reference.badge}</i>
        <span className={"mono"}>{data.carried.reference.id}</span>
        <span className={"mut"}>{data.carried.reference.latency}</span>
      </div>
      <div>
        <i className={"ab b"}>{data.carried.comparison.badge}</i>
        <span className={"mono"}>{data.carried.comparison.id}</span>
        <span className={"mut"}>{data.carried.comparison.latency}</span>
      </div>
      <div>
        <span className={"mut"} style={{"width": "14px", "textAlign": "center"}}>{"◆"}</span>
        <span className={"mono"}>{data.carried.instrument.symbol}</span>
        <span className={"mut"}>{data.carried.instrument.dataset}</span>
      </div>
      <div>
        <span className={"mut"} style={{"width": "14px", "textAlign": "center"}}>{"◷"}</span>
        <span className={"mono"}>{data.carried.time}</span>
      </div>
    </div>
    <div className={"ctxs"}>{data.pinnedLabel}</div>
    <div className={"cc"}>
      {data.pinned.map(item => <a key={item.href} href={item.href} className="sec">{item.label}</a>)}
    </div>
    <div style={{"flex": "1"}} />
    <div style={{"padding": "8px 12px", "borderTop": "1px solid #282D35", "fontSize": "11px", "color": "#7A8391"}}>{data.disclaimer}</div>
  </aside>;
}

export function OverviewPanels() {
  return <main className={"main"}>
    <div className={"bar"}>
      <span className={"ttl"}>{"Workspace Overview"}</span>
      <span className={"sp"} />
      <span className={"xs mut"}>{"Last activity 14:32:07 sim · 2 min ago"}</span>
      <span style={{"width": "8px"}} />
      <a className={"btn"} href={"/strategy-studio"}>
        <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M12 5v14M5 12h14"} />
        </svg>
        {"New Strategy"}
      </a>
      <a className={"btn"} href={"/paper-trading"}>
        <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M7 5v14l11-7z"} />
        </svg>
        {"Start Paper Trading"}
      </a>
      <a className={"btn pri"} href={"/backtesting"}>
        <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M12 5v14M5 12h14"} />
        </svg>
        {"New Backtest"}
      </a>
    </div>
    <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "1fr 322px"}}>
      <div className={"g1"} style={{"gridTemplateRows": "238px 1fr 150px"}}>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{"Portfolio equity"}</span>
            <span className={"mt"}>{"USD · simulated"}</span>
            <span className={"sp"} />
            <span className={"xs sec"}>
              <i className={"dot b"} />
              {" Paper portfolio"}
            </span>
            <span className={"xs mut"} style={{"marginLeft": "6px"}}>{"- - SPY"}</span>
            <span style={{"width": "6px"}} />
            <span className={"chip "}>{"1D"}</span>
            <span className={"chip "}>{"1W"}</span>
            <span className={"chip "}>{"1M"}</span>
            <span className={"chip on"}>{"3M"}</span>
            <span className={"chip "}>{"ALL"}</span>
          </div>
          <div className={"pb"} style={{}}>
            <div className={"chart"} style={{"height": "100%"}}>
              <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.8211013559052552 - 6px)"}}>{"1.05M"}</span>
              <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.6089161580587694 - 6px)"}}>{"1.15M"}</span>
              <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.3967309602122837 - 6px)"}}>{"1.25M"}</span>
              <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.1845457623657979 - 6px)"}}>{"1.35M"}</span>
              <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{"Jan"}</span>
              <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.2)", "transform": "translateX(-50%)"}}>{"Mar"}</span>
              <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.4)", "transform": "translateX(-50%)"}}>{"May"}</span>
              <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.6)", "transform": "translateX(-50%)"}}>{"Jul"}</span>
              <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.8)", "transform": "translateX(-50%)"}}>{"Sep"}</span>
              <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{"Nov"}</span>
              <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                  <line x1={"0"} x2={"1000"} y1={"75.0"} y2={"75.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                  <line x1={"0"} x2={"1000"} y1={"150.0"} y2={"150.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                  <line x1={"0"} x2={"1000"} y1={"225.0"} y2={"225.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                  <line y1={"0"} y2={"300"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                  <line y1={"0"} y2={"300"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                  <line y1={"0"} y2={"300"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                  <line y1={"0"} y2={"300"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                  <path d={"M0.0,282.0 L4.2,281.1 L8.4,281.7 L12.6,282.8 L16.7,279.8 L20.9,279.3 L25.1,279.9 L29.3,274.5 L33.5,275.6 L37.7,279.0 L41.8,282.7 L46.0,283.9 L50.2,281.8 L54.4,279.1 L58.6,275.6 L62.8,270.0 L66.9,264.8 L71.1,262.6 L75.3,258.3 L79.5,256.0 L83.7,257.3 L87.9,254.5 L92.1,253.9 L96.2,254.1 L100.4,247.7 L104.6,245.0 L108.8,246.0 L113.0,245.8 L117.2,238.3 L121.3,238.6 L125.5,235.9 L129.7,233.6 L133.9,231.5 L138.1,229.3 L142.3,230.3 L146.4,231.3 L150.6,231.4 L154.8,232.1 L159.0,229.1 L163.2,223.8 L167.4,226.2 L171.5,224.0 L175.7,226.7 L179.9,228.4 L184.1,228.7 L188.3,227.9 L192.5,228.8 L196.7,236.5 L200.8,231.8 L205.0,232.2 L209.2,233.7 L213.4,231.2 L217.6,232.6 L221.8,236.6 L225.9,234.6 L230.1,232.9 L234.3,235.0 L238.5,232.0 L242.7,230.4 L246.9,233.5 L251.0,227.6 L255.2,226.3 L259.4,229.4 L263.6,227.6 L267.8,226.7 L272.0,223.2 L276.2,227.0 L280.3,223.3 L284.5,219.9 L288.7,217.3 L292.9,214.9 L297.1,210.2 L301.3,207.4 L305.4,206.6 L309.6,208.8 L313.8,204.8 L318.0,201.1 L322.2,199.7 L326.4,198.8 L330.5,195.9 L334.7,203.7 L338.9,202.2 L343.1,209.9 L347.3,208.7 L351.5,204.8 L355.6,198.2 L359.8,199.3 L364.0,197.5 L368.2,197.3 L372.4,204.1 L376.6,201.3 L380.8,200.9 L384.9,200.2 L389.1,202.8 L393.3,202.5 L397.5,201.8 L401.7,197.2 L405.9,195.8 L410.0,183.9 L414.2,184.8 L418.4,185.3 L422.6,185.0 L426.8,187.3 L431.0,181.8 L435.1,179.2 L439.3,183.0 L443.5,182.2 L447.7,177.9 L451.9,182.2 L456.1,181.3 L460.3,181.6 L464.4,173.3 L468.6,171.5 L472.8,172.4 L477.0,173.9 L481.2,167.0 L485.4,168.1 L489.5,159.9 L493.7,164.8 L497.9,165.0 L502.1,165.4 L506.3,167.3 L510.5,167.6 L514.6,164.8 L518.8,166.6 L523.0,171.0 L527.2,166.0 L531.4,160.5 L535.6,162.4 L539.7,160.9 L543.9,169.3 L548.1,165.3 L552.3,169.4 L556.5,170.8 L560.7,163.0 L564.9,166.9 L569.0,166.4 L573.2,169.6 L577.4,175.4 L581.6,178.9 L585.8,177.5 L590.0,181.5 L594.1,183.0 L598.3,180.1 L602.5,180.2 L606.7,184.1 L610.9,178.7 L615.1,177.9 L619.2,172.7 L623.4,175.8 L627.6,169.6 L631.8,173.8 L636.0,179.2 L640.2,180.2 L644.4,181.0 L648.5,179.7 L652.7,181.1 L656.9,178.5 L661.1,173.6 L665.3,175.4 L669.5,179.5 L673.6,180.4 L677.8,177.3 L682.0,174.1 L686.2,174.8 L690.4,177.7 L694.6,177.3 L698.7,173.6 L702.9,175.6 L707.1,170.7 L711.3,169.5 L715.5,168.1 L719.7,169.8 L723.8,164.7 L728.0,164.1 L732.2,168.7 L736.4,165.5 L740.6,166.5 L744.8,162.4 L749.0,161.3 L753.1,163.0 L757.3,162.0 L761.5,163.2 L765.7,165.6 L769.9,165.1 L774.1,161.8 L778.2,161.1 L782.4,160.9 L786.6,162.4 L790.8,160.0 L795.0,158.6 L799.2,154.8 L803.3,153.1 L807.5,145.3 L811.7,150.3 L815.9,150.0 L820.1,147.7 L824.3,144.1 L828.5,149.1 L832.6,152.9 L836.8,152.6 L841.0,148.4 L845.2,144.2 L849.4,149.0 L853.6,148.1 L857.7,143.6 L861.9,143.0 L866.1,146.2 L870.3,148.2 L874.5,152.4 L878.7,147.8 L882.8,148.3 L887.0,149.3 L891.2,151.9 L895.4,152.0 L899.6,154.7 L903.8,157.6 L907.9,157.3 L912.1,157.6 L916.3,155.6 L920.5,154.6 L924.7,150.1 L928.9,149.8 L933.1,148.4 L937.2,147.2 L941.4,149.6 L945.6,145.0 L949.8,146.5 L954.0,151.6 L958.2,146.8 L962.3,144.1 L966.5,145.6 L970.7,141.8 L974.9,138.0 L979.1,135.0 L983.3,138.7 L987.4,137.6 L991.6,140.8 L995.8,142.5 L1000.0,144.1"} fill={"none"} stroke={"#7A8391"} strokeWidth={"1"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} stroke-dasharray={"4 3"} />
                  <path d={"M0.0,281.5 L4.2,279.7 L8.4,276.0 L12.6,277.0 L16.7,280.7 L20.9,280.3 L25.1,278.3 L29.3,274.2 L33.5,277.5 L37.7,281.1 L41.8,278.3 L46.0,276.2 L50.2,270.7 L54.4,267.0 L58.6,266.7 L62.8,267.0 L66.9,258.1 L71.1,258.5 L75.3,260.4 L79.5,263.6 L83.7,262.7 L87.9,261.6 L92.1,262.2 L96.2,261.8 L100.4,260.3 L104.6,257.4 L108.8,253.2 L113.0,252.0 L117.2,257.3 L121.3,254.4 L125.5,258.5 L129.7,258.5 L133.9,262.7 L138.1,262.1 L142.3,264.1 L146.4,262.8 L150.6,251.4 L154.8,251.0 L159.0,247.6 L163.2,251.4 L167.4,251.8 L171.5,249.0 L175.7,248.7 L179.9,246.9 L184.1,245.9 L188.3,248.7 L192.5,246.2 L196.7,248.3 L200.8,241.5 L205.0,242.6 L209.2,239.7 L213.4,239.0 L217.6,235.2 L221.8,236.7 L225.9,232.7 L230.1,232.5 L234.3,227.5 L238.5,224.8 L242.7,223.7 L246.9,225.7 L251.0,222.5 L255.2,220.2 L259.4,213.9 L263.6,214.6 L267.8,212.0 L272.0,209.6 L276.2,208.0 L280.3,206.6 L284.5,205.3 L288.7,206.8 L292.9,209.8 L297.1,210.5 L301.3,207.8 L305.4,201.8 L309.6,197.7 L313.8,193.3 L318.0,189.8 L322.2,186.7 L326.4,185.3 L330.5,181.9 L334.7,174.7 L338.9,175.2 L343.1,177.1 L347.3,169.3 L351.5,167.7 L355.6,163.4 L359.8,159.4 L364.0,163.0 L368.2,153.2 L372.4,145.8 L376.6,144.4 L380.8,140.8 L384.9,139.6 L389.1,142.3 L393.3,142.1 L397.5,139.9 L401.7,134.9 L405.9,131.4 L410.0,130.5 L414.2,124.5 L418.4,126.8 L422.6,122.9 L426.8,117.8 L431.0,118.3 L435.1,124.7 L439.3,127.6 L443.5,125.9 L447.7,123.1 L451.9,116.3 L456.1,119.6 L460.3,118.9 L464.4,115.6 L468.6,115.5 L472.8,124.2 L477.0,120.3 L481.2,110.4 L485.4,105.7 L489.5,108.6 L493.7,109.6 L497.9,108.0 L502.1,97.2 L506.3,93.9 L510.5,92.7 L514.6,85.6 L518.8,85.2 L523.0,76.7 L527.2,78.8 L531.4,80.1 L535.6,76.3 L539.7,69.6 L543.9,66.0 L548.1,64.0 L552.3,71.0 L556.5,73.2 L560.7,75.0 L564.9,76.5 L569.0,73.3 L573.2,74.0 L577.4,69.9 L581.6,68.8 L585.8,69.4 L590.0,68.2 L594.1,65.6 L598.3,61.2 L602.5,62.5 L606.7,62.7 L610.9,67.7 L615.1,60.2 L619.2,53.2 L623.4,53.2 L627.6,54.5 L631.8,59.0 L636.0,57.5 L640.2,55.9 L644.4,45.7 L648.5,43.9 L652.7,46.5 L656.9,56.3 L661.1,49.5 L665.3,47.9 L669.5,54.1 L673.6,52.5 L677.8,58.7 L682.0,43.0 L686.2,37.4 L690.4,34.1 L694.6,34.1 L698.7,42.7 L702.9,42.4 L707.1,48.4 L711.3,45.1 L715.5,53.6 L719.7,56.7 L723.8,50.7 L728.0,42.8 L732.2,47.2 L736.4,53.1 L740.6,48.5 L744.8,44.0 L749.0,47.6 L753.1,49.8 L757.3,52.0 L761.5,56.4 L765.7,58.5 L769.9,52.4 L774.1,48.6 L778.2,39.0 L782.4,38.5 L786.6,38.3 L790.8,41.9 L795.0,41.6 L799.2,46.6 L803.3,53.5 L807.5,49.7 L811.7,42.7 L815.9,38.3 L820.1,31.7 L824.3,29.7 L828.5,32.1 L832.6,31.0 L836.8,31.8 L841.0,35.9 L845.2,42.6 L849.4,48.2 L853.6,47.5 L857.7,46.1 L861.9,47.3 L866.1,40.4 L870.3,38.8 L874.5,35.4 L878.7,29.3 L882.8,32.1 L887.0,40.0 L891.2,36.0 L895.4,38.2 L899.6,31.7 L903.8,29.4 L907.9,24.1 L912.1,19.9 L916.3,28.4 L920.5,24.4 L924.7,26.6 L928.9,29.2 L933.1,30.3 L937.2,26.1 L941.4,21.4 L945.6,16.1 L949.8,22.7 L954.0,24.6 L958.2,34.3 L962.3,34.0 L966.5,30.5 L970.7,33.1 L974.9,31.3 L979.1,29.4 L983.3,24.2 L987.4,27.0 L991.6,29.9 L995.8,32.5 L1000.0,24.0"} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1.6"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                </svg>
              </div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{"Recent experiments"}</span>
            <span className={"mt"}>{"8 of 214"}</span>
            <span className={"sp"} />
            <a className={"btn sm gh"} href={"/experiments"}>{"Compare runs"}</a>
            <a className={"btn sm gh"} href={"/backtesting"}>{"View all"}</a>
          </div>
          <div className={"pb"} style={{}}>
            <table className={"t"}>
              <colgroup>
                <col style={{"width": "92px"}} />
                <col style={{"width": "150px"}} />
                <col style={{"width": "118px"}} />
                <col style={{"width": "100px"}} />
                <col style={{"width": "72px"}} />
                <col style={{"width": "72px"}} />
                <col style={{"width": "72px"}} />
                <col style={{"width": "64px"}} />
              </colgroup>
              <thead>
                <tr>
                  <th className={""}>{"Run ID"}</th>
                  <th className={""}>{"Strategy"}</th>
                  <th className={""}>{"Dataset"}</th>
                  <th className={""}>{"Status"}</th>
                  <th className={"r"}>{"Return"}</th>
                  <th className={"r"}>{"Max DD"}</th>
                  <th className={"r"}>{"Duration"}</th>
                  <th className={"r"}>{"Created"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={""}>
                    <a className={"acc mono"} href={"/experiments/run_0a42"}>{"run_0a42"}</a>
                  </td>
                  <td className={""}>{"ma_cross_v3"}</td>
                  <td className={""}>
                    <span className={"mono sec"}>{"us_eq_l1@v14"}</span>
                  </td>
                  <td className={""}>
                    <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                      <i className={"dot g"} />
                      {"completed"}
                    </span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{"+1.10%"}</span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"neg"}>{"-0.79%"}</span>
                  </td>
                  <td className={"r mono"}>{"00:41"}</td>
                  <td className={"r mono"}>{"14:30"}</td>
                </tr>
                <tr>
                  <td className={""}>
                    <a className={"acc mono"} href={"/experiments/run_0a41"}>{"run_0a41"}</a>
                  </td>
                  <td className={""}>{"ma_cross_v3"}</td>
                  <td className={""}>
                    <span className={"mono sec"}>{"us_eq_l1@v14"}</span>
                  </td>
                  <td className={""}>
                    <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                      <i className={"dot g"} />
                      {"completed"}
                    </span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{"+1.84%"}</span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"neg"}>{"-0.68%"}</span>
                  </td>
                  <td className={"r mono"}>{"00:38"}</td>
                  <td className={"r mono"}>{"14:21"}</td>
                </tr>
                <tr>
                  <td className={""}>
                    <a className={"acc mono"} href={"/experiments/run_0a40"}>{"run_0a40"}</a>
                  </td>
                  <td className={""}>{"xgb_signal_v7"}</td>
                  <td className={""}>
                    <span className={"mono sec"}>{"us_eq_l1@v14"}</span>
                  </td>
                  <td className={""}>
                    <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                      <i className={"dot b"} />
                      {"running"}
                    </span>
                  </td>
                  <td className={"r mono"}>{"—"}</td>
                  <td className={"r mono"}>{"—"}</td>
                  <td className={"r mono"}>{"00:23…"}</td>
                  <td className={"r mono"}>{"14:19"}</td>
                </tr>
                <tr>
                  <td className={""}>
                    <a className={"acc mono"} href={"/experiments/run_0a3f"}>{"run_0a3f"}</a>
                  </td>
                  <td className={""}>{"mean_rev_zscore_v2"}</td>
                  <td className={""}>
                    <span className={"mono sec"}>{"us_eq_l1@v13"}</span>
                  </td>
                  <td className={""}>
                    <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                      <i className={"dot g"} />
                      {"completed"}
                    </span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{"+0.48%"}</span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"neg"}>{"-0.31%"}</span>
                  </td>
                  <td className={"r mono"}>{"00:52"}</td>
                  <td className={"r mono"}>{"13:58"}</td>
                </tr>
                <tr>
                  <td className={""}>
                    <a className={"acc mono"} href={"/experiments/run_0a3e"}>{"run_0a3e"}</a>
                  </td>
                  <td className={""}>{"mean_rev_zscore_v2"}</td>
                  <td className={""}>
                    <span className={"mono sec"}>{"us_eq_l1@v14"}</span>
                  </td>
                  <td className={""}>
                    <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                      <i className={"dot r"} />
                      {"failed"}
                    </span>
                  </td>
                  <td className={"r mono"}>{"—"}</td>
                  <td className={"r mono"}>{"—"}</td>
                  <td className={"r mono"}>{"00:07"}</td>
                  <td className={"r mono"}>{"13:41"}</td>
                </tr>
                <tr>
                  <td className={""}>
                    <a className={"acc mono"} href={"/experiments/run_0a3d"}>{"run_0a3d"}</a>
                  </td>
                  <td className={""}>{"ma_cross_v2"}</td>
                  <td className={""}>
                    <span className={"mono sec"}>{"us_eq_l1@v13"}</span>
                  </td>
                  <td className={""}>
                    <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                      <i className={"dot g"} />
                      {"completed"}
                    </span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{"+9.31%"}</span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"neg"}>{"-9.40%"}</span>
                  </td>
                  <td className={"r mono"}>{"00:36"}</td>
                  <td className={"r mono"}>{"Jul 13"}</td>
                </tr>
                <tr>
                  <td className={""}>
                    <a className={"acc mono"} href={"/experiments/run_0a3c"}>{"run_0a3c"}</a>
                  </td>
                  <td className={""}>{"momentum_12_1"}</td>
                  <td className={""}>
                    <span className={"mono sec"}>{"us_eq_l1@v13"}</span>
                  </td>
                  <td className={""}>
                    <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                      <i className={"dot g"} />
                      {"completed"}
                    </span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"neg"}>{"-0.21%"}</span>
                  </td>
                  <td className={"r mono"}>
                    <span className={"neg"}>{"-1.13%"}</span>
                  </td>
                  <td className={"r mono"}>{"00:44"}</td>
                  <td className={"r mono"}>{"Jul 13"}</td>
                </tr>
                <tr>
                  <td className={""}>
                    <a className={"acc mono"} href={"/experiments/run_0a3b"}>{"run_0a3b"}</a>
                  </td>
                  <td className={""}>{"ma_cross_v2"}</td>
                  <td className={""}>
                    <span className={"mono sec"}>{"syn_gbm_s42"}</span>
                  </td>
                  <td className={""}>
                    <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                      <i className={"dot "} />
                      {"cancelled"}
                    </span>
                  </td>
                  <td className={"r mono"}>{"—"}</td>
                  <td className={"r mono"}>{"—"}</td>
                  <td className={"r mono"}>{"00:12"}</td>
                  <td className={"r mono"}>{"Jul 12"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{"Research activity"}</span>
            <span className={"mt"}>{"this workspace"}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"display": "flex", "height": "100%"}}>
              <div style={{"width": "330px", "padding": "10px 12px", "borderRight": "1px solid #282D35", "display": "flex", "flexDirection": "column"}}>
                <div className={"hd"}>{"Runs per day · last 14 d"}</div>
                <div style={{"flex": "1", "display": "flex", "alignItems": "flex-end", "gap": "3px", "paddingBottom": "2px"}}>
                  <div style={{"flex": "1", "height": "21%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "36%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "29%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "64%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "50%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "43%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "79%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "57%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "29%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "86%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "64%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "100%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "71%", "background": "#2b3644"}} />
                  <div style={{"flex": "1", "height": "50%", "background": "#6B9EFF"}} />
                </div>
                <div className={"xs mut"} style={{"marginTop": "6px"}}>{"98 runs · 91 completed · 4 failed · 3 cancelled"}</div>
              </div>
              <div style={{"flex": "1", "padding": "6px 0"}}>
                <div style={{"display": "flex", "gap": "10px", "padding": "3px 12px", "fontSize": "12px"}}>
                  <span className={"mono mut"} style={{"width": "44px"}}>{"14:30"}</span>
                  <span style={{"flex": "1"}}>{"Experiment completed · latency sweep 250 ms"}</span>
                  <span className={"mono sec"}>{"run_0a42"}</span>
                </div>
                <div style={{"display": "flex", "gap": "10px", "padding": "3px 12px", "fontSize": "12px"}}>
                  <span className={"mono mut"} style={{"width": "44px"}}>{"14:21"}</span>
                  <span style={{"flex": "1"}}>{"Experiment completed · baseline 0 ms"}</span>
                  <span className={"mono sec"}>{"run_0a41"}</span>
                </div>
                <div style={{"display": "flex", "gap": "10px", "padding": "3px 12px", "fontSize": "12px"}}>
                  <span className={"mono mut"} style={{"width": "44px"}}>{"14:19"}</span>
                  <span style={{"flex": "1"}}>{"ML backtest submitted · xgb_signal_v7"}</span>
                  <span className={"mono sec"}>{"run_0a40"}</span>
                </div>
                <div style={{"display": "flex", "gap": "10px", "padding": "3px 12px", "fontSize": "12px"}}>
                  <span className={"mono mut"} style={{"width": "44px"}}>{"14:02"}</span>
                  <span style={{"flex": "1"}}>{"Strategy version saved · ma_cross_v3"}</span>
                  <span className={"mono sec"}>{"v3"}</span>
                </div>
                <div style={{"display": "flex", "gap": "10px", "padding": "3px 12px", "fontSize": "12px"}}>
                  <span className={"mono mut"} style={{"width": "44px"}}>{"13:58"}</span>
                  <span style={{"flex": "1"}}>{"Dataset pinned · us_eq_l1@v14"}</span>
                  <span className={"mono sec"}>{"AAPL…"}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className={"g1"} style={{"gridTemplateRows": "auto auto auto auto 1fr"}}>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{"Active deployments"}</span>
            <span className={"mt"}>{"3"}</span>
            <span className={"sp"} />
            <a className={"btn sm gh"} href={"/paper-trading"}>{"Open"}</a>
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "7px 12px", "borderBottom": "1px solid #1b1f25"}}>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px"}}>
                <i className={"dot g"} />
                <a className={"b"} href={"/paper-trading"}>{"ma_cross_v3"}</a>
                <span className={"mut mono xs"}>{"v3"}</span>
                <span className={"sp"} style={{"flex": "1"}} />
                <span className={"mono pos"}>{"+1,284"}</span>
              </div>
              <div className={"xs mut"} style={{"marginLeft": "14px"}}>{"AAPL, MSFT, NVDA · up 2h 14m · hb 0.8 s"}</div>
            </div>
            <div style={{"padding": "7px 12px", "borderBottom": "1px solid #1b1f25"}}>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px"}}>
                <i className={"dot g"} />
                <a className={"b"} href={"/paper-trading"}>{"mean_rev_zscore_v2"}</a>
                <span className={"mut mono xs"}>{"v2"}</span>
                <span className={"sp"} style={{"flex": "1"}} />
                <span className={"mono neg"}>{"-312"}</span>
              </div>
              <div className={"xs mut"} style={{"marginLeft": "14px"}}>{"SPY, QQQ · up 5h 02m · hb 1.1 s"}</div>
            </div>
            <div style={{"padding": "7px 12px", "borderBottom": "1px solid #1b1f25"}}>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px"}}>
                <i className={"dot y"} />
                <a className={"b"} href={"/paper-trading"}>{"xgb_signal_v7"}</a>
                <span className={"mut mono xs"}>{"v7"}</span>
                <span className={"sp"} style={{"flex": "1"}} />
                <span className={"mono "}>{"+0"}</span>
              </div>
              <div className={"xs mut"} style={{"marginLeft": "14px"}}>{"AMD, TSLA · up paused · hb —"}</div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{"Simulated positions"}</span>
            <span className={"mt"}>{"paper"}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <table className={"t dn"}>
              <colgroup>
                <col style={{"width": ""}} />
                <col style={{"width": "44px"}} />
                <col style={{"width": "58px"}} />
                <col style={{"width": "58px"}} />
                <col style={{"width": "54px"}} />
              </colgroup>
              <thead>
                <tr>
                  <th className={""}>{"Symbol"}</th>
                  <th className={"r"}>{"Qty"}</th>
                  <th className={"r"}>{"Avg"}</th>
                  <th className={"r"}>{"Mark"}</th>
                  <th className={"r"}>{"P&L"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={""}>
                    <b>{"AAPL"}</b>
                  </td>
                  <td className={"r mono"}>{"300"}</td>
                  <td className={"r mono"}>{"213.84"}</td>
                  <td className={"r mono"}>{"214.52"}</td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{"+204"}</span>
                  </td>
                </tr>
                <tr>
                  <td className={""}>
                    <b>{"MSFT"}</b>
                  </td>
                  <td className={"r mono"}>{"120"}</td>
                  <td className={"r mono"}>{"421.10"}</td>
                  <td className={"r mono"}>{"423.77"}</td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{"+320"}</span>
                  </td>
                </tr>
                <tr>
                  <td className={""}>
                    <b>{"NVDA"}</b>
                  </td>
                  <td className={"r mono"}>{"−80"}</td>
                  <td className={"r mono"}>{"131.02"}</td>
                  <td className={"r mono"}>{"130.48"}</td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{"+43"}</span>
                  </td>
                </tr>
                <tr>
                  <td className={""}>
                    <b>{"SPY"}</b>
                  </td>
                  <td className={"r mono"}>{"200"}</td>
                  <td className={"r mono"}>{"562.30"}</td>
                  <td className={"r mono"}>{"561.12"}</td>
                  <td className={"r mono"}>
                    <span className={"neg"}>{"-236"}</span>
                  </td>
                </tr>
                <tr>
                  <td className={""}>
                    <b>{"QQQ"}</b>
                  </td>
                  <td className={"r mono"}>{"150"}</td>
                  <td className={"r mono"}>{"489.77"}</td>
                  <td className={"r mono"}>{"488.01"}</td>
                  <td className={"r mono"}>
                    <span className={"neg"}>{"-264"}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{"System health"}</span>
            <span className={"sp"} />
            <a className={"btn sm gh"} href={"/system-health"}>{"Open"}</a>
          </div>
          <div className={"pb"} style={{}}>
            <div className={"pad"} style={{"display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "5px 18px"}}>
              <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "fontSize": "11.5px"}}>
                <i className={"dot g"} />
                <span className={"sec"}>{"API"}</span>
                <span className={"mono mut"} style={{"marginLeft": "auto"}}>{"41 ms"}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "fontSize": "11.5px"}}>
                <i className={"dot g"} />
                <span className={"sec"}>{"Database"}</span>
                <span className={"mono mut"} style={{"marginLeft": "auto"}}>{"3 ms"}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "fontSize": "11.5px"}}>
                <i className={"dot g"} />
                <span className={"sec"}>{"Workflows"}</span>
                <span className={"mono mut"} style={{"marginLeft": "auto"}}>{"0 stuck"}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "fontSize": "11.5px"}}>
                <i className={"dot y"} />
                <span className={"sec"}>{"Workers"}</span>
                <span className={"mono mut"} style={{"marginLeft": "auto"}}>{"6/8"}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "fontSize": "11.5px"}}>
                <i className={"dot g"} />
                <span className={"sec"}>{"Market feed"}</span>
                <span className={"mono mut"} style={{"marginLeft": "auto"}}>{"12 ms"}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "fontSize": "11.5px"}}>
                <i className={"dot g"} />
                <span className={"sec"}>{"AI agents"}</span>
                <span className={"mono mut"} style={{"marginLeft": "auto"}}>{"ok"}</span>
              </div>
            </div>
            <div className={"pad"} style={{"paddingTop": "0"}}>
              <div className={"xs mut"}>{"Experiment queue"}</div>
              <div className={"prog"} style={{"margin": "4px 0"}}>
                <i style={{"width": "34%"}} />
              </div>
              <div className={"xs mono sec"}>{"3 queued · 2 running · 0 stalled"}</div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{"Recent risk events"}</span>
            <span className={"sp"} />
            <a className={"btn sm gh"} href={"/risk"}>{"Open"}</a>
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "6px 12px", "borderBottom": "1px solid #1b1f25", "fontSize": "12px"}}>
              <div style={{"display": "flex", "gap": "8px"}}>
                <span className={"mono mut"}>{"14:32:07"}</span>
                <span className={"b"}>{"max_order_rate"}</span>
                <a className={"mono acc"} style={{"marginLeft": "auto"}} href={"/risk"}>{"ord_7f3b"}</a>
              </div>
              <div className={"xs mut"}>{"rejected · 3 orders / 500 ms > 2"}</div>
            </div>
            <div style={{"padding": "6px 12px", "borderBottom": "1px solid #1b1f25", "fontSize": "12px"}}>
              <div style={{"display": "flex", "gap": "8px"}}>
                <span className={"mono mut"}>{"13:47:51"}</span>
                <span className={"b"}>{"daily_loss_limit"}</span>
                <a className={"mono acc"} style={{"marginLeft": "auto"}} href={"/risk"}>{"mean_rev"}</a>
              </div>
              <div className={"xs mut"}>{"warn · 71% of $5,000"}</div>
            </div>
            <div style={{"padding": "6px 12px", "borderBottom": "1px solid #1b1f25", "fontSize": "12px"}}>
              <div style={{"display": "flex", "gap": "8px"}}>
                <span className={"mono mut"}>{"13:12:09"}</span>
                <span className={"b"}>{"stale_data_guard"}</span>
                <a className={"mono acc"} style={{"marginLeft": "auto"}} href={"/risk"}>{"xgb_sig"}</a>
              </div>
              <div className={"xs mut"}>{"suspended · feed gap 6.2 s"}</div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{"Unfinished"}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "7px 12px", "borderBottom": "1px solid #1b1f25", "display": "flex", "alignItems": "center", "gap": "8px"}}>
              <div style={{"flex": "1", "minWidth": "0"}}>
                <div className={"mono"} style={{"fontSize": "12px"}}>{"draft · mean_rev_zscore_v3"}</div>
                <div className={"xs mut"}>{"unsaved param changes · 38 min ago"}</div>
              </div>
              <a className={"btn sm"} href={"/strategy-studio"}>{"Resume"}</a>
            </div>
            <div style={{"padding": "7px 12px", "borderBottom": "1px solid #1b1f25", "display": "flex", "alignItems": "center", "gap": "8px"}}>
              <div style={{"flex": "1", "minWidth": "0"}}>
                <div className={"mono"} style={{"fontSize": "12px"}}>{"opt_0031 · grid 12×8"}</div>
                <div className={"xs mut"}>{"57 of 96 trials · cancelled by user"}</div>
              </div>
              <a className={"btn sm"} href={"/optimization"}>{"Resume"}</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>;
}

export function StatusBar({ data }: { data: typeof shellStatus }) {
  return <footer className={"status"}>
    <span className={"pm"}>
      <i className={"dot y"} />
      {data.mode}
    </span>
    <span>
      <i className={data.marketDataDot} />
      {data.marketData}
    </span>
    <span>
      <i className={"dot g"} />
      {data.api}
    </span>
    <span>{data.workers}</span>
    <span className={"mono"}>{data.simulationTime}</span>
    <span>
      {data.datasetLabel}
      <b className={"mono"} style={{"fontWeight": "500"}}>{data.dataset}</b>
    </span>
    <span style={{"flex": "1", "border": "0"}} />
    <span style={{"borderLeft": "1px solid #1e232a"}}>{data.version}</span>
  </footer>;
}

export function Palette({ closePal, q, onQ, items }: { closePal: () => void; q: string; onQ: (event: ChangeEvent<HTMLInputElement>) => void; items: PaletteItem[] }) {
 return <>
<div className={"scrim"} onClick={closePal} />
<div className={"pal"}>
    <div className={"pin"}>
      <svg width={"15"} height={"15"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <circle cx={"11"} cy={"11"} r={"6"} />
        <path d={"m20 20-4.2-4.2"} />
      </svg>
      <input className={"pinput"} placeholder={"Search pages, strategies, instruments, experiments, orders, research…"} value={q} onChange={onQ} autoFocus />
      <span className={"kbd"}>{"esc"}</span>
    </div>
    <div className={"plist"}>
      {items.map((it) => <a key={it.l} className={"pi"} href={it.href}>
        <span className={"pg"}>{it.g}</span>
        <span>{it.l}</span>
        <span className={"pm"}>{it.m}</span>
      </a>)}
    </div>
    <div className={"pfoot"}>
      <span>{"Filters as you type"}</span>
      <span>{"Grouped by pages · strategies · instruments · experiments · orders · research"}</span>
    </div>
  </div>
 </>;
}
