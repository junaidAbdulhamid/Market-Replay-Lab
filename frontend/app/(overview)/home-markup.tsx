import { Fragment, type CSSProperties } from "react";
import type { HomeData, InvestigationStep, Journey, RecentItem, WorkspaceIndex } from "../../src/data/home";

const stepAppearance: Record<InvestigationStep["state"], CSSProperties> = {
  done: { background: "#34B88A" },
  cur: { background: "#6B9EFF", boxShadow: "0 0 0 3px rgba(107,158,255,.25)" },
  todo: { background: "transparent", border: "1px solid #4f5865" },
};

function ProgressStrip({ steps }: { steps: InvestigationStep[] }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "14px" }}>
      {steps.map((step, index) => (
        <Fragment key={step.label}>
          {index > 0 && <i style={{ flex: "1", height: "1px", background: "#282D35", minWidth: "14px" }} />}
          <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
            <i style={{ width: "9px", height: "9px", borderRadius: "50%", display: "inline-block", ...stepAppearance[step.state] }} />
            <span aria-current={step.state === "cur" ? "step" : undefined}
              style={{ fontSize: "12px", color: step.state === "todo" ? "#626B78" : undefined }}>{step.label}</span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function JourneyCard({ journey, separator }: { journey: Journey; separator: string }) {
  return (
    <a className="hc" href={journey.firstPage} style={{ padding: "11px 12px", minHeight: "84px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span className="mono xs mut" style={{ width: "16px", height: "16px", border: "1px solid #3a414c", borderRadius: "3px",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: "9px" }}>{journey.letter}</span>
        <span className="b" style={{ fontSize: "13px" }}>{journey.question}</span>
      </div>
      <div className="xs mut" style={{ marginTop: "9px", lineHeight: 1.6 }}>{journey.chain.join(separator)}</div>
    </a>
  );
}

function RecentChip({ item }: { item: RecentItem }) {
  return (
    <a className="hc" href={item.target} style={{ padding: "7px 10px", display: "flex", gap: "8px", alignItems: "baseline" }}>
      <span className="mono" style={{ fontSize: "12px" }}>{item.name}</span>
      <span className="xs mut">{item.meta}</span>
    </a>
  );
}

function PageIndex({ workspaces }: { workspaces: WorkspaceIndex[] }) {
  return (
    <div className="pb">
      {workspaces.map(workspace => (
        <Fragment key={workspace.name}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", height: "30px", padding: "0 14px",
            background: "#101216", borderBottom: "1px solid #282D35", borderTop: "1px solid #282D35" }}>
            <span style={{ color: "#969DA8", display: "flex" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {workspace.icon.map(({ kind: Tag, ...shape }, index) => <Tag key={index} {...shape} />)}
              </svg>
            </span>
            <span className="hd" style={{ margin: 0 }}>{workspace.name}</span>
          </div>
          {workspace.pages.map(page => (
            <a className="hr2" key={page.href} href={page.href}>
              <span style={{ width: "136px", flex: "none", fontWeight: 500, whiteSpace: "nowrap" }}>{page.label}</span>
              <span className="xs mut" style={{ flex: "1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{page.description}</span>
              <span className="kbd">{page.shortcut}</span>
            </a>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

export function HomeBreadcrumb({ data }: { data: HomeData }) {
  return <div className={"crumb"}>
    <span>{data.breadcrumb.overview}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{data.breadcrumb.home}</b>
  </div>;
}

export function HomePanels({ data, openPalette }: { data: HomeData; openPalette: () => void }) {
  return <main className={"main"}>
    <div style={{"flex": "1", "display": "grid", "gridTemplateColumns": "1fr 440px", "gap": "1px", "background": "#282D35", "minHeight": "0"}}>
      <div style={{"background": "#0C0E12", "minWidth": "0", "minHeight": "0", "overflow": "auto", "padding": "24px 32px 18px", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
        <div style={{"padding": "4px 0 0"}}>
          <div style={{"display": "flex", "gap": "8px", "alignItems": "center"}}>
            <span className={"tag syn"}>{data.hero.syntheticDATA}</span>
            <span className={"xs mut"}>{data.hero.paperModeSimulatedFillsOnly}</span>
          </div>
          <div style={{"fontSize": "28px", "fontWeight": "600", "letterSpacing": "-.01em", "marginTop": "12px"}}>{data.hero.whyDidTwoRunsGive}</div>
          <div style={{"fontSize": "13.5px", "lineHeight": "1.55", "marginTop": "8px", "maxWidth": "640px"}} className={"sec"}>{data.hero.marketReplayLabReplaysRecorded}</div>
          <div style={{"display": "flex", "gap": "8px", "marginTop": "16px", "alignItems": "center"}}>
            <a className={"btn pri"} href={"/experiments"} style={{"height": "32px", "padding": "0 14px"}}>
              <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M7 5v14l11-7z"} />
              </svg>
              {data.hero.continueInvestigation}
            </a>
            <a className={"btn"} href={"/backtesting"} style={{"height": "32px", "padding": "0 14px"}}>
              <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M12 5v14M5 12h14"} />
              </svg>
              {data.hero.newBacktest}
            </a>
            <a className={"btn"} href={"/replay"} style={{"height": "32px", "padding": "0 14px"}}>{data.hero.openMarketReplay}</a>
            <span className={"sp"} style={{"flex": "1"}} />
            <button className={"btn gh"} onClick={openPalette} style={{"height": "32px"}}>
              <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <circle cx={"11"} cy={"11"} r={"6"} />
                <path d={"m20 20-4.2-4.2"} />
              </svg>
              {data.hero.searchOrJumpTo}
              <span className={"kbd"}>{data.hero.k}</span>
            </button>
          </div>
        </div>
        <section className={"p "} style={{"flex": "none"}}>
          <div className={"ph"}>
            <span>{data.resume.pickUpWhereYouLeft}</span>
            <span className={"mt"}>{`${data.resume.steps.filter(step => step.state !== "todo").length} of ${data.resume.steps.length} ${data.stepsLabel}`}</span>
            <span className={"sp"} />
            <a className={"btn sm"} href={data.resume.actionTarget}>{data.resume.resumeAtExchange}</a>
          </div>
          <div className={"pb"} style={{"flex": "none", "overflow": "visible"}}>
            <div style={{"padding": "12px 14px"}}>
              <div style={{"display": "flex", "alignItems": "baseline", "gap": "10px"}}>
                <a className={"b"} href={data.resume.target} style={{"fontSize": "14px"}}>{data.resume.whyFewerFillsAt250}</a>
                <span className={"xs mut"}>{data.resume.investigationJourneyA}</span>
                <span className={"sp"} style={{"flex": "1"}} />
                <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                  <i className={"ab a"}>{data.resume.a}</i>
                  <span className={"mono xs"}>{data.resume.run0a41}</span>
                  <i className={"vs"} style={{"fontStyle": "normal", "color": "#7A8391"}}>{data.resume.display}</i>
                  <i className={"ab b"}>{data.resume.b}</i>
                  <span className={"mono xs"}>{data.resume.run0a42}</span>
                </span>
              </div>
              <ProgressStrip steps={data.resume.steps} />
              <div className={"xs mut"} style={{"marginTop": "12px"}}>
                {data.resume.firstDivergentOrder}
                <span className={"mono acc"}>{data.resume.ord7f3a}</span>
                {data.resume.value10040SharesFilledNext}
              </div>
            </div>
          </div>
        </section>
        <div>
          <div className={"hd"} style={{"marginBottom": "8px"}}>{data.journeySection.startWithAQuestion}</div>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(3,1fr)", "gap": "8px"}}>
            {data.journeys.map(journey => <JourneyCard key={journey.letter} journey={journey} separator={data.journeySeparator} />)}
          </div>
        </div>
        <div>
          <div className={"hd"} style={{"marginBottom": "8px"}}>{data.recentSection.recent}</div>
          <div style={{"display": "flex", "gap": "8px"}}>
            {data.recent.map(item => <RecentChip key={item.name} item={item} />)}
          </div>
        </div>
        <div style={{"marginTop": "auto", "display": "flex", "gap": "18px", "alignItems": "center", "paddingTop": "12px", "borderTop": "1px solid #282D35"}} className={"xs mut"}>
          <span>
            <span className={"kbd"}>{data.hints.k}</span>
            {data.hints.searchAnything}
          </span>
          <span>
            <span className={"kbd"}>{data.hints.g}</span>
            {data.hints.thenALetterJumpsTo}
          </span>
          <span>
            <span className={"kbd"}>{data.hints.b}</span>
            {data.hints.toggleNavigation}
          </span>
          <span className={"sp"} style={{"flex": "1"}} />
          <span>{data.hints.illustrativeDataPaperOnly}</span>
        </div>
      </div>
      <div style={{"background": "#13161B", "minHeight": "0", "display": "flex", "flexDirection": "column"}}>
        <div className={"ph"}>
          <span>{data.index.allPages}</span>
          <span className={"mt"}>{`${data.workspaces.length} ${data.workspacesLabel} · ${data.workspaces.reduce((count, workspace) => count + workspace.pages.length, 0)} ${data.pagesLabel}`}</span>
          <span className={"sp"} />
        </div>
        <PageIndex workspaces={data.workspaces} />
      </div>
    </div>
  </main>;
}
