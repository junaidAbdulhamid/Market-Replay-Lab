"use client";

import { Fragment, useState, type CSSProperties } from "react";
import type { LifecycleStep, Order, OrderFilter, OrderStatus, OrdersCopy } from "../../src/data/orders";

const statusColor: Record<OrderStatus, string> = {
  working: "#6B9EFF",
  partial: "#D6A454",
  filled: "#34B88A",
  cancelled: "#7A8391",
  rejected: "#E06C75",
  expired: "#7A8391",
};

const stepDotStyle: Record<LifecycleStep["c"], CSSProperties> = {
  done: { background: "#34B88A" },
  cur: { background: "#6B9EFF", boxShadow: "0 0 0 3px rgba(107,158,255,.25)" },
  bad: { background: "#E06C75" },
  end: { background: "#7A8391" },
  todo: { background: "transparent", border: "1px solid #4f5865" },
};

const stepLabelStyle: Partial<Record<LifecycleStep["c"], CSSProperties>> = {
  bad: { color: "#E06C75", fontWeight: 600 },
  todo: { color: "#626B78" },
};

const sideClass = (side: Order["side"]) => side === "BUY" ? "pos" : "neg";

function OrderInspector({ order: cur, copy }: { order: Order; copy: OrdersCopy }) {
  return <section className={"p"} style={{"height": "100%", "minHeight": "0"}}>
    <div className={"ph"}>
      <span className={"mono acc"}>{cur.id}</span>
      <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
        <i className={"dot"} style={{"background": statusColor[cur.status]}} />
        {cur.stn}
      </span>
      <span className={"sp"} />
      <span className={"mt mono"}>{cur.run}</span>
    </div>
    <div className={"pb"}>
      <div style={{"padding": "12px", "borderBottom": "1px solid #282D35"}}>
        <div style={{"display": "flex", "gap": "8px", "alignItems": "baseline"}}>
          <span className={`${sideClass(cur.side)} b`}>{cur.side}</span>
          <span className={"mono"} style={{"fontSize": "15px"}}>{`${cur.req} ${cur.ins}`}</span>
          <span className={"mono mut"}>{`${cur.ty} ${cur.lim} · ${cur.tif}`}</span>
        </div>
        <div className={"xs mut"} style={{"marginTop": "3px"}}>{cur.st}</div>
      </div>
      <div style={{"padding": "12px", "borderBottom": "1px solid #282D35"}}>
        <div className={"hd"}>{copy.inspector.lifecycle}</div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "0"}}>
          {cur.steps.map(s => (
<div key={s.l} style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "22px"}}>
              <i className={""} style={{"width": "9px", "height": "9px", "borderRadius": "50%", "display": "inline-block", ...stepDotStyle[s.c]}} />
              <span style={stepLabelStyle[s.c]}>{s.l}</span>
            </div>
))}
        </div>
      </div>
      <div style={{"padding": "12px", "borderBottom": "1px solid #282D35"}}>
        <div className={"hd"}>{copy.inspector.execution}</div>
        <div className={"kv"}>
          <div>{copy.inspector.submitted}</div>
          <div>{cur.sub}</div>
          <div>{copy.inspector.arrived}</div>
          <div>{cur.arr}</div>
          <div>{copy.inspector.simulatedLatency}</div>
          <div>{cur.lat}</div>
          <div>{copy.inspector.requestedFilledRem}</div>
          <div>{`${cur.req} / ${cur.fil} / ${cur.rem}`}</div>
        </div>
      </div>
      <div style={{"padding": "12px", "borderBottom": "1px solid #282D35"}}>
        <div className={"hd"}>{copy.inspector.fills}</div>
        {cur.fills.length === 0 && <>
<div className={"xs mut"}>{copy.inspector.noFillsForThisOrder}</div>
</>}
        {cur.fills.map(f => (
<div key={f.id} style={{"display": "flex", "gap": "8px", "fontSize": "12px", "marginBottom": "3px"}}>
            <span className={"mono acc"} style={{"width": "58px"}}>{f.id}</span>
            <span className={"mono"}>{`${f.q} @ ${f.p}`}</span>
            <span className={"mono mut"} style={{"marginLeft": "auto"}}>{f.t}</span>
          </div>
))}
      </div>
      <div style={{"padding": "12px", "borderBottom": "1px solid #282D35"}}>
        <div className={"hd"}>{copy.inspector.risk}</div>
        <div style={{"fontSize": "12px", "lineHeight": "1.5"}} className={"sec"}>{cur.risk}</div>
      </div>
      <div style={{"padding": "12px", "borderBottom": "1px solid #282D35"}}>
        <div className={"hd"}>{copy.inspector.eventHistory}</div>
        {cur.hist.map((h, index) => (
<div key={index} style={{"display": "flex", "gap": "8px", "fontSize": "11.5px", "marginBottom": "3px"}}>
            <span className={"mono mut"} style={{"width": "48px", "flex": "none"}}>{h.t}</span>
            <span style={{"width": "96px", "flex": "none"}}>{h.s}</span>
            <span className={"mut"}>{h.n}</span>
          </div>
))}
      </div>
      <div style={{"padding": "12px"}}>
        <div className={"hd"}>{copy.inspector.portfolioImpact}</div>
        <div className={"kv"}>
          {cur.imp.map(x => (
<Fragment key={x.a}>
<div>{x.a}</div>
<div>{x.b}</div>
</Fragment>
))}
        </div>
        <div style={{"display": "flex", "gap": "5px", "marginTop": "10px"}}>
          <a className={"btn sm"} href={"/replay"}>{copy.inspector.replay}</a>
          <a className={"btn sm"} href={"/exchange"}>{copy.inspector.exchange}</a>
          <a className={"btn sm"} href={"/portfolio"}>{copy.inspector.portfolio}</a>
        </div>
      </div>
    </div>
  </section>;
}

export function OrdersBreadcrumb({ copy }: { copy: OrdersCopy }) {
  return <div className={"crumb"}>
    <span>{copy.breadcrumb.execution}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{copy.breadcrumb.orders}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{copy.breadcrumb.run0a42}</b>
  </div>;
}

export function OrdersPanels({ orders, copy }: { orders: Order[]; copy: OrdersCopy }) {
  const [filter, setFilter] = useState<OrderFilter>("all");
  const [selectedId, select] = useState(orders[0]?.id);
  const cur = orders.find(order => order.id === selectedId) ?? orders[0];
  const rows = filter === "all" ? orders : orders.filter(order => order.status === filter);
  const counts = { all: orders.length, working: 0, partial: 0, filled: 0, cancelled: 0, rejected: 0, expired: 0 };
  for (const order of orders) counts[order.status]++;

  return <main className={"main"}>
    <div className={"bar"}>
      <span className={"ttl"}>{copy.toolbar.orders}</span>
      <span className={"sp"} />
      <div className={"in"} style={{"display": "flex", "alignItems": "center", "gap": "6px", "width": "220px", "color": "#7A8391"}}>
        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <circle cx={"11"} cy={"11"} r={"6"} />
          <path d={"m20 20-4.2-4.2"} />
        </svg>
        {copy.toolbar.filterByIdSymbolStrategy}
      </div>
      <span className={"btn dis"} title={copy.toolbar.cancelIsAvailableForWorking}>{copy.toolbar.cancelSelected}</span>
    </div>
    <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "1fr 352px"}}>
      <section className={"p"} style={{"minHeight": "0"}}>
        <div className={"ph"}>
          <span>{copy.list.orders}</span>
          <span className={"mt"}>{copy.list.run0a42AllStrategies}</span>
          <span className={"sp"} />
          <button className={"chip " + (filter === "all" ? "on" : "")} onClick={() => setFilter("all")} style={{"cursor": "pointer", "height": "22px"}} aria-pressed={filter === "all"}>
            {copy.list.all}
            <span className={"mono mut"}>{counts.all}</span>
          </button>
          <button className={"chip " + (filter === "working" ? "on" : "")} onClick={() => setFilter("working")} style={{"cursor": "pointer", "height": "22px"}} aria-pressed={filter === "working"}>
            {copy.list.working}
            <span className={"mono mut"}>{counts.working}</span>
          </button>
          <button className={"chip " + (filter === "partial" ? "on" : "")} onClick={() => setFilter("partial")} style={{"cursor": "pointer", "height": "22px"}} aria-pressed={filter === "partial"}>
            {copy.list.partiallyFilled}
            <span className={"mono mut"}>{counts.partial}</span>
          </button>
          <button className={"chip " + (filter === "filled" ? "on" : "")} onClick={() => setFilter("filled")} style={{"cursor": "pointer", "height": "22px"}} aria-pressed={filter === "filled"}>
            {copy.list.filled}
            <span className={"mono mut"}>{counts.filled}</span>
          </button>
          <button className={"chip " + (filter === "cancelled" ? "on" : "")} onClick={() => setFilter("cancelled")} style={{"cursor": "pointer", "height": "22px"}} aria-pressed={filter === "cancelled"}>
            {copy.list.cancelled}
            <span className={"mono mut"}>{counts.cancelled}</span>
          </button>
          <button className={"chip " + (filter === "rejected" ? "on" : "")} onClick={() => setFilter("rejected")} style={{"cursor": "pointer", "height": "22px"}} aria-pressed={filter === "rejected"}>
            {copy.list.rejected}
            <span className={"mono mut"}>{counts.rejected}</span>
          </button>
          <button className={"chip " + (filter === "expired" ? "on" : "")} onClick={() => setFilter("expired")} style={{"cursor": "pointer", "height": "22px"}} aria-pressed={filter === "expired"}>
            {copy.list.expired}
            <span className={"mono mut"}>{counts.expired}</span>
          </button>
        </div>
        <div className={"pb"}>
          <div className={"gt h"} style={{"gridTemplateColumns": "78px 46px 92px 36px 46px 42px 44px 40px 60px 60px 112px 92px 92px"}}>
            <span>{copy.list.orderID}</span>
            <span>{copy.list.instr}</span>
            <span>{copy.list.strategy}</span>
            <span>{copy.list.side}</span>
            <span>{copy.list.type}</span>
            <span className={"r"}>{copy.list.req}</span>
            <span className={"r"}>{copy.list.filled}</span>
            <span className={"r"}>{copy.list.rem}</span>
            <span className={"r"}>{copy.list.limit}</span>
            <span className={"r"}>{copy.list.avgFill}</span>
            <span>{copy.list.status}</span>
            <span>{copy.list.submitted}</span>
            <span>{copy.list.arrived}</span>
          </div>
          {rows.map(o => (
<div role="button" tabIndex={0} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(o.id); } }} key={o.id} className={"gt" + (o.id === cur?.id ? " on" : "")} onClick={() => select(o.id)} style={{"gridTemplateColumns": "78px 46px 92px 36px 46px 42px 44px 40px 60px 60px 112px 92px 92px"}}>
              <span className={"mono acc"}>{o.id}</span>
              <span className={"b"}>{o.ins}</span>
              <span className={"sec"}>{o.st}</span>
              <span className={sideClass(o.side)}>{o.side}</span>
              <span className={"mono sec"}>{o.ty}</span>
              <span className={"mono r"}>{o.req}</span>
              <span className={"mono r"}>{o.fil}</span>
              <span className={"mono r"}>{o.rem}</span>
              <span className={"mono r"}>{o.lim}</span>
              <span className={"mono r"}>{o.avg}</span>
              <span>
                <i className={"dot"} style={{"background": statusColor[o.status]}} />
                {` ${o.stn}`}
              </span>
              <span className={"mono sec"}>{o.sub}</span>
              <span className={"mono sec"}>{o.arr}</span>
            </div>
))}
        </div>
      </section>
      {cur && <OrderInspector order={cur} copy={copy} />}
    </div>
  </main>;
}
