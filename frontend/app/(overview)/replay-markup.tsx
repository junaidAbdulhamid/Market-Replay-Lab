"use client";

import { Fragment, useEffect, useState, type ChangeEvent } from "react";
import type { ReplayEvent, ReplaySession } from "../../src/data/replay";

export function ReplayBreadcrumb({ data }: { data: ReplaySession }) {
  return <div className={"crumb"}>
    <span>{data.breadcrumb.execution}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{data.breadcrumb.marketReplay}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{data.breadcrumb.run0a42}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{data.breadcrumb.aapl}</b>
  </div>;
}

export function ReplayPanels({ data }: { data: ReplaySession }) {
  const [{ index, playing }, setPlayback] = useState({ index: data.initialIndex, playing: false });
  const [speed, setSpeed] = useState<keyof ReplaySession["periods"]>("n");
  const [filter, setFilter] = useState<keyof ReplaySession["filters"]>("all");
  const [query, setQuery] = useState("");
  const last = data.events.length - 1;
  const cur = data.events[index];
  const period = data.periods[speed];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setPlayback(state => {
        if (!state.playing) return state;
        return state.index === last
          ? { ...state, playing: false }
          : { ...state, index: state.index + 1 };
      });
    }, period);
    return () => window.clearInterval(timer);
  }, [playing, last, period]);

  const select = (next: number) => setPlayback(state => ({
    ...state, index: Math.max(0, Math.min(last, next)),
  }));
  const reset = () => setPlayback({ playing: false, index: 0 });
  const togglePlaying = () => setPlayback(state => ({
    index: !state.playing && state.index === last ? 0 : state.index,
    playing: !state.playing,
  }));
  const scrub = (event: ChangeEvent<HTMLInputElement>) => {
    const time = event.target.valueAsNumber;
    const next = data.events.reduce((previous, item) => item.t <= time ? item.i : previous, 0);
    select(next);
    event.target.value = String(data.events[next].t);
  };
  const markerClass = (event: ReplayEvent) => event.i === index ? "on" : event.t > cur.t ? "fut" : "";
  const evs = data.events.filter(event => event.k !== "Q");
  const search = query.toLowerCase();
  const rows = data.events.filter(event => (filter === "all" || data.filters[filter].includes(event.k)) &&
    `${event.title} ${event.ref} ${event.tn}`.toLowerCase().includes(search));

  return <main className={"main"}>
    <div className={"tb"} style={{"height": "42px"}}>
      <span className={"chip"}>
        <i className={"ab b"}>{data.toolbar.b}</i>
        <span className={"mono"}>{data.toolbar.run0a42}</span>
        <span className={"mut"}>{data.toolbar.value250Ms}</span>
      </span>
      <span className={"sel mono"} style={{"height": "26px"}}>
        {data.toolbar.aapl}
        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"m6 9 6 6 6-6"} />
        </svg>
      </span>
      <i className={"vsep"} style={{"margin": "0 6px"}} />
      <button className={"ib"} onClick={reset} title={data.toolbar.reset} aria-label={data.toolbar.reset}>
        <svg width={"15"} height={"15"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M4 12a8 8 0 1 0 3-6.2M4 4v5h5"} />
        </svg>
      </button>
      <button className={"ib"} onClick={() => select(index - 1)} title={data.toolbar.previousEvent} aria-label={data.toolbar.previousEvent}>
        <svg width={"15"} height={"15"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M18 5v14l-9-7zM6 5v14"} />
        </svg>
      </button>
      <button className={"btn pri"} style={{"width": "60px", "justifyContent": "center"}} onClick={togglePlaying}>
        {playing && <>
<svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M8 5v14M16 5v14"} />
          </svg>
{data.toolbar.pause}
</>}
        {!playing && <>
<svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M7 5v14l11-7z"} />
          </svg>
{data.toolbar.play}
</>}
      </button>
      <button className={"ib"} onClick={() => select(index + 1)} title={data.toolbar.nextEvent} aria-label={data.toolbar.nextEvent}>
        <svg width={"15"} height={"15"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M6 5v14l9-7zM18 5v14"} />
        </svg>
      </button>
      <i className={"vsep"} style={{"margin": "0 6px"}} />
      <button className={`btn sm ${speed === "h" ? "on" : ""}`} onClick={() => setSpeed("h")}>{data.toolbar.value05}</button>
      <button className={`btn sm ${speed === "n" ? "on" : ""}`} onClick={() => setSpeed("n")}>{data.toolbar.value1}</button>
      <button className={`btn sm ${speed === "d" ? "on" : ""}`} onClick={() => setSpeed("d")}>{data.toolbar.value2}</button>
      <button className={`btn sm ${speed === "f" ? "on" : ""}`} onClick={() => setSpeed("f")}>{data.toolbar.value5}</button>
      <span className={"sp"} style={{"flex": "1"}} />
      <span className={"xs mut"}>{data.toolbar.simulatedClock}</span>
      <span className={"mono"} style={{"fontSize": "17px", "fontWeight": "500", "letterSpacing": ".01em"}}>
        {data.toolbar.value20260706}
        <span className={"acc"}>{cur.clk}</span>
      </span>
      <span className={"xs mut mono"}>{`${data.toolbar.offsetPrefix}${cur.t}${data.toolbar.offsetSuffix}`}</span>
    </div>
    <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "1fr 316px", "gridTemplateRows": "1fr 198px 190px"}}>
      <section className={"p"} style={{"minHeight": "0"}}>
        <div className={"ph"}>
          <span>{data.chart.aaplTickReplay}</span>
          <span className={"mt"}>{data.chart.bidAskTouch1432}</span>
          <span className={"sp"} />
          <span className={"xs sec"}>
            <i className={"dot g"} />
            {data.chart.bid}
          </span>
          <span className={"xs sec"}>
            <i className={"dot r"} />
            {data.chart.ask}
          </span>
          <span className={"xs mut"}>{data.chart.chipsDDecisionSSubmit}</span>
        </div>
        <div className={"pb"} style={{"padding": "4px 8px 0", "overflow": "hidden"}}>
          <div className={"chart"} style={{"height": "100%"}}>
            <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.7777777777776725 - 6px)"}}>{data.chart.value21430}</span>
            <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.5555555555556608 - 6px)"}}>{data.chart.value21432}</span>
            <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.33333333333333337 - 6px)"}}>{data.chart.value21434}</span>
            <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.1111111111110058 - 6px)"}}>{data.chart.value21436}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 50px) * 0.0)", "transform": "translateX(-0%)"}}>{data.chart.value300}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 50px) * 0.16666666666666666)", "transform": "translateX(-50%)"}}>{data.chart.value400}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 50px) * 0.3333333333333333)", "transform": "translateX(-50%)"}}>{data.chart.value500}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 50px) * 0.5)", "transform": "translateX(-50%)"}}>{data.chart.value600}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 50px) * 0.6666666666666666)", "transform": "translateX(-50%)"}}>{data.chart.value700}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 50px) * 0.8333333333333334)", "transform": "translateX(-50%)"}}>{data.chart.value800}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 50px) * 1.0)", "transform": "translateX(-100%)"}}>{data.chart.value900}</span>
            <div className={"plot"} style={{"left": "0", "right": "50px", "top": "6px", "bottom": "16px"}}>
              <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                <line x1={"0"} x2={"1000"} y1={"60.0"} y2={"60.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line x1={"0"} x2={"1000"} y1={"120.0"} y2={"120.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line x1={"0"} x2={"1000"} y1={"180.0"} y2={"180.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line x1={"0"} x2={"1000"} y1={"240.0"} y2={"240.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line y1={"0"} y2={"300"} x1={"166.7"} x2={"166.7"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line y1={"0"} y2={"300"} x1={"333.0"} x2={"333.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line y1={"0"} y2={"300"} x1={"500.0"} x2={"500.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line y1={"0"} y2={"300"} x1={"667.0"} x2={"667.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line y1={"0"} y2={"300"} x1={"833.0"} x2={"833.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <path d={data.bidPath} fill={"none"} stroke={"#34B88A"} strokeWidth={"1.4"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                <path d={data.askPath} fill={"none"} stroke={"#E06C75"} strokeWidth={"1.4"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
              </svg>
              {evs.map(e => (
<button key={e.i} className={`rm ${markerClass(e)}`} onClick={() => select(e.i)} title={e.title} style={{"left": `${e.left}%`, "top": `${e.top}%`, "color": e.col, "borderColor": e.col}}>{e.k}</button>
))}
              <div style={{"position": "absolute", "top": "0", "bottom": "0", "left": `${cur.left}%`, "borderLeft": "1px solid #E5E7EB"}} />
            </div>
          </div>
        </div>
      </section>
      <div style={{"gridRow": "1/4", "minHeight": "0"}}>
        <section className={"p"} style={{"height": "100%", "minHeight": "0"}}>
          <div className={"ph"}>
            <span>{data.inspector.inspector}</span>
            <span className={"mt"}>{`${data.inspector.eventPrefix}${cur.n}${data.inspector.eventSeparator}${data.events.length}`}</span>
          </div>
          <div className={"pb"}>
            <div style={{"padding": "12px", "borderBottom": "1px solid #282D35"}}>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px"}}>
                <span className={"rm"} style={{"position": "static", "color": cur.col, "borderColor": cur.col}}>{cur.k}</span>
                <span className={"b"}>{cur.tn}</span>
                <span className={"mono mut"} style={{"marginLeft": "auto"}}>{cur.clk}</span>
              </div>
              <div style={{"marginTop": "8px", "lineHeight": "1.45"}}>{cur.title}</div>
            </div>
            <div style={{"padding": "12px", "borderBottom": "1px solid #282D35"}}>
              <div className={"hd"}>{data.inspector.eventDetails}</div>
              <div className={"kv"}>
                {cur.f.map(x => (
<Fragment key={x.a}>
<div>{x.a}</div>
<div>{x.b}</div>
</Fragment>
))}
              </div>
            </div>
            <div style={{"padding": "12px", "borderBottom": "1px solid #282D35"}}>
              <div className={"hd"}>{data.inspector.marketStateAAPL}</div>
              <div className={"kv"}>
                <div>{data.inspector.bestBid}</div>
                <div className={"pos"}>{cur.bid}</div>
                <div>{data.inspector.bestAsk}</div>
                <div className={"neg"}>{cur.ask}</div>
                <div>{data.inspector.position}</div>
                <div>{cur.pos}</div>
                <div>{data.inspector.openOrders}</div>
                <div>{cur.opn}</div>
                <div>{data.inspector.dataset}</div>
                <div>{data.inspector.usEqL1V14}</div>
              </div>
            </div>
            <div style={{"padding": "12px"}}>
              <div className={"hd"}>{data.inspector.continueInvestigation}</div>
              <div style={{"display": "flex", "flexDirection": "column", "gap": "5px"}}>
                <a className={"btn"} href={"/exchange"}>{data.inspector.openInExchange}</a>
                <a className={"btn"} href={"/orders"}>{data.inspector.orderLifecycleOrd7f3a}</a>
                <a className={"btn"} href={"/experiments"}>{data.inspector.backToComparison}</a>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className={"p"} style={{"minHeight": "0"}}>
        <div className={"ph"}>
          <span>{data.timeline.eventTimeline}</span>
          <span className={"mt"}>{data.timeline.value18Events600MsWindow}</span>
          <span className={"sp"} />
          <input type={"range"} min={data.windowStartMs} max={data.windowMs} value={cur.t} onChange={scrub} aria-label={data.timeline.scrubTimeline} style={{"width": "260px", "accentColor": "#6B9EFF"}} />
        </div>
        <div className={"pb"} style={{"overflow": "hidden"}}>
          <div style={{"position": "absolute", "inset": "0"}}>
            <div style={{"position": "absolute", "left": "0", "right": "0", "top": "26px", "height": "22px", "borderBottom": "1px solid #1b1f25"}} />
            <div style={{"position": "absolute", "left": "0", "right": "0", "top": "48px", "height": "22px", "background": "#12151a", "borderBottom": "1px solid #1b1f25"}} />
            <div style={{"position": "absolute", "left": "0", "right": "0", "top": "70px", "height": "22px", "borderBottom": "1px solid #1b1f25"}} />
            <div style={{"position": "absolute", "left": "0", "right": "0", "top": "92px", "height": "22px", "background": "#12151a", "borderBottom": "1px solid #1b1f25"}} />
            <div style={{"position": "absolute", "left": "0", "right": "0", "top": "114px", "height": "22px", "borderBottom": "1px solid #1b1f25"}} />
            <div style={{"position": "absolute", "left": "0", "right": "0", "top": "136px", "height": "22px", "background": "#12151a", "borderBottom": "1px solid #1b1f25"}} />
            <div style={{"position": "absolute", "left": "0", "right": "0", "top": "158px", "height": "22px", "borderBottom": "1px solid #1b1f25"}} />
            <div style={{"position": "absolute", "left": "0", "right": "0", "top": "180px", "height": "22px", "background": "#12151a", "borderBottom": "1px solid #1b1f25"}} />
            <span className={"xs mut"} style={{"position": "absolute", "left": "10px", "top": "30px"}}>{data.timeline.marketQuotes}</span>
            <span className={"xs mut"} style={{"position": "absolute", "left": "10px", "top": "52px"}}>{data.timeline.trades}</span>
            <span className={"xs mut"} style={{"position": "absolute", "left": "10px", "top": "74px"}}>{data.timeline.strategyDecisions}</span>
            <span className={"xs mut"} style={{"position": "absolute", "left": "10px", "top": "96px"}}>{data.timeline.orderSubmissions}</span>
            <span className={"xs mut"} style={{"position": "absolute", "left": "10px", "top": "118px"}}>{data.timeline.orderArrivals}</span>
            <span className={"xs mut"} style={{"position": "absolute", "left": "10px", "top": "140px"}}>{data.timeline.fills}</span>
            <span className={"xs mut"} style={{"position": "absolute", "left": "10px", "top": "162px"}}>{data.timeline.riskRejections}</span>
            <span className={"xs mut"} style={{"position": "absolute", "left": "10px", "top": "184px"}}>{data.timeline.portfolioUpdates}</span>
            <div style={{"position": "absolute", "left": "122px", "right": "12px", "top": "0", "bottom": "0"}}>
              <span className={"mono xs mut"} style={{"position": "absolute", "left": "0.00%", "top": "6px", "transform": "translateX(0)"}}>{data.timeline.value0Ms}</span>
              <i style={{"position": "absolute", "left": "0.00%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
              <span className={"mono xs mut"} style={{"position": "absolute", "left": "16.67%", "top": "6px", "transform": "translateX(-50%)"}}>{data.timeline.value100Ms}</span>
              <i style={{"position": "absolute", "left": "16.67%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
              <span className={"mono xs mut"} style={{"position": "absolute", "left": "33.33%", "top": "6px", "transform": "translateX(-50%)"}}>{data.timeline.value200Ms}</span>
              <i style={{"position": "absolute", "left": "33.33%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
              <span className={"mono xs mut"} style={{"position": "absolute", "left": "50.00%", "top": "6px", "transform": "translateX(-50%)"}}>{data.timeline.value300Ms}</span>
              <i style={{"position": "absolute", "left": "50.00%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
              <span className={"mono xs mut"} style={{"position": "absolute", "left": "66.67%", "top": "6px", "transform": "translateX(-50%)"}}>{data.timeline.value400Ms}</span>
              <i style={{"position": "absolute", "left": "66.67%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
              <span className={"mono xs mut"} style={{"position": "absolute", "left": "83.33%", "top": "6px", "transform": "translateX(-50%)"}}>{data.timeline.value500Ms}</span>
              <i style={{"position": "absolute", "left": "83.33%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
              <span className={"mono xs mut"} style={{"position": "absolute", "left": "100.00%", "top": "6px", "transform": "translateX(-100%)"}}>{data.timeline.value600Ms}</span>
              <i style={{"position": "absolute", "left": "100.00%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
              {evs.map(e => (
<button key={e.i} className={`tm ${markerClass(e)}`} onClick={() => select(e.i)} title={e.title} style={{"left": `${e.left}%`, "top": `${e.ltop}px`, "background": e.col}} />
))}
              <div style={{"position": "absolute", "top": "0", "bottom": "0", "left": `${cur.left}%`, "borderLeft": "1px solid #E5E7EB"}} />
            </div>
          </div>
        </div>
      </section>
      <section className={"p"} style={{"minHeight": "0"}}>
        <div className={"ph"}>
          <span>{data.log.eventLog}</span>
          <span className={"sp"} />
          <div className={"in"} style={{"display": "flex", "alignItems": "center", "gap": "6px", "width": "200px"}}>
            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <circle cx={"11"} cy={"11"} r={"6"} />
              <path d={"m20 20-4.2-4.2"} />
            </svg>
            <input style={{"background": "none", "border": "0", "outline": "0", "width": "100%", "fontSize": "12px"}} placeholder={data.log.searchEvents} value={query} onChange={event => setQuery(event.target.value)} aria-label={data.log.searchEvents} />
          </div>
          <button className={`chip ${filter === "all" ? "on" : ""}`} onClick={() => setFilter("all")} style={{"cursor": "pointer"}}>{data.log.all}</button>
          <button className={`chip ${filter === "ord" ? "on" : ""}`} onClick={() => setFilter("ord")} style={{"cursor": "pointer"}}>{data.log.orders}</button>
          <button className={`chip ${filter === "fil" ? "on" : ""}`} onClick={() => setFilter("fil")} style={{"cursor": "pointer"}}>{data.log.fills}</button>
          <button className={`chip ${filter === "mkt" ? "on" : ""}`} onClick={() => setFilter("mkt")} style={{"cursor": "pointer"}}>{data.log.market}</button>
          <button className={`chip ${filter === "rsk" ? "on" : ""}`} onClick={() => setFilter("rsk")} style={{"cursor": "pointer"}}>{data.log.risk}</button>
        </div>
        <div className={"pb"}>
          <div className={"gt h"} style={{"gridTemplateColumns": "34px 96px 84px 1fr 108px"}}>
            <span>{data.log.display}</span>
            <span>{data.log.simTime}</span>
            <span>{data.log.type}</span>
            <span>{data.log.event}</span>
            <span>{data.log.ref}</span>
          </div>
          {rows.map(e => (
<div role="button" tabIndex={0} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(e.i); } }} key={e.i} className={"gt" + (e.i === index ? " on" : "")} onClick={() => select(e.i)} style={{"gridTemplateColumns": "34px 96px 84px 1fr 108px", "opacity": e.t > cur.t ? 0.5 : 1}}>
              <span className={"mono mut"}>{e.n}</span>
              <span className={"mono"}>{e.clk}</span>
              <span>
                <i className={"dot"} style={{"background": e.col}} />
                {` ${e.tn}`}
              </span>
              <span>{e.title}</span>
              <span className={"mono mut"}>{e.ref}</span>
            </div>
))}
        </div>
      </section>
    </div>
  </main>;
}
