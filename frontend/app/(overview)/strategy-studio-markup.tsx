"use client";

import { useState, type ChangeEvent } from "react";

export function StrategyStudioBreadcrumb() {
  return <div className={"crumb"}>
    <span>{"Research"}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{"Strategy Studio"}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{"ma_cross_v3"}</b>
  </div>;
}

export function StrategyStudioPanels() {
  const [tab, setTab] = useState<"va" | "lg" | "te" | "ep">("va");
  const [fast, setFast] = useState("20");
  const [slow, setSlow] = useState("50");
  const onFast = (event: ChangeEvent<HTMLInputElement>) => setFast(event.target.value);
  const onSlow = (event: ChangeEvent<HTMLInputElement>) => setSlow(event.target.value);
  const ok = Number.parseInt(fast, 10) < Number.parseInt(slow, 10);
  const bad = !ok;
  return <main className={"main"}>
    <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "238px 1fr 296px", "gridTemplateRows": "1fr 190px"}}>
      <div style={{"display": "flex", "flexDirection": "column", "minHeight": "0", "background": "#13161B", "overflow": "auto"}}>
        <div style={{"padding": "6px 8px", "borderBottom": "1px solid #282D35", "display": "flex", "gap": "6px"}}>
          <div className={"in"} style={{"flex": "1", "color": "#7A8391", "display": "flex", "alignItems": "center", "gap": "6px"}}>
            <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <circle cx={"11"} cy={"11"} r={"6"} />
              <path d={"m20 20-4.2-4.2"} />
            </svg>
            {"Search strategies"}
          </div>
          <span className={"btn sm"}>
            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 5v14M5 12h14"} />
            </svg>
            {"New"}
          </span>
        </div>
        <div className={"ctxs"} style={{"paddingTop": "10px"}}>{"Saved strategies"}</div>
        <div className={"ni on"} style={{"margin": "0 6px"}}>
          <span style={{"display": "flex", "gap": "7px", "alignItems": "center"}}>
            <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"} />
              <path d={"M14 3v5h5"} />
            </svg>
            {"ma_cross_v3"}
          </span>
          <span className={"mono xs mut"}>{"v3"}</span>
        </div>
        <div className={"ni "} style={{"margin": "0 6px"}}>
          <span style={{"display": "flex", "gap": "7px", "alignItems": "center"}}>
            <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"} />
              <path d={"M14 3v5h5"} />
            </svg>
            {"mean_rev_zscore_v2"}
          </span>
          <span className={"mono xs mut"}>{"v2"}</span>
        </div>
        <div className={"ni "} style={{"margin": "0 6px"}}>
          <span style={{"display": "flex", "gap": "7px", "alignItems": "center"}}>
            <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"} />
              <path d={"M14 3v5h5"} />
            </svg>
            {"momentum_12_1"}
          </span>
          <span className={"mono xs mut"}>{"v1"}</span>
        </div>
        <div className={"ni "} style={{"margin": "0 6px"}}>
          <span style={{"display": "flex", "gap": "7px", "alignItems": "center"}}>
            <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"} />
              <path d={"M14 3v5h5"} />
            </svg>
            {"xgb_signal_v7"}
          </span>
          <span className={"mono xs mut"}>{"ML"}</span>
        </div>
        <div className={"ctxs"}>{"Versions · ma_cross_v3"}</div>
        <div style={{"display": "flex", "gap": "8px", "padding": "3px 14px", "fontSize": "12px"}}>
          <span className={"mono acc"}>{"v3"}</span>
          <span className={"mut"} style={{"flex": "1"}}>{"size_pct param"}</span>
          <span className={"mono xs mut"}>{"4e1a9c"}</span>
        </div>
        <div style={{"display": "flex", "gap": "8px", "padding": "3px 14px", "fontSize": "12px"}}>
          <span className={"mono sec"}>{"v2"}</span>
          <span className={"mut"} style={{"flex": "1"}}>{"IOC orders"}</span>
          <span className={"mono xs mut"}>{"88b2f0"}</span>
        </div>
        <div style={{"display": "flex", "gap": "8px", "padding": "3px 14px", "fontSize": "12px"}}>
          <span className={"mono sec"}>{"v1"}</span>
          <span className={"mut"} style={{"flex": "1"}}>{"initial"}</span>
          <span className={"mono xs mut"}>{"1c07de"}</span>
        </div>
        <div className={"ctxs"}>{"Built-in templates"}</div>
        <div className={"ni"} style={{"margin": "0 6px"}}>
          <span>{"Moving-average crossover"}</span>
        </div>
        <div className={"ni"} style={{"margin": "0 6px"}}>
          <span>{"Momentum"}</span>
        </div>
        <div className={"ni"} style={{"margin": "0 6px"}}>
          <span>{"Mean reversion"}</span>
        </div>
        <div className={"ni"} style={{"margin": "0 6px"}}>
          <span>{"ML signal (XGBoost)"}</span>
        </div>
      </div>
      <div style={{"display": "flex", "flexDirection": "column", "minHeight": "0", "background": "#0F1217"}}>
        <div className={"tb"}>
          <span className={"btn pri"} style={{"gap": "6px"}}>
            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M7 5v14l11-7z"} />
            </svg>
            {"Run Backtest"}
          </span>
          <span className={"btn"}>{"Save"}</span>
          <span className={"btn"}>
            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"m5 12 5 5 9-10"} />
            </svg>
            {"Validate"}
          </span>
          <a className={"btn"} href={"/experiments"}>
            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <circle cx={"6"} cy={"5"} r={"2"} />
              <circle cx={"6"} cy={"19"} r={"2"} />
              <circle cx={"18"} cy={"9"} r={"2"} />
              <path d={"M6 7v10M18 11c0 4-6 3-12 6"} />
            </svg>
            {"Compare Versions"}
          </a>
          <span className={"sp"} style={{"flex": "1"}} />
          <span className={"xs mut"}>{"v3 · 2 changes since save"}</span>
          <span className={"chip"}>
            <i className={"dot g"} />
            {" Validated 14:02"}
          </span>
        </div>
        <div className={"tabs"} style={{"padding": "0"}}>
          <span className={"tab on"} style={{"borderRight": "1px solid #282D35", "gap": "8px"}}>
            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"} />
              <path d={"M14 3v5h5"} />
            </svg>
            {"ma_cross.py"}
          </span>
          <span className={"tab"} style={{"borderRight": "1px solid #282D35"}}>{"params.yaml"}</span>
          <span className={"tab"} style={{"borderRight": "1px solid #282D35"}}>{"README.md"}</span>
          <span className={"sp"} style={{"flex": "1"}} />
          <span className={"xs mut"} style={{"alignSelf": "center", "paddingRight": "10px"}}>{"Python 3.12 · mrl-sdk 0.9"}</span>
        </div>
        <div style={{"background": "#1a1610", "borderBottom": "1px solid #4a3f24", "padding": "5px 12px", "fontSize": "11.5px", "color": "#D6A454", "display": "flex", "gap": "8px", "alignItems": "center"}}>
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
            <path d={"M12 4 2.5 20h19zM12 10v5M12 17.5v.5"} />
          </svg>
          <span>{"Custom code runs only in an isolated worker sandbox, which is not enabled for this workspace. Validation is static (AST + SDK contract). Templates and parameters run today."}</span>
          <span className={"sp"} style={{"flex": "1"}} />
          <span className={"btn sm dis"}>{"Request sandbox"}</span>
        </div>
        <div style={{"flex": "1", "minHeight": "0", "overflow": "auto", "padding": "8px 0", "background": "#0F1217"}}>
          <div className={"code"}>
            <div>
              <span className={"ln"}>{"1"}</span>
              <span className={"kw"}>{"from"}</span>
              {" mrl.sdk "}
              <span className={"kw"}>{"import"}</span>
              {" Strategy, Context, Bar, param, sma"}
            </div>
            <div>
              <span className={"ln"}>{"2"}</span>
            </div>
            <div>
              <span className={"ln"}>{"3"}</span>
              <span className={"kw"}>{"class"}</span>
              {" MACross(Strategy):"}
            </div>
            <div>
              <span className={"ln"}>{"4"}</span>
              {"    "}
              <span className={"st"}>{"\"\""}</span>
              <span className={"st"}>{"\"Moving-average crossover. Long when fast SMA > slow SMA.\""}</span>
              <span className={"st"}>{"\"\""}</span>
            </div>
            <div>
              <span className={"ln"}>{"5"}</span>
              {"    fast = param("}
              <span className={"st"}>{"\"fast_window\""}</span>
              {", default="}
              <span className={"nm"}>{"20"}</span>
              {", min="}
              <span className={"nm"}>{"2"}</span>
              {", max="}
              <span className={"nm"}>{"100"}</span>
              {")"}
            </div>
            <div>
              <span className={"ln"}>{"6"}</span>
              {"    slow = param("}
              <span className={"st"}>{"\"slow_window\""}</span>
              {", default="}
              <span className={"nm"}>{"50"}</span>
              {", min="}
              <span className={"nm"}>{"5"}</span>
              {", max="}
              <span className={"nm"}>{"250"}</span>
              {")"}
            </div>
            <div>
              <span className={"ln"}>{"7"}</span>
              {"    size_pct = param("}
              <span className={"st"}>{"\"size_pct_equity\""}</span>
              {", default="}
              <span className={"nm"}>{"2.0"}</span>
              {")"}
            </div>
            <div>
              <span className={"ln"}>{"8"}</span>
            </div>
            <div>
              <span className={"ln"}>{"9"}</span>
              {"    "}
              <span className={"kw"}>{"def"}</span>
              {" "}
              <span className={"fn"}>{"on_bar"}</span>
              {"("}
              <span className={"kw"}>{"self"}</span>
              {", ctx: Context, bar: Bar):"}
            </div>
            <div>
              <span className={"ln"}>{"10"}</span>
              {"        f = sma(ctx.closes(bar.symbol), "}
              <span className={"kw"}>{"self"}</span>
              {".fast)"}
            </div>
            <div>
              <span className={"ln"}>{"11"}</span>
              {"        s = sma(ctx.closes(bar.symbol), "}
              <span className={"kw"}>{"self"}</span>
              {".slow)"}
            </div>
            <div>
              <span className={"ln"}>{"12"}</span>
              {"        "}
              <span className={"kw"}>{"if"}</span>
              {" f is "}
              <span className={"kw"}>{"None"}</span>
              {" "}
              <span className={"kw"}>{"or"}</span>
              {" s is "}
              <span className={"kw"}>{"None"}</span>
              {":"}
            </div>
            <div>
              <span className={"ln"}>{"13"}</span>
              {"            "}
              <span className={"kw"}>{"return"}</span>
              {"                        "}
              <span className={"cm"}>{"# warm-up"}</span>
            </div>
            <div>
              <span className={"ln"}>{"14"}</span>
              {"        pos = ctx.position(bar.symbol)"}
            </div>
            <div>
              <span className={"ln"}>{"15"}</span>
              {"        "}
              <span className={"kw"}>{"if"}</span>
              {" f > s "}
              <span className={"kw"}>{"and"}</span>
              {" pos <= "}
              <span className={"nm"}>{"0"}</span>
              {":"}
            </div>
            <div>
              <span className={"ln"}>{"16"}</span>
              {"            qty = ctx.size_by_equity(bar.symbol, "}
              <span className={"kw"}>{"self"}</span>
              {".size_pct)"}
            </div>
            <div>
              <span className={"ln"}>{"17"}</span>
              {"            ctx.submit(bar.symbol, "}
              <span className={"st"}>{"\"BUY\""}</span>
              {", qty, limit=bar.ask, tif="}
              <span className={"st"}>{"\"IOC\""}</span>
              {")"}
            </div>
            <div>
              <span className={"ln"}>{"18"}</span>
              {"        "}
              <span className={"kw"}>{"elif"}</span>
              {" f < s "}
              <span className={"kw"}>{"and"}</span>
              {" pos > "}
              <span className={"nm"}>{"0"}</span>
              {":"}
            </div>
            <div>
              <span className={"ln"}>{"19"}</span>
              {"            ctx.submit(bar.symbol, "}
              <span className={"st"}>{"\"SELL\""}</span>
              {", pos, limit=bar.bid, tif="}
              <span className={"st"}>{"\"IOC\""}</span>
              {")"}
            </div>
            <div>
              <span className={"ln"}>{"20"}</span>
            </div>
            <div>
              <span className={"ln"}>{"21"}</span>
              {"    "}
              <span className={"kw"}>{"def"}</span>
              {" "}
              <span className={"fn"}>{"on_fill"}</span>
              {"("}
              <span className={"kw"}>{"self"}</span>
              {", ctx: Context, fill):"}
            </div>
            <div>
              <span className={"ln"}>{"22"}</span>
              {"        ctx.log("}
              <span className={"st"}>{"\"fill\""}</span>
              {", fill.order_id, fill.qty, fill.price)"}
            </div>
          </div>
          {bad && <>
<div style={{"background": "rgba(224,108,117,.12)", "boxShadow": "inset 2px 0 0 #E06C75", "color": "#E06C75", "padding": "2px 12px 2px 52px", "font": "11.5px IBM Plex Mono,monospace", "marginTop": "2px"}}>{"params: fast_window must be < slow_window"}</div>
</>}
        </div>
      </div>
      <div style={{"gridRow": "1/3", "background": "#13161B", "overflow": "auto"}}>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{"Parameter inspector"}</span>
            <span className={"mt"}>{"ma_cross_v3 · v3"}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div className={"pad"}>
              <div className={"hd"}>{"Strategy parameters"}</div>
              <div className={"kv"} style={{"gridTemplateColumns": "1fr 84px", "rowGap": "6px", "alignItems": "center"}}>
                <div>{"fast_window"}</div>
                <input className={"in m r"} style={{"textAlign": "right"}} value={fast} onChange={onFast} aria-label={"fast_window"} />
                <div>{"slow_window"}</div>
                <input className={"in m"} style={{"textAlign": "right"}} value={slow} onChange={onSlow} aria-label={"slow_window"} />
                <div>{"signal_threshold"}</div>
                <input className={"in m"} style={{"textAlign": "right"}} defaultValue={"0.00"} aria-label={"signal_threshold"} />
              </div>
              <div className={"hr"} />
              <div className={"hd"}>{"Position sizing"}</div>
              <div className={"kv "}>
                <div>{"Method"}</div>
                <div>{"pct equity"}</div>
                <div>{"size_pct_equity"}</div>
                <div>{"2.0 %"}</div>
                <div>{"Max position"}</div>
                <div>{"500 sh"}</div>
                <div>{"Lot rounding"}</div>
                <div>{"1"}</div>
              </div>
              <div className={"hr"} />
              <div className={"hd"}>{"Instruments"}</div>
              <div style={{"display": "flex", "gap": "5px", "flexWrap": "wrap"}}>
                <span className={"chip on"}>{"AAPL"}</span>
                <span className={"chip on"}>{"MSFT"}</span>
                <span className={"chip on"}>{"NVDA"}</span>
                <span className={"chip"}>{"+ add"}</span>
              </div>
              <div className={"hr"} />
              <div className={"hd"}>{"Risk configuration"}</div>
              <div className={"kv "}>
                <div>{"Profile"}</div>
                <div>{"conservative"}</div>
                <div>{"Max order value"}</div>
                <div>{"$50,000"}</div>
                <div>{"Max order rate"}</div>
                <div>{"2 / 500 ms"}</div>
                <div>{"Daily loss limit"}</div>
                <div>{"$5,000"}</div>
              </div>
              <div className={"hr"} />
              <div className={"hd"}>{"Model"}</div>
              <div className={"kv "}>
                <div>{"Signal model"}</div>
                <div>{"none (rule-based)"}</div>
              </div>
              <div className={"xs mut"} style={{"marginTop": "8px"}}>
                {"Select a registered model to use ML signals. "}
                <a className={"acc"} href={"/mlresearch"}>{"Open ML Research"}</a>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div style={{"gridColumn": "1/3", "minHeight": "0"}}>
        <div className={"p"} style={{"height": "100%"}}>
          <div className={"tabs "}>
            <button className={"tab " + (tab === "va" ? "on" : "")} onClick={() => setTab("va")}>
              {"Validation "}
              <span className={"ct"}>{"1"}</span>
            </button>
            <button className={"tab " + (tab === "lg" ? "on" : "")} onClick={() => setTab("lg")}>{"Strategy logs"}</button>
            <button className={"tab " + (tab === "te" ? "on" : "")} onClick={() => setTab("te")}>
              {"Test results "}
              <span className={"ct"}>{"4"}</span>
            </button>
            <button className={"tab " + (tab === "ep" ? "on" : "")} onClick={() => setTab("ep")}>{"Execution preview"}</button>
          </div>
          <div className={"pb"}>
            {tab === "va" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                <div style={{"padding": "8px 12px", "fontSize": "12px"}}>
                  {bad && <>
<div className={"neg"} style={{"display": "flex", "gap": "8px"}}>
                      <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M6 6l12 12M18 6 6 18"} />
                      </svg>
                      <span>
                        {"1 error · params.yaml · fast_window ("}
                        <span className={"mono"}>{fast}</span>
                        {") must be less than slow_window ("}
                        <span className={"mono"}>{slow}</span>
                        {")"}
                      </span>
                    </div>
</>}
                  {ok && <>
<div className={"pos"} style={{"display": "flex", "gap": "8px"}}>
                      <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"m5 12 5 5 9-10"} />
                      </svg>
                      <span>{"Validation passed · 0 errors · 1 warning"}</span>
                    </div>
</>}
                  <div className={"wrn"} style={{"display": "flex", "gap": "8px", "marginTop": "5px"}}>
                    <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <path d={"M12 4 2.5 20h19zM12 10v5M12 17.5v.5"} />
                    </svg>
                    <span>{"ma_cross.py:19 · limit price equals touch; IOC orders may be cancelled under latency"}</span>
                  </div>
                  <div className={"mut"} style={{"display": "flex", "gap": "8px", "marginTop": "5px"}}>
                    <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <path d={"m5 12 5 5 9-10"} />
                    </svg>
                    <span>{"SDK contract · on_bar, on_fill signatures · imports allow-listed (mrl.sdk)"}</span>
                  </div>
                </div>
              </div>
</>}
            {tab === "lg" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                <div className={"pad mono xs sec"} style={{"lineHeight": "1.7"}}>
                  {"14:02:11 INFO  validate ma_cross_v3@v3 → ok (118 ms)"}
                  <br />
                  {"14:02:11 INFO  param_schema fast_window[2,100] slow_window[5,250]"}
                  <br />
                  {"14:03:40 INFO  preview ma_cross_v3 AAPL 2026-07-06 → 7 decisions, 4 orders"}
                  <br />
                  {"14:03:40 WARN  order IOC limit == touch (ord_prev_3)"}
                  <br />
                  {"14:05:02 INFO  save v3 → 4e1a9c"}
                </div>
              </div>
</>}
            {tab === "te" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                <table className={"t dn"}>
                  <thead>
                    <tr>
                      <th className={""}>{"Test"}</th>
                      <th className={""}>{"Result"}</th>
                      <th className={"r"}>{"Duration"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={""}>{"warm-up emits no orders"}</td>
                      <td className={""}>
                        <span className={"pos"}>{"pass"}</span>
                      </td>
                      <td className={"r mono"}>{"12 ms"}</td>
                    </tr>
                    <tr>
                      <td className={""}>{"no short when pos > 0 flat"}</td>
                      <td className={""}>
                        <span className={"pos"}>{"pass"}</span>
                      </td>
                      <td className={"r mono"}>{"8 ms"}</td>
                    </tr>
                    <tr>
                      <td className={""}>{"size rounds to lot"}</td>
                      <td className={""}>
                        <span className={"pos"}>{"pass"}</span>
                      </td>
                      <td className={"r mono"}>{"5 ms"}</td>
                    </tr>
                    <tr>
                      <td className={""}>{"sdk signature check"}</td>
                      <td className={""}>
                        <span className={"pos"}>{"pass"}</span>
                      </td>
                      <td className={"r mono"}>{"3 ms"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
</>}
            {tab === "ep" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                <table className={"t dn"}>
                  <thead>
                    <tr>
                      <th className={""}>{"Sim time"}</th>
                      <th className={""}>{"Symbol"}</th>
                      <th className={""}>{"Decision"}</th>
                      <th className={""}>{"Order"}</th>
                      <th className={"r"}>{"Qty"}</th>
                      <th className={"r"}>{"Limit"}</th>
                      <th className={""}>{"TIF"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={""}>{"14:32:07.412"}</td>
                      <td className={""}>{"AAPL"}</td>
                      <td className={""}>{"fast 214.29 > slow 213.97"}</td>
                      <td className={""}>{"BUY"}</td>
                      <td className={"r mono"}>{"100"}</td>
                      <td className={"r mono"}>{"214.33"}</td>
                      <td className={""}>{"IOC"}</td>
                    </tr>
                    <tr>
                      <td className={""}>{"14:48:20.001"}</td>
                      <td className={""}>{"AAPL"}</td>
                      <td className={""}>{"fast < slow"}</td>
                      <td className={""}>{"SELL"}</td>
                      <td className={"r mono"}>{"100"}</td>
                      <td className={"r mono"}>{"214.40"}</td>
                      <td className={""}>{"IOC"}</td>
                    </tr>
                    <tr>
                      <td className={""}>{"15:03:12.230"}</td>
                      <td className={""}>{"MSFT"}</td>
                      <td className={""}>{"fast 422.8 > slow 421.6"}</td>
                      <td className={""}>{"BUY"}</td>
                      <td className={"r mono"}>{"47"}</td>
                      <td className={"r mono"}>{"423.90"}</td>
                      <td className={""}>{"IOC"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
</>}
          </div>
        </div>
      </div>
    </div>
  </main>;
}
