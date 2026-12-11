import type { AnalyticsData } from "../../src/data/analytics";

export function AnalyticsBreadcrumb({ data }: { data: AnalyticsData }) {
  return <div className={"crumb"}>
    <span>{data.breadcrumb.research}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{data.breadcrumb.analytics}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{data.breadcrumb.run0a3d}</b>
  </div>;
}

export function AnalyticsPanels({ data }: { data: AnalyticsData }) {
  return <main className={"main"} style={{"overflowY": "auto"}}>
    <div className={"bar"}>
      <span className={"ttl"}>{data.header.performanceAnalytics}</span>
      <span className={"mut"} style={{"fontSize": "12px"}}>{data.header.value20250102202607}</span>
      <span className={"sp"} />
      <span className={"sel mono"} style={{"height": "24px"}}>
        {data.header.run0a3dMaCrossV2}
        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"m6 9 6 6 6-6"} />
        </svg>
      </span>
      <span className={"sel"} style={{"height": "24px"}}>
        {data.header.benchmarkSPY}
        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"m6 9 6 6 6-6"} />
        </svg>
      </span>
      <a className={"btn"} href={"/experiments"}>
        <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <circle cx={"6"} cy={"5"} r={"2"} />
          <circle cx={"6"} cy={"19"} r={"2"} />
          <circle cx={"18"} cy={"9"} r={"2"} />
          <path d={"M6 7v10M18 11c0 4-6 3-12 6"} />
        </svg>
        {data.header.compareInExperiments}
      </a>
      <span className={"btn"}>{data.header.exportTearSheet}</span>
    </div>
    <div className={"g1"} style={{"flex": "1", "gridTemplateRows": "340px auto auto 1fr", "minHeight": "1374px"}}>
      <section className={"p "} style={{"height": "100%"}}>
        <div className={"ph"}>
          <span>{data.equitySeries.equityBenchmarkAndDrawdown}</span>
          <span className={"mt"}>{data.equitySeries.alignedTimelineUSD}</span>
          <span className={"sp"} />
          <span className={"xs sec"}>
            <i className={"dot b"} />
            {data.equitySeries.run0a3dMaCrossV2}
          </span>
          <span className={"xs mut"}>{data.equitySeries.spyBenchmark}</span>
        </div>
        <div className={"pb"} style={{}}>
          <div style={{"display": "grid", "gridTemplateRows": "1fr 108px", "height": "100%", "padding": "2px 8px"}}>
            <div>
              <div className={"chart"} style={{"height": "100%"}}>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.7999999999999998 - 6px)"}}>{data.equitySeries.value1015M}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.5999999999999996 - 6px)"}}>{data.equitySeries.value1046M}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.40000000000000036 - 6px)"}}>{data.equitySeries.value1077M}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.20000000000000018 - 6px)"}}>{data.equitySeries.value1108M}</span>
                <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                  <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                    <line x1={"0"} x2={"1000"} y1={"75.0"} y2={"75.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"150.0"} y2={"150.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"225.0"} y2={"225.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <path d={data.equitySeries.path1} fill={"none"} stroke={"#7A8391"} strokeWidth={"1"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} stroke-dasharray={"4 3"} />
                    <path d={data.equitySeries.path2} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1.6"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                  </svg>
                </div>
              </div>
            </div>
            <div>
              <div className={"chart"} style={{"height": "100%"}}>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.6292940559738726 - 6px)"}}>{data.equitySeries.value4}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 1.2585881119477451 - 6px)"}}>{data.equitySeries.value8}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{data.equitySeries.value202501}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.2)", "transform": "translateX(-50%)"}}>{data.equitySeries.value202505}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.4)", "transform": "translateX(-50%)"}}>{data.equitySeries.value202509}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.6)", "transform": "translateX(-50%)"}}>{data.equitySeries.value202601}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.8)", "transform": "translateX(-50%)"}}>{data.equitySeries.value202604}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{data.equitySeries.value202607}</span>
                <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                  <svg viewBox={"0 0 1000 100"} preserveAspectRatio={"none"}>
                    <line x1={"0"} x2={"1000"} y1={"33.0"} y2={"33.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"66.0"} y2={"66.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"100"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"100"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"100"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"100"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <path d={data.equitySeries.path3} fill={"#7A8391"} fillOpacity={".10"} stroke={"none"} />
                    <path d={data.equitySeries.path4} fill={"none"} stroke={"#7A8391"} strokeWidth={"1"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} stroke-dasharray={"4 3"} />
                    <path d={data.equitySeries.path5} fill={"#E06C75"} fillOpacity={".10"} stroke={"none"} />
                    <path d={data.equitySeries.path6} fill={"none"} stroke={"#E06C75"} strokeWidth={"1.2"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className={"g1"} style={{"gridTemplateColumns": "1.25fr 1fr 1fr", "height": "200px", "flex": "none"}}>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.monthlyReturns.monthlyReturns}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "8px 10px"}}>
              <div style={{"display": "grid", "gridTemplateColumns": "34px repeat(12,1fr) 46px", "gap": "2px", "alignItems": "center"}}>
                <span />
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.jan}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.feb}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.mar}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.apr}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.may}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.jun}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.jul}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.aug}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.sep}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.oct}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.nov}</span>
                <span className={"xs mut"} style={{"textAlign": "center"}}>{data.monthlyReturns.dec}</span>
                <span className={"xs mut r"}>{data.monthlyReturns.year}</span>
                <span className={"xs mut"}>{data.monthlyReturns.value2025}</span>
                <div style={{"background": "rgba(52,184,138,0.18)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value06}</div>
                <div style={{"background": "rgba(52,184,138,0.31)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value13}</div>
                <div style={{"background": "rgba(224,108,117,0.12)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value03}</div>
                <div style={{"background": "rgba(52,184,138,0.27)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value11}</div>
                <div style={{"background": "rgba(52,184,138,0.47)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value21}</div>
                <div style={{"background": "rgba(52,184,138,0.29)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value12}</div>
                <div style={{"background": "rgba(52,184,138,0.68)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value32}</div>
                <div style={{"background": "rgba(224,108,117,0.25)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value10}</div>
                <div style={{"background": "rgba(52,184,138,0.18)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value06}</div>
                <div style={{"background": "rgba(224,108,117,0.20)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value07}</div>
                <div style={{"background": "rgba(224,108,117,0.21)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value08}</div>
                <div style={{"background": "rgba(52,184,138,0.10)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value02}</div>
                <span className={"mono r pos"} style={{"fontSize": "11px"}}>{data.monthlyReturns.value75}</span>
                <span className={"xs mut"}>{data.monthlyReturns.value2026}</span>
                <div style={{"background": "rgba(52,184,138,0.23)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value09}</div>
                <div style={{"background": "rgba(52,184,138,0.29)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value12}</div>
                <div style={{"background": "rgba(52,184,138,0.33)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value14}</div>
                <div style={{"background": "rgba(52,184,138,0.68)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value43}</div>
                <div style={{"background": "rgba(52,184,138,0.45)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value20}</div>
                <div style={{"background": "rgba(224,108,117,0.49)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value22}</div>
                <div style={{"background": "rgba(52,184,138,0.21)", "height": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center", "font": "10.5px IBM Plex Mono,monospace", "color": "#E5E7EB"}}>{data.monthlyReturns.value082}</div>
                <div />
                <div />
                <div />
                <div />
                <div />
                <span className={"mono r pos"} style={{"fontSize": "11px"}}>{data.monthlyReturns.value84}</span>
              </div>
              <div className={"xs mut"} style={{"marginTop": "8px"}}>{data.monthlyReturns.monthlyReturnColourIntensityCapped}</div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.returnDistribution.returnDistribution}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "8px 12px", "height": "100%", "display": "flex", "flexDirection": "column"}}>
              <div style={{"flex": "1", "minHeight": "0"}}>
                <svg viewBox={"0 0 300 110"} preserveAspectRatio={"none"} style={{"width": "100%", "height": "100%"}}>
                  <rect x={data.returnDistribution.x1} y={data.returnDistribution.y1} width={data.returnDistribution.width1} height={data.returnDistribution.height1} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x2} y={data.returnDistribution.y2} width={data.returnDistribution.width1} height={data.returnDistribution.height2} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x3} y={data.returnDistribution.y3} width={data.returnDistribution.width1} height={data.returnDistribution.height3} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x4} y={data.returnDistribution.y4} width={data.returnDistribution.width1} height={data.returnDistribution.height4} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x5} y={data.returnDistribution.y5} width={data.returnDistribution.width1} height={data.returnDistribution.height5} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x6} y={data.returnDistribution.y6} width={data.returnDistribution.width1} height={data.returnDistribution.height6} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x7} y={data.returnDistribution.y7} width={data.returnDistribution.width1} height={data.returnDistribution.height7} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x8} y={data.returnDistribution.y8} width={data.returnDistribution.width1} height={data.returnDistribution.height8} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x9} y={data.returnDistribution.y9} width={data.returnDistribution.width1} height={data.returnDistribution.height9} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x10} y={data.returnDistribution.y10} width={data.returnDistribution.width1} height={data.returnDistribution.height10} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x11} y={data.returnDistribution.y11} width={data.returnDistribution.width1} height={data.returnDistribution.height11} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x12} y={data.returnDistribution.y12} width={data.returnDistribution.width1} height={data.returnDistribution.height12} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x13} y={data.returnDistribution.y13} width={data.returnDistribution.width1} height={data.returnDistribution.height13} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x14} y={data.returnDistribution.y14} width={data.returnDistribution.width1} height={data.returnDistribution.height14} fill={"#E06C75"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x15} y={data.returnDistribution.y15} width={data.returnDistribution.width1} height={data.returnDistribution.height15} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x16} y={data.returnDistribution.y16} width={data.returnDistribution.width1} height={data.returnDistribution.height16} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x17} y={data.returnDistribution.y17} width={data.returnDistribution.width1} height={data.returnDistribution.height17} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x18} y={data.returnDistribution.y18} width={data.returnDistribution.width1} height={data.returnDistribution.height18} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x19} y={data.returnDistribution.y19} width={data.returnDistribution.width1} height={data.returnDistribution.height19} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x20} y={data.returnDistribution.y20} width={data.returnDistribution.width1} height={data.returnDistribution.height20} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x21} y={data.returnDistribution.y21} width={data.returnDistribution.width1} height={data.returnDistribution.height21} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x22} y={data.returnDistribution.y22} width={data.returnDistribution.width1} height={data.returnDistribution.height22} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x23} y={data.returnDistribution.y23} width={data.returnDistribution.width1} height={data.returnDistribution.height23} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x24} y={data.returnDistribution.y24} width={data.returnDistribution.width1} height={data.returnDistribution.height24} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x25} y={data.returnDistribution.y25} width={data.returnDistribution.width1} height={data.returnDistribution.height25} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x26} y={data.returnDistribution.y26} width={data.returnDistribution.width1} height={data.returnDistribution.height26} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x27} y={data.returnDistribution.y27} width={data.returnDistribution.width1} height={data.returnDistribution.height27} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.returnDistribution.x28} y={data.returnDistribution.y4} width={data.returnDistribution.width1} height={data.returnDistribution.height4} fill={"#6B9EFF"} fillOpacity={".8"} />
                </svg>
              </div>
              <div style={{"display": "flex", "justifyContent": "space-between"}} className={"xs mut mono"}>
                <span>{data.returnDistribution.value3}</span>
                <span>{data.returnDistribution.value0}</span>
                <span>{data.returnDistribution.value32}</span>
              </div>
              <div className={"xs mut"} style={{"marginTop": "4px"}}>{data.returnDistribution.dailyReturnsN390Skew}</div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.rollingVolatility.rollingVolatility}</span>
            <span className={"mt"}>{data.rollingVolatility.value30DAnn}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "4px 8px", "height": "100%"}}>
              <div className={"chart"} style={{"height": "100%"}}>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.8 - 6px)"}}>{data.rollingVolatility.value60}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.6000000000000001 - 6px)"}}>{data.rollingVolatility.value73}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.3999999999999999 - 6px)"}}>{data.rollingVolatility.value87}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.20000000000000007 - 6px)"}}>{data.rollingVolatility.value101}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{data.rollingVolatility.value2501}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.5)", "transform": "translateX(-50%)"}}>{data.rollingVolatility.value2510}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{data.rollingVolatility.value2607}</span>
                <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                  <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                    <line x1={"0"} x2={"1000"} y1={"75.0"} y2={"75.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"150.0"} y2={"150.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"225.0"} y2={"225.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <path d={data.rollingVolatility.path1} fill={"none"} stroke={"#C9CED6"} strokeWidth={"1.3"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className={"g1"} style={{"gridTemplateColumns": "1.25fr 1fr 1fr", "height": "200px", "flex": "none"}}>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.rollingSharpe.rollingSharpe}</span>
            <span className={"mt"}>{data.rollingSharpe.value90D}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "4px 8px", "height": "100%"}}>
              <div className={"chart"} style={{"height": "100%"}}>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.8 - 6px)"}}>{data.rollingSharpe.value03}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.6000000000000001 - 6px)"}}>{data.rollingSharpe.value06}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.4 - 6px)"}}>{data.rollingSharpe.value10}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.19999999999999996 - 6px)"}}>{data.rollingSharpe.value13}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{data.rollingSharpe.value2504}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.5)", "transform": "translateX(-50%)"}}>{data.rollingSharpe.value2511}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{data.rollingSharpe.value2607}</span>
                <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                  <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                    <line x1={"0"} x2={"1000"} y1={"75.0"} y2={"75.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"150.0"} y2={"150.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"225.0"} y2={"225.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <path d={data.rollingSharpe.path1} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1.3"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                    <path d={data.rollingSharpe.path2} fill={"none"} stroke={"#4f5865"} strokeWidth={"1"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} stroke-dasharray={"3 3"} />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.costBreakdown.executionCostBreakdown}</span>
            <span className={"mt"}>{data.costBreakdown.usd}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div className={"pad"}>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "26px"}}>
                <span className={"sec xs"} style={{"width": "48px"}}>{data.costBreakdown.aapl}</span>
                <div style={{"flex": "1", "display": "flex", "height": "12px", "background": "#1b2029"}}>
                  <i style={{"width": data.costBreakdown.barWidth1, "background": "#6B9EFF"}} />
                  <i style={{"width": data.costBreakdown.barWidth2, "background": "#9AA7BD"}} />
                  <i style={{"width": data.costBreakdown.barWidth3, "background": "#4f5865"}} />
                </div>
                <span className={"mono xs"} style={{"width": "56px", "textAlign": "right"}}>{data.costBreakdown.value6970}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "26px"}}>
                <span className={"sec xs"} style={{"width": "48px"}}>{data.costBreakdown.msft}</span>
                <div style={{"flex": "1", "display": "flex", "height": "12px", "background": "#1b2029"}}>
                  <i style={{"width": data.costBreakdown.barWidth4, "background": "#6B9EFF"}} />
                  <i style={{"width": data.costBreakdown.barWidth5, "background": "#9AA7BD"}} />
                  <i style={{"width": data.costBreakdown.barWidth6, "background": "#4f5865"}} />
                </div>
                <span className={"mono xs"} style={{"width": "56px", "textAlign": "right"}}>{data.costBreakdown.value6550}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "26px"}}>
                <span className={"sec xs"} style={{"width": "48px"}}>{data.costBreakdown.nvda}</span>
                <div style={{"flex": "1", "display": "flex", "height": "12px", "background": "#1b2029"}}>
                  <i style={{"width": data.costBreakdown.barWidth7, "background": "#6B9EFF"}} />
                  <i style={{"width": data.costBreakdown.barWidth8, "background": "#9AA7BD"}} />
                  <i style={{"width": data.costBreakdown.barWidth9, "background": "#4f5865"}} />
                </div>
                <span className={"mono xs"} style={{"width": "56px", "textAlign": "right"}}>{data.costBreakdown.value8372}</span>
              </div>
              <div className={"hr"} />
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "26px"}}>
                <span className={"sec xs"} style={{"width": "48px"}}>{data.costBreakdown.total}</span>
                <div style={{"flex": "1", "display": "flex", "height": "12px", "background": "#1b2029"}}>
                  <i style={{"width": data.costBreakdown.barWidth10, "background": "#6B9EFF"}} />
                  <i style={{"width": data.costBreakdown.barWidth11, "background": "#9AA7BD"}} />
                  <i style={{"width": data.costBreakdown.barWidth12, "background": "#4f5865"}} />
                </div>
                <span className={"mono xs"} style={{"width": "56px", "textAlign": "right"}}>{data.costBreakdown.value21892}</span>
              </div>
              <div style={{"display": "flex", "gap": "12px", "marginTop": "8px"}} className={"xs sec"}>
                <span>
                  <i className={"dot b"} />
                  {data.costBreakdown.fees}
                </span>
                <span>
                  <i className={"dot"} style={{"background": "#9AA7BD"}} />
                  {data.costBreakdown.slippage}
                </span>
                <span>
                  <i className={"dot"} />
                  {data.costBreakdown.spreadCrossed}
                </span>
              </div>
              <div className={"xs mut"} style={{"marginTop": "6px"}}>{data.costBreakdown.costsReduceGrossPL}</div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.fillRateDistribution.fillRateDistribution}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "8px 12px", "height": "100%", "display": "flex", "flexDirection": "column"}}>
              <div style={{"flex": "1", "minHeight": "0"}}>
                <svg viewBox={"0 0 300 110"} preserveAspectRatio={"none"} style={{"width": "100%", "height": "100%"}}>
                  <rect x={data.fillRateDistribution.x1} y={data.fillRateDistribution.y1} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height1} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.fillRateDistribution.x2} y={data.fillRateDistribution.y2} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height2} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.fillRateDistribution.x3} y={data.fillRateDistribution.y2} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height2} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.fillRateDistribution.x4} y={data.fillRateDistribution.y2} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height2} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.fillRateDistribution.x5} y={data.fillRateDistribution.y1} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height1} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.fillRateDistribution.x6} y={data.fillRateDistribution.y1} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height1} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.fillRateDistribution.x7} y={data.fillRateDistribution.y3} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height3} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.fillRateDistribution.x8} y={data.fillRateDistribution.y4} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height4} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.fillRateDistribution.x9} y={data.fillRateDistribution.y5} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height5} fill={"#6B9EFF"} fillOpacity={".8"} />
                  <rect x={data.fillRateDistribution.x10} y={data.fillRateDistribution.y6} width={data.fillRateDistribution.width1} height={data.fillRateDistribution.height6} fill={"#6B9EFF"} fillOpacity={".8"} />
                </svg>
              </div>
              <div style={{"display": "flex", "justifyContent": "space-between"}} className={"xs mut mono"}>
                <span>{data.fillRateDistribution.value0}</span>
                <span>{data.fillRateDistribution.fillRatioPerOrder}</span>
                <span>{data.fillRateDistribution.value100}</span>
              </div>
              <div className={"xs mut"} style={{"marginTop": "4px"}}>{data.fillRateDistribution.value964OfOrders90}</div>
            </div>
          </div>
        </section>
      </div>
      <div className={"g1"} style={{"gridTemplateColumns": "1.2fr 1fr", "flex": "1", "minHeight": "0"}}>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.financialMetrics.financialMetrics}</span>
            <span className={"mt"}>{data.financialMetrics.definitionsInline}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <table className={"t"}>
              <colgroup>
                <col style={{"width": "150px"}} />
                <col style={{"width": "106px"}} />
                <col style={{"width": "90px"}} />
                <col style={{"width": ""}} />
              </colgroup>
              <thead>
                <tr>
                  <th className={""}>{data.financialMetrics.metric}</th>
                  <th className={"r"}>{data.financialMetrics.strategy}</th>
                  <th className={"r"}>{data.financialMetrics.benchmark}</th>
                  <th className={""}>{data.financialMetrics.definition}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={""}>{data.financialMetrics.totalReturn}</td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{data.financialMetrics.value931}</span>
                  </td>
                  <td className={"r mono"}>{data.financialMetrics.value788}</td>
                  <td className={""}>{data.financialMetrics.endEquityStartEquity1}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.annualizedReturn}</td>
                  <td className={"r mono"}>{data.financialMetrics.value607}</td>
                  <td className={"r mono"}>{data.financialMetrics.value513}</td>
                  <td className={""}>{data.financialMetrics.geometric252SessionsYr}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.sharpeRatio}</td>
                  <td className={"r mono"}>{data.financialMetrics.value078}</td>
                  <td className={"r mono"}>{data.financialMetrics.value069}</td>
                  <td className={""}>{data.financialMetrics.meanExcessReturnAnnualizedRf}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.sortinoRatio}</td>
                  <td className={"r mono"}>{data.financialMetrics.value104}</td>
                  <td className={"r mono"}>{data.financialMetrics.value088}</td>
                  <td className={""}>{data.financialMetrics.meanExcessReturnDownside}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.maximumDrawdown}</td>
                  <td className={"r mono"}>
                    <span className={"neg"}>{data.financialMetrics.value940}</span>
                  </td>
                  <td className={"r mono"}>{data.financialMetrics.value812}</td>
                  <td className={""}>{data.financialMetrics.largestPeakToTroughEquity}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.profitFactor}</td>
                  <td className={"r mono"}>{data.financialMetrics.value131}</td>
                  <td className={"r mono"}>{data.financialMetrics.display.display}</td>
                  <td className={""}>{data.financialMetrics.grossProfitGrossLossClosed}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.winRate}</td>
                  <td className={"r mono"}>{data.financialMetrics.value518}</td>
                  <td className={"r mono"}>{data.financialMetrics.display.display}</td>
                  <td className={""}>{data.financialMetrics.winningClosedTradesAllClosed}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.realizedPL}</td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{data.financialMetrics.value61420}</span>
                  </td>
                  <td className={"r mono"}>{data.financialMetrics.display.display}</td>
                  <td className={""}>{data.financialMetrics.closedTradesAfterFees}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.unrealizedPL}</td>
                  <td className={"r mono"}>
                    <span className={"pos"}>{data.financialMetrics.value31670}</span>
                  </td>
                  <td className={"r mono"}>{data.financialMetrics.display.display}</td>
                  <td className={""}>{data.financialMetrics.openPositionsMarkedToLast}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.portfolioTurnover}</td>
                  <td className={"r mono"}>{data.financialMetrics.value78}</td>
                  <td className={"r mono"}>{data.financialMetrics.display.display}</td>
                  <td className={""}>{data.financialMetrics.tradedNotionalAverageEquity}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.betaAlphaAnn}</td>
                  <td className={"r mono"}>{data.financialMetrics.value06209}</td>
                  <td className={"r mono"}>{data.financialMetrics.display.display}</td>
                  <td className={""}>{data.financialMetrics.olsOnDailyExcessReturns}</td>
                </tr>
                <tr>
                  <td className={""}>{data.financialMetrics.informationRatio}</td>
                  <td className={"r mono"}>
                    <span className={"mut"}>{data.financialMetrics.nA.display}</span>
                  </td>
                  <td className={"r mono"}>{data.financialMetrics.display2.display}</td>
                  <td className={""}>{data.financialMetrics.unavailableNeeds24MonthlyObs.display}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.executionMetrics.executionMetrics}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <table className={"t"}>
              <colgroup>
                <col style={{"width": "190px"}} />
                <col style={{"width": "90px"}} />
                <col style={{"width": ""}} />
              </colgroup>
              <thead>
                <tr>
                  <th className={""}>{data.executionMetrics.metric}</th>
                  <th className={"r"}>{data.executionMetrics.value}</th>
                  <th className={""}>{data.executionMetrics.definition}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={""}>{data.executionMetrics.fillRate}</td>
                  <td className={"r mono"}>{data.executionMetrics.value964}</td>
                  <td className={""}>{data.executionMetrics.filledQtyRequestedQty}</td>
                </tr>
                <tr>
                  <td className={""}>{data.executionMetrics.partialFillFrequency}</td>
                  <td className={"r mono"}>{data.executionMetrics.value41}</td>
                  <td className={""}>{data.executionMetrics.ordersWith0FillRequest}</td>
                </tr>
                <tr>
                  <td className={""}>{data.executionMetrics.orderCompletionRate}</td>
                  <td className={"r mono"}>{data.executionMetrics.value976}</td>
                  <td className={""}>{data.executionMetrics.ordersReachingAFilledTerminal}</td>
                </tr>
                <tr>
                  <td className={""}>
                    {data.executionMetrics.executionLatency}
                    <span className={"tag syn"}>{data.executionMetrics.sim}</span>
                  </td>
                  <td className={"r mono"}>{data.executionMetrics.value0Ms}</td>
                  <td className={""}>{data.executionMetrics.configuredSimulatedOrderLatency}</td>
                </tr>
                <tr>
                  <td className={""}>{data.executionMetrics.transactionFees}</td>
                  <td className={"r mono"}>{data.executionMetrics.value9812}</td>
                  <td className={""}>{data.executionMetrics.value00035ShMin0}</td>
                </tr>
                <tr>
                  <td className={""}>{data.executionMetrics.slippageModeled}</td>
                  <td className={"r mono"}>{data.executionMetrics.value7430}</td>
                  <td className={""}>{data.executionMetrics.fillPriceVsDecisionTime}</td>
                </tr>
                <tr>
                  <td className={""}>{data.executionMetrics.rejectionRate}</td>
                  <td className={"r mono"}>{data.executionMetrics.value05}</td>
                  <td className={""}>{data.executionMetrics.riskPolicyRejectionsOrders}</td>
                </tr>
                <tr>
                  <td className={""}>{data.executionMetrics.cancelExpireRate}</td>
                  <td className={"r mono"}>{data.executionMetrics.value19}</td>
                  <td className={""}>{data.executionMetrics.iocExpiriesAndUserCancels}</td>
                </tr>
                <tr>
                  <td className={""}>{data.executionMetrics.medianTimeToFill}</td>
                  <td className={"r mono"}>
                    <span className={"mut"}>{data.executionMetrics.nA.display}</span>
                  </td>
                  <td className={""}>{data.executionMetrics.unavailableLatencyIs0Ms.display}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  </main>;
}
