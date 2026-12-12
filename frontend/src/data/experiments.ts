export type EventId = "a1" | "a2" | "a3" | "a4" | "a5" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7";

export interface EventDetail {
  run: string;
  badgeClass: string;
  title: string;
  timestamp: string;
  explanation: string;
  marketTitle: string;
  market: { label: string; value: string }[];
}

export interface TimelineEvent extends EventDetail {
  id: EventId;
  lane: "Market" | "Strategy" | "Order" | "Execution";
  letter: string;
  position: string;
  markerTitle: string;
  markerColor: string;
  markerBorder: string;
  markerRadius: string;
  markerBackground: string;
  delta: string;
  label: string;
  rowColor: string;
}

interface ComparisonBreadcrumb {
  research: string;
  experiments: string;
  compare: string;
  run0a41Run0a42: string;
}

interface ComparisonToolbar {
  runABaseline: string;
  display: string;
  runB: string;
  compare: string;
  saveComparison: string;
  controlledComparison1Of31: string;
  sameStrategyV3: string;
  sameDatasetV14: string;
  sameSeed42: string;
}

interface ConfigDiff {
  configurationDiff: string;
  changedOnly: string;
  changed: string;
  allParameters: string;
  a: string;
  run0a41: string;
  b: string;
  run0a42: string;
  execution: string;
  value24: string;
  executionFeePerShare0: string;
  value25: string;
  executionFeeMin035: string;
  value26: string;
  executionLatencyMs: string;
  value0: string;
  value27: string;
  executionSlippageNone: string;
  value28: string;
  executionPartialFillsTrue: string;
  executionLatencyMs2: string;
  value250: string;
  value30UnchangedParametersHiddenStrategy: string;
  strategyNameMaCrossV3: string;
  strategyVersionV3: string;
  datasetUsEqL1V14: string;
  instrumentsAAPLMSFTNVDA: string;
  riskProfileConservative: string;
  seed42: string;
}

interface MetricComparisonRow {
  label: string;
  runA: string;
  runB: string;
  delta: string;
  deltaClass: string;
}

interface MetricComparison {
  performanceComparison: string;
  bA: string;
  metric: string;
  aRun0a41: string;
  bRun0a42: string;
  bA2: string;
  executionCostSharesNotFilled: string;
  a: string;
  value2310Sh: string;
  b: string;
  value16102Sh: string;
  rows: MetricComparisonRow[];
}

interface FirstDivergence {
  firstDivergenceInspector: string;
  rootCAUSECANDIDATE: string;
  firstDivergentOrder: string;
  ord7f3a: string;
  buyAAPLLMT21433: string;
  value100: string;
  display: string;
  value40: string;
  sharesFilled: string;
  aBRequested100: string;
  orderIndex: string;
  value38Of412: string;
  submittedBoth: string;
  value143207412: string;
  arrivedA: string;
  value1432074120: string;
  arrivedB: string;
  value143207662250: string;
  liquidityAtSubmit: string;
  value100Sh: string;
  liquidityAtArrivalA: string;
  liquidityAtArrivalB: string;
  value40Sh: string;
  remainingB: string;
  value60ExpiredIOC: string;
  relevantMarketEvents: string;
  value07412: string;
  quoteAsk21432100: string;
  value07511: string;
  trade6021432Other: string;
  value07512: string;
  quoteAsk2143240: string;
}

interface OverlaidSeries {
  equityAndDrawdownOverlaid: string;
  orders137Identical: string;
  a: string;
  value0Ms: string;
  b: string;
  value250Ms: string;
  display: string;
  value09997M: string;
  value10064M: string;
  value10130M: string;
  value10197M: string;
  path: string;
  path2: string;
  firstDivergenceOrd7f3a: string;
  value025: string;
  value050: string;
  value0706: string;
  value0707: string;
  value0709: string;
  value0710: string;
  value0713: string;
  value0714: string;
  path3: string;
  path4: string;
  path5: string;
  path6: string;
}

interface RunPerformanceSummary {
  runPerformance: string;
  compact: string;
  returnAB: string;
  value184: string;
  display: string;
  value110: string;
  sharpeAB: string;
  value212131: string;
  drawdownAB: string;
  value068079: string;
  fillRateAB: string;
  value971786: string;
  divergentOrders: string;
  value61Of412: string;
  missedQty: string;
  value13792Sh: string;
}

interface Timeline {
  synchronizedEventTimelines: string;
  ord7f3a143207: string;
  qQuoteLLiquidityD: string;
  simT: string;
  value0Ms: string;
  value99Ms: string;
  value200Ms: string;
  value300Ms: string;
  a: string;
  run0a41: string;
  latency0Ms: string;
  market: string;
  strategy: string;
  order: string;
  execution: string;
  b: string;
  run0a42: string;
  latency250Ms: string;
  ask100: string;
  ask40: string;
  inTransit250Ms: string;
  runAEvents: string;
  runBEvents: string;
  initialEventId: EventId;
  events: Record<EventId, TimelineEvent>;
}

interface EvidenceCopy {
  evidenceInspector: string;
  selectedEvent: string;
  explanationFromRecordedEvents: string;
  theOnlyDifferingParameterIs: string;
  executionLatencyMs: string;
  inRunBTheOrder: string;
  e1: string;
  seq88214030: string;
  e2: string;
  ord7f3aLifecycle: string;
  e3: string;
  matchingAtArrivalThisExplains: string;
  exchange: string;
  orderDetails: string;
  replay: string;
  portfolio: string;
  aiResearch: string;
  createControlledExperiment: string;
}

interface RunRef {
  badge: string;
  id: string;
  strategy: string;
  latency: string;
}

export interface ComparisonData {
  source: "synthetic";
  breadcrumb: ComparisonBreadcrumb;
  toolbar: ComparisonToolbar;
  configDiff: ConfigDiff;
  metricComparison: MetricComparison;
  firstDivergence: FirstDivergence;
  overlaidSeries: OverlaidSeries;
  runPerformanceSummary: RunPerformanceSummary;
  timeline: Timeline;
  evidence: EvidenceCopy;
  runA: RunRef;
  runB: RunRef;
}

export interface ExperimentsDataSource {
  getComparison(runAId: string, runBId: string): Promise<ComparisonData>;
}

export const comparisonRunIds = ["run_0a41", "run_0a42"] as const;

const fixture: ComparisonData = {
  source: "synthetic",
  breadcrumb: {
    "research": "Research",
    "experiments": "Experiments",
    "compare": "Compare",
    "run0a41Run0a42": "run_0a41 ↔ run_0a42"
  },
  toolbar: {
    "runABaseline": "Run A (baseline)",
    "display": "↔",
    "runB": "Run B",
    "compare": "Compare",
    "saveComparison": "Save comparison",
    "controlledComparison1Of31": "Controlled comparison · 1 of 31 parameters differ",
    "sameStrategyV3": "same strategy v3",
    "sameDatasetV14": "same dataset v14",
    "sameSeed42": "same seed 42"
  },
  configDiff: {
    "configurationDiff": "Configuration diff",
    "changedOnly": "changed only",
    "changed": "Changed",
    "allParameters": "All parameters",
    "a": "A",
    "run0a41": "run_0a41",
    "b": "B",
    "run0a42": "run_0a42",
    "execution": "@@ execution @@",
    "value24": "24",
    "executionFeePerShare0": "  execution.fee.per_share: 0.0035",
    "value25": "25",
    "executionFeeMin035": "  execution.fee.min: 0.35",
    "value26": "26",
    "executionLatencyMs": "-  execution.latency_ms: ",
    "value0": "0",
    "value27": "27",
    "executionSlippageNone": "  execution.slippage: none",
    "value28": "28",
    "executionPartialFillsTrue": "  execution.partial_fills: true",
    "executionLatencyMs2": "+  execution.latency_ms: ",
    "value250": "250",
    "value30UnchangedParametersHiddenStrategy": "⋯ 30 unchanged parameters hidden (strategy, dataset, instruments, risk, seed)",
    "strategyNameMaCrossV3": "  strategy.name: ma_cross_v3",
    "strategyVersionV3": "  strategy.version: v3",
    "datasetUsEqL1V14": "  dataset: us_eq_l1@v14",
    "instrumentsAAPLMSFTNVDA": "  instruments: [AAPL, MSFT, NVDA]",
    "riskProfileConservative": "  risk.profile: conservative",
    "seed42": "  seed: 42"
  },
  metricComparison: {
    "performanceComparison": "Performance comparison",
    "bA": "B − A",
    "metric": "Metric",
    "aRun0a41": "A  run_0a41",
    "bRun0a42": "B  run_0a42",
    "bA2": "Δ  B − A",
    "executionCostSharesNotFilled": "Execution cost · shares not filled",
    "a": "A",
    "value2310Sh": "2,310 sh",
    "b": "B",
    "value16102Sh": "16,102 sh",
    rows: [
      {"label": "Total return", "runA": "+1.84%", "runB": "+1.10%", "delta": "−0.74 pp", "deltaClass": "neg"},
      {"label": "Net P&L", "runA": "+$18,420", "runB": "+$11,030", "delta": "−$7,390", "deltaClass": "neg"},
      {"label": "Sharpe (ann.)", "runA": "2.12", "runB": "1.31", "delta": "−0.81", "deltaClass": "neg"},
      {"label": "Max drawdown", "runA": "−0.68%", "runB": "−0.79%", "delta": "−0.11 pp", "deltaClass": "neg"},
      {"label": "Orders submitted", "runA": "412", "runB": "412", "delta": "0", "deltaClass": ""},
      {"label": "Fill rate (qty)", "runA": "97.1%", "runB": "78.6%", "delta": "−18.5 pp", "deltaClass": "neg"},
      {"label": "Partial fills", "runA": "3.2%", "runB": "17.4%", "delta": "+14.2 pp", "deltaClass": "wrn"},
      {"label": "Fees", "runA": "$1,284", "runB": "$1,031", "delta": "−$253", "deltaClass": ""},
      {"label": "Slippage (modeled)", "runA": "$0", "runB": "$0", "delta": "0", "deltaClass": ""},
    ],
  },
  firstDivergence: {
    "firstDivergenceInspector": "First divergence inspector",
    "rootCAUSECANDIDATE": "ROOT CAUSE CANDIDATE",
    "firstDivergentOrder": "First divergent order",
    "ord7f3a": "ord_7f3a",
    "buyAAPLLMT21433": "BUY AAPL · LMT 214.33 · IOC",
    "value100": "100",
    "display": "→",
    "value40": "40",
    "sharesFilled": "shares filled",
    "aBRequested100": "A → B · requested 100",
    "orderIndex": "Order index",
    "value38Of412": "#38 of 412",
    "submittedBoth": "Submitted (both)",
    "value143207412": "14:32:07.412",
    "arrivedA": "Arrived A",
    "value1432074120": "14:32:07.412 · +0 ms",
    "arrivedB": "Arrived B",
    "value143207662250": "14:32:07.662 · +250 ms",
    "liquidityAtSubmit": "Liquidity at submit",
    "value100Sh": "100 sh",
    "liquidityAtArrivalA": "Liquidity at arrival A",
    "liquidityAtArrivalB": "Liquidity at arrival B",
    "value40Sh": "40 sh",
    "remainingB": "Remaining B",
    "value60ExpiredIOC": "60 · expired (IOC)",
    "relevantMarketEvents": "Relevant market events",
    "value07412": "07.412",
    "quoteAsk21432100": "Quote ask 214.32 × 100",
    "value07511": "07.511",
    "trade6021432Other": "Trade 60 @ 214.32 (other participant)",
    "value07512": "07.512",
    "quoteAsk2143240": "Quote ask 214.32 × 40"
  },
  overlaidSeries: {
    "equityAndDrawdownOverlaid": "Equity and drawdown · overlaid",
    "orders137Identical": "orders #1–#37 identical",
    "a": "A",
    "value0Ms": " 0 ms",
    "b": "B",
    "value250Ms": " 250 ms ",
    "display": "- - -",
    "value09997M": "0.9997M",
    "value10064M": "1.0064M",
    "value10130M": "1.0130M",
    "value10197M": "1.0197M",
    "path": "M0.0,239.5 L4.2,236.2 L8.4,229.4 L12.6,218.3 L16.7,224.9 L20.9,228.1 L25.1,232.4 L29.3,233.4 L33.5,233.5 L37.7,239.9 L41.8,237.6 L46.0,244.7 L50.2,240.9 L54.4,245.1 L58.6,242.6 L62.8,239.3 L66.9,239.2 L71.1,241.7 L75.3,245.2 L79.5,250.7 L83.7,241.2 L87.9,237.0 L92.1,225.6 L96.2,222.7 L100.4,219.9 L104.6,222.3 L108.8,222.9 L113.0,230.9 L117.2,224.5 L121.3,218.1 L125.5,208.8 L129.7,199.6 L133.9,204.6 L138.1,218.0 L142.3,212.8 L146.4,210.5 L150.6,215.2 L154.8,219.5 L159.0,214.1 L163.2,203.1 L167.4,199.7 L171.5,202.8 L175.7,197.1 L179.9,190.0 L184.1,196.0 L188.3,190.8 L192.5,195.6 L196.7,194.6 L200.8,191.0 L205.0,189.9 L209.2,197.6 L213.4,194.6 L217.6,201.9 L221.8,197.2 L225.9,207.3 L230.1,209.3 L234.3,211.3 L238.5,214.5 L242.7,212.5 L246.9,210.3 L251.0,199.1 L255.2,195.7 L259.4,188.5 L263.6,194.3 L267.8,187.4 L272.0,181.5 L276.2,172.9 L280.3,163.9 L284.5,168.3 L288.7,175.1 L292.9,178.8 L297.1,181.6 L301.3,172.8 L305.4,183.4 L309.6,182.4 L313.8,175.9 L318.0,176.0 L322.2,183.4 L326.4,187.8 L330.5,183.9 L334.7,178.9 L338.9,179.0 L343.1,176.3 L347.3,167.5 L351.5,168.7 L355.6,156.5 L359.8,161.5 L364.0,149.7 L368.2,157.3 L372.4,148.8 L376.6,148.0 L380.8,156.1 L384.9,154.7 L389.1,150.8 L393.3,146.6 L397.5,145.2 L401.7,145.5 L405.9,146.5 L410.0,145.2 L414.2,137.4 L418.4,134.0 L422.6,129.2 L426.8,127.3 L431.0,118.4 L435.1,103.7 L439.3,90.1 L443.5,96.4 L447.7,100.8 L451.9,106.1 L456.1,107.5 L460.3,95.3 L464.4,96.7 L468.6,95.4 L472.8,95.9 L477.0,106.2 L481.2,112.5 L485.4,116.0 L489.5,120.3 L493.7,121.6 L497.9,123.6 L502.1,124.2 L506.3,133.0 L510.5,126.4 L514.6,122.8 L518.8,126.3 L523.0,128.4 L527.2,132.9 L531.4,143.4 L535.6,138.8 L539.7,140.6 L543.9,133.7 L548.1,124.2 L552.3,131.3 L556.5,137.3 L560.7,133.5 L564.9,136.0 L569.0,139.3 L573.2,141.0 L577.4,137.8 L581.6,145.1 L585.8,143.9 L590.0,136.8 L594.1,139.3 L598.3,140.8 L602.5,137.5 L606.7,131.2 L610.9,124.7 L615.1,121.1 L619.2,110.9 L623.4,113.9 L627.6,103.5 L631.8,99.3 L636.0,100.4 L640.2,108.1 L644.4,98.2 L648.5,96.0 L652.7,91.9 L656.9,81.8 L661.1,83.4 L665.3,77.9 L669.5,72.0 L673.6,61.5 L677.8,58.8 L682.0,47.0 L686.2,49.4 L690.4,48.9 L694.6,52.0 L698.7,56.9 L702.9,46.0 L707.1,43.5 L711.3,42.9 L715.5,41.0 L719.7,39.3 L723.8,47.5 L728.0,49.4 L732.2,46.3 L736.4,52.8 L740.6,53.3 L744.8,55.0 L749.0,60.2 L753.1,67.5 L757.3,70.4 L761.5,68.4 L765.7,64.4 L769.9,72.9 L774.1,71.2 L778.2,67.0 L782.4,76.5 L786.6,83.8 L790.8,79.8 L795.0,74.8 L799.2,70.7 L803.3,60.4 L807.5,55.4 L811.7,46.4 L815.9,45.7 L820.1,44.9 L824.3,49.5 L828.5,48.1 L832.6,49.6 L836.8,52.4 L841.0,47.9 L845.2,44.9 L849.4,46.8 L853.6,44.7 L857.7,42.0 L861.9,38.6 L866.1,41.9 L870.3,37.2 L874.5,39.2 L878.7,36.6 L882.8,39.0 L887.0,26.0 L891.2,33.9 L895.4,27.0 L899.6,32.1 L903.8,21.6 L907.9,28.4 L912.1,23.3 L916.3,23.5 L920.5,17.1 L924.7,24.2 L928.9,25.4 L933.1,21.9 L937.2,16.1 L941.4,19.0 L945.6,29.7 L949.8,31.1 L954.0,34.6 L958.2,33.4 L962.3,35.3 L966.5,40.9 L970.7,41.3 L974.9,32.2 L979.1,28.0 L983.3,29.6 L987.4,25.3 L991.6,33.2 L995.8,36.0 L1000.0,35.8",
    "path2": "M0.0,239.5 L4.2,237.0 L8.4,230.0 L12.6,217.8 L16.7,223.0 L20.9,225.1 L25.1,229.4 L29.3,230.1 L33.5,230.4 L37.7,237.9 L41.8,236.1 L46.0,242.3 L50.2,238.3 L54.4,242.8 L58.6,241.3 L62.8,239.2 L66.9,240.6 L71.1,244.2 L75.3,248.3 L79.5,257.0 L83.7,248.6 L87.9,246.8 L92.1,237.4 L96.2,236.6 L100.4,233.9 L104.6,236.9 L108.8,238.1 L113.0,247.8 L117.2,243.8 L121.3,238.8 L125.5,230.4 L129.7,222.4 L133.9,227.9 L138.1,242.6 L142.3,236.9 L146.4,235.1 L150.6,239.1 L154.8,244.3 L159.0,240.2 L163.2,231.0 L167.4,228.0 L171.5,231.2 L175.7,226.5 L179.9,220.1 L184.1,227.4 L188.3,223.8 L192.5,229.8 L196.7,231.6 L200.8,230.0 L205.0,230.0 L209.2,238.7 L213.4,235.8 L217.6,243.6 L221.8,239.5 L225.9,250.7 L230.1,255.8 L234.3,258.8 L238.5,263.9 L242.7,262.5 L246.9,261.6 L251.0,251.9 L255.2,250.1 L259.4,244.3 L263.6,252.8 L267.8,248.5 L272.0,242.7 L276.2,234.8 L280.3,227.4 L284.5,233.2 L288.7,241.3 L292.9,243.1 L297.1,246.6 L301.3,239.0 L305.4,251.2 L309.6,253.4 L313.8,247.9 L318.0,247.8 L322.2,255.5 L326.4,260.6 L330.5,258.4 L334.7,255.6 L338.9,256.7 L343.1,255.5 L347.3,248.9 L351.5,249.7 L355.6,239.6 L359.8,246.1 L364.0,237.7 L368.2,244.7 L372.4,237.5 L376.6,237.9 L380.8,246.8 L384.9,247.2 L389.1,245.0 L393.3,241.7 L397.5,242.2 L401.7,243.3 L405.9,244.2 L410.0,243.4 L414.2,235.5 L418.4,232.2 L422.6,227.0 L426.8,226.0 L431.0,217.9 L435.1,205.5 L439.3,193.2 L443.5,201.3 L447.7,206.7 L451.9,214.0 L456.1,216.2 L460.3,202.9 L464.4,206.1 L468.6,205.4 L472.8,206.4 L477.0,218.4 L481.2,225.9 L485.4,230.9 L489.5,235.9 L493.7,238.8 L497.9,239.6 L502.1,240.5 L506.3,249.2 L510.5,241.8 L514.6,238.2 L518.8,242.8 L523.0,245.7 L527.2,251.1 L531.4,262.3 L535.6,258.0 L539.7,262.7 L543.9,258.4 L548.1,250.5 L552.3,258.2 L556.5,265.6 L560.7,263.1 L564.9,265.7 L569.0,269.4 L573.2,272.3 L577.4,270.5 L581.6,280.1 L585.8,279.6 L590.0,273.6 L594.1,278.1 L598.3,280.2 L602.5,278.4 L606.7,273.5 L610.9,269.7 L615.1,266.6 L619.2,258.3 L623.4,262.1 L627.6,252.8 L631.8,250.3 L636.0,252.6 L640.2,261.5 L644.4,253.1 L648.5,251.8 L652.7,249.5 L656.9,240.2 L661.1,242.7 L665.3,239.6 L669.5,234.5 L673.6,225.7 L677.8,223.7 L682.0,215.4 L686.2,218.6 L690.4,221.4 L694.6,225.9 L698.7,229.0 L702.9,218.9 L707.1,216.7 L711.3,217.9 L715.5,218.2 L719.7,217.9 L723.8,226.6 L728.0,229.8 L732.2,228.6 L736.4,236.9 L740.6,238.9 L744.8,240.3 L749.0,246.5 L753.1,255.2 L757.3,259.4 L761.5,259.4 L765.7,257.9 L769.9,267.2 L774.1,265.5 L778.2,262.0 L782.4,273.7 L786.6,280.6 L790.8,277.6 L795.0,272.1 L799.2,269.3 L803.3,261.6 L807.5,257.6 L811.7,250.1 L815.9,251.5 L820.1,252.5 L824.3,258.4 L828.5,259.0 L832.6,261.0 L836.8,264.6 L841.0,261.7 L845.2,260.3 L849.4,262.4 L853.6,261.1 L857.7,260.6 L861.9,258.2 L866.1,260.9 L870.3,257.2 L874.5,261.0 L878.7,258.2 L882.8,259.4 L887.0,247.7 L891.2,258.5 L895.4,254.2 L899.6,258.6 L903.8,249.6 L907.9,256.6 L912.1,252.2 L916.3,253.3 L920.5,246.6 L924.7,254.4 L928.9,256.0 L933.1,253.3 L937.2,248.4 L941.4,250.1 L945.6,262.5 L949.8,266.0 L954.0,269.4 L958.2,270.4 L962.3,273.1 L966.5,280.5 L970.7,281.1 L974.9,273.2 L979.1,269.5 L983.3,272.8 L987.4,269.7 L991.6,280.4 L995.8,283.5 L1000.0,283.9",
    "firstDivergenceOrd7f3a": "first divergence · ord_7f3a",
    "value025": "−0.25%",
    "value050": "−0.50%",
    "value0706": "07-06",
    "value0707": "07-07",
    "value0709": "07-09",
    "value0710": "07-10",
    "value0713": "07-13",
    "value0714": "07-14",
    "path3": "M0.0,0.0 L4.2,0.0 L8.4,0.0 L12.6,0.0 L16.7,6.6 L20.9,9.8 L25.1,14.2 L29.3,15.2 L33.5,15.3 L37.7,21.7 L41.8,19.4 L46.0,26.5 L50.2,22.7 L54.4,26.9 L58.6,24.4 L62.8,21.1 L66.9,21.0 L71.1,23.5 L75.3,27.0 L79.5,32.6 L83.7,23.0 L87.9,18.8 L92.1,7.4 L96.2,4.4 L100.4,1.6 L104.6,4.1 L108.8,4.7 L113.0,12.7 L117.2,6.2 L121.3,0.0 L125.5,0.0 L129.7,0.0 L133.9,5.0 L138.1,18.4 L142.3,13.2 L146.4,10.9 L150.6,15.6 L154.8,20.0 L159.0,14.5 L163.2,3.4 L167.4,0.1 L171.5,3.1 L175.7,0.0 L179.9,0.0 L184.1,6.0 L188.3,0.8 L192.5,5.6 L196.7,4.6 L200.8,1.0 L205.0,0.0 L209.2,7.8 L213.4,4.8 L217.6,12.1 L221.8,7.3 L225.9,17.5 L230.1,19.5 L234.3,21.5 L238.5,24.7 L242.7,22.7 L246.9,20.5 L251.0,9.2 L255.2,5.8 L259.4,0.0 L263.6,5.7 L267.8,0.0 L272.0,0.0 L276.2,0.0 L280.3,0.0 L284.5,4.4 L288.7,11.1 L292.9,14.8 L297.1,17.7 L301.3,8.9 L305.4,19.5 L309.6,18.5 L313.8,11.9 L318.0,12.0 L322.2,19.5 L326.4,23.8 L330.5,19.9 L334.7,14.9 L338.9,15.1 L343.1,12.4 L347.3,3.6 L351.5,4.8 L355.6,0.0 L359.8,5.0 L364.0,0.0 L368.2,7.5 L372.4,0.0 L376.6,0.0 L380.8,8.1 L384.9,6.7 L389.1,2.8 L393.3,0.0 L397.5,0.0 L401.7,0.3 L405.9,1.3 L410.0,0.0 L414.2,0.0 L418.4,0.0 L422.6,0.0 L426.8,0.0 L431.0,0.0 L435.1,0.0 L439.3,0.0 L443.5,6.3 L447.7,10.6 L451.9,15.9 L456.1,17.2 L460.3,5.2 L464.4,6.6 L468.6,5.3 L472.8,5.7 L477.0,16.0 L481.2,22.2 L485.4,25.7 L489.5,29.9 L493.7,31.2 L497.9,33.2 L502.1,33.8 L506.3,42.5 L510.5,36.0 L514.6,32.4 L518.8,35.9 L523.0,38.0 L527.2,42.4 L531.4,52.8 L535.6,48.2 L539.7,50.1 L543.9,43.2 L548.1,33.8 L552.3,40.9 L556.5,46.7 L560.7,43.0 L564.9,45.5 L569.0,48.7 L573.2,50.4 L577.4,47.3 L581.6,54.5 L585.8,53.3 L590.0,46.2 L594.1,48.8 L598.3,50.3 L602.5,47.0 L606.7,40.7 L610.9,34.3 L615.1,30.8 L619.2,20.6 L623.4,23.6 L627.6,13.3 L631.8,9.2 L636.0,10.2 L640.2,17.9 L644.4,8.1 L648.5,5.8 L652.7,1.8 L656.9,0.0 L661.1,1.6 L665.3,0.0 L669.5,0.0 L673.6,0.0 L677.8,0.0 L682.0,0.0 L686.2,2.4 L690.4,1.9 L694.6,4.9 L698.7,9.8 L702.9,0.0 L707.1,0.0 L711.3,0.0 L715.5,0.0 L719.7,0.0 L723.8,8.0 L728.0,9.9 L732.2,6.9 L736.4,13.3 L740.6,13.8 L744.8,15.4 L749.0,20.6 L753.1,27.7 L757.3,30.6 L761.5,28.6 L765.7,24.7 L769.9,33.0 L774.1,31.4 L778.2,27.2 L782.4,36.6 L786.6,43.8 L790.8,39.9 L795.0,34.9 L799.2,30.9 L803.3,20.7 L807.5,15.8 L811.7,7.0 L815.9,6.2 L820.1,5.4 L824.3,10.0 L828.5,8.6 L832.6,10.1 L836.8,12.8 L841.0,8.4 L845.2,5.5 L849.4,7.3 L853.6,5.3 L857.7,2.6 L861.9,0.0 L866.1,3.2 L870.3,0.0 L874.5,2.0 L878.7,0.0 L882.8,2.3 L887.0,0.0 L891.2,7.7 L895.4,1.0 L899.6,6.0 L903.8,0.0 L907.9,6.6 L912.1,1.6 L916.3,1.9 L920.5,0.0 L924.7,7.0 L928.9,8.1 L933.1,4.6 L937.2,0.0 L941.4,2.9 L945.6,13.4 L949.8,14.8 L954.0,18.2 L958.2,17.0 L962.3,18.9 L966.5,24.4 L970.7,24.8 L974.9,15.8 L979.1,11.7 L983.3,13.3 L987.4,9.1 L991.6,16.8 L995.8,19.6 L1000.0,19.4 L1000,0 L0,0 Z",
    "path4": "M0.0,0.0 L4.2,0.0 L8.4,0.0 L12.6,0.0 L16.7,6.6 L20.9,9.8 L25.1,14.2 L29.3,15.2 L33.5,15.3 L37.7,21.7 L41.8,19.4 L46.0,26.5 L50.2,22.7 L54.4,26.9 L58.6,24.4 L62.8,21.1 L66.9,21.0 L71.1,23.5 L75.3,27.0 L79.5,32.6 L83.7,23.0 L87.9,18.8 L92.1,7.4 L96.2,4.4 L100.4,1.6 L104.6,4.1 L108.8,4.7 L113.0,12.7 L117.2,6.2 L121.3,0.0 L125.5,0.0 L129.7,0.0 L133.9,5.0 L138.1,18.4 L142.3,13.2 L146.4,10.9 L150.6,15.6 L154.8,20.0 L159.0,14.5 L163.2,3.4 L167.4,0.1 L171.5,3.1 L175.7,0.0 L179.9,0.0 L184.1,6.0 L188.3,0.8 L192.5,5.6 L196.7,4.6 L200.8,1.0 L205.0,0.0 L209.2,7.8 L213.4,4.8 L217.6,12.1 L221.8,7.3 L225.9,17.5 L230.1,19.5 L234.3,21.5 L238.5,24.7 L242.7,22.7 L246.9,20.5 L251.0,9.2 L255.2,5.8 L259.4,0.0 L263.6,5.7 L267.8,0.0 L272.0,0.0 L276.2,0.0 L280.3,0.0 L284.5,4.4 L288.7,11.1 L292.9,14.8 L297.1,17.7 L301.3,8.9 L305.4,19.5 L309.6,18.5 L313.8,11.9 L318.0,12.0 L322.2,19.5 L326.4,23.8 L330.5,19.9 L334.7,14.9 L338.9,15.1 L343.1,12.4 L347.3,3.6 L351.5,4.8 L355.6,0.0 L359.8,5.0 L364.0,0.0 L368.2,7.5 L372.4,0.0 L376.6,0.0 L380.8,8.1 L384.9,6.7 L389.1,2.8 L393.3,0.0 L397.5,0.0 L401.7,0.3 L405.9,1.3 L410.0,0.0 L414.2,0.0 L418.4,0.0 L422.6,0.0 L426.8,0.0 L431.0,0.0 L435.1,0.0 L439.3,0.0 L443.5,6.3 L447.7,10.6 L451.9,15.9 L456.1,17.2 L460.3,5.2 L464.4,6.6 L468.6,5.3 L472.8,5.7 L477.0,16.0 L481.2,22.2 L485.4,25.7 L489.5,29.9 L493.7,31.2 L497.9,33.2 L502.1,33.8 L506.3,42.5 L510.5,36.0 L514.6,32.4 L518.8,35.9 L523.0,38.0 L527.2,42.4 L531.4,52.8 L535.6,48.2 L539.7,50.1 L543.9,43.2 L548.1,33.8 L552.3,40.9 L556.5,46.7 L560.7,43.0 L564.9,45.5 L569.0,48.7 L573.2,50.4 L577.4,47.3 L581.6,54.5 L585.8,53.3 L590.0,46.2 L594.1,48.8 L598.3,50.3 L602.5,47.0 L606.7,40.7 L610.9,34.3 L615.1,30.8 L619.2,20.6 L623.4,23.6 L627.6,13.3 L631.8,9.2 L636.0,10.2 L640.2,17.9 L644.4,8.1 L648.5,5.8 L652.7,1.8 L656.9,0.0 L661.1,1.6 L665.3,0.0 L669.5,0.0 L673.6,0.0 L677.8,0.0 L682.0,0.0 L686.2,2.4 L690.4,1.9 L694.6,4.9 L698.7,9.8 L702.9,0.0 L707.1,0.0 L711.3,0.0 L715.5,0.0 L719.7,0.0 L723.8,8.0 L728.0,9.9 L732.2,6.9 L736.4,13.3 L740.6,13.8 L744.8,15.4 L749.0,20.6 L753.1,27.7 L757.3,30.6 L761.5,28.6 L765.7,24.7 L769.9,33.0 L774.1,31.4 L778.2,27.2 L782.4,36.6 L786.6,43.8 L790.8,39.9 L795.0,34.9 L799.2,30.9 L803.3,20.7 L807.5,15.8 L811.7,7.0 L815.9,6.2 L820.1,5.4 L824.3,10.0 L828.5,8.6 L832.6,10.1 L836.8,12.8 L841.0,8.4 L845.2,5.5 L849.4,7.3 L853.6,5.3 L857.7,2.6 L861.9,0.0 L866.1,3.2 L870.3,0.0 L874.5,2.0 L878.7,0.0 L882.8,2.3 L887.0,0.0 L891.2,7.7 L895.4,1.0 L899.6,6.0 L903.8,0.0 L907.9,6.6 L912.1,1.6 L916.3,1.9 L920.5,0.0 L924.7,7.0 L928.9,8.1 L933.1,4.6 L937.2,0.0 L941.4,2.9 L945.6,13.4 L949.8,14.8 L954.0,18.2 L958.2,17.0 L962.3,18.9 L966.5,24.4 L970.7,24.8 L974.9,15.8 L979.1,11.7 L983.3,13.3 L987.4,9.1 L991.6,16.8 L995.8,19.6 L1000.0,19.4",
    "path5": "M0.0,0.0 L4.2,0.0 L8.4,0.0 L12.6,0.0 L16.7,5.2 L20.9,7.4 L25.1,11.7 L29.3,12.4 L33.5,12.7 L37.7,20.3 L41.8,18.4 L46.0,24.7 L50.2,20.6 L54.4,25.1 L58.6,23.6 L62.8,21.5 L66.9,22.9 L71.1,26.5 L75.3,30.7 L79.5,39.4 L83.7,31.0 L87.9,29.2 L92.1,19.7 L96.2,18.9 L100.4,16.2 L104.6,19.2 L108.8,20.4 L113.0,30.2 L117.2,26.1 L121.3,21.1 L125.5,12.7 L129.7,4.7 L133.9,10.1 L138.1,24.9 L142.3,19.2 L146.4,17.4 L150.6,21.4 L154.8,26.6 L159.0,22.5 L163.2,13.3 L167.4,10.3 L171.5,13.5 L175.7,8.8 L179.9,2.4 L184.1,9.7 L188.3,6.0 L192.5,12.1 L196.7,13.9 L200.8,12.3 L205.0,12.2 L209.2,21.0 L213.4,18.1 L217.6,25.9 L221.8,21.9 L225.9,33.0 L230.1,38.2 L234.3,41.2 L238.5,46.3 L242.7,45.0 L246.9,44.1 L251.0,34.2 L255.2,32.4 L259.4,26.7 L263.6,35.2 L267.8,30.9 L272.0,25.1 L276.2,17.1 L280.3,9.7 L284.5,15.4 L288.7,23.7 L292.9,25.5 L297.1,29.0 L301.3,21.3 L305.4,33.6 L309.6,35.8 L313.8,30.2 L318.0,30.2 L322.2,37.9 L326.4,43.0 L330.5,40.8 L334.7,38.0 L338.9,39.1 L343.1,37.9 L347.3,31.3 L351.5,32.1 L355.6,21.9 L359.8,28.4 L364.0,20.0 L368.2,27.1 L372.4,19.8 L376.6,20.2 L380.8,29.2 L384.9,29.6 L389.1,27.3 L393.3,24.1 L397.5,24.5 L401.7,25.6 L405.9,26.6 L410.0,25.7 L414.2,17.8 L418.4,14.5 L422.6,9.2 L426.8,8.3 L431.0,0.1 L435.1,0.0 L439.3,0.0 L443.5,8.0 L447.7,13.5 L451.9,20.8 L456.1,23.0 L460.3,9.7 L464.4,12.9 L468.6,12.2 L472.8,13.2 L477.0,25.2 L481.2,32.7 L485.4,37.8 L489.5,42.7 L493.7,45.7 L497.9,46.5 L502.1,47.4 L506.3,56.1 L510.5,48.7 L514.6,45.0 L518.8,49.7 L523.0,52.6 L527.2,58.0 L531.4,69.3 L535.6,64.9 L539.7,69.6 L543.9,65.4 L548.1,57.4 L552.3,65.1 L556.5,72.5 L560.7,70.1 L564.9,72.7 L569.0,76.4 L573.2,79.2 L577.4,77.5 L581.6,87.1 L585.8,86.6 L590.0,80.5 L594.1,85.0 L598.3,87.2 L602.5,85.4 L606.7,80.5 L610.9,76.7 L615.1,73.5 L619.2,65.2 L623.4,69.0 L627.6,59.7 L631.8,57.2 L636.0,59.5 L640.2,68.4 L644.4,60.0 L648.5,58.7 L652.7,56.4 L656.9,47.0 L661.1,49.6 L665.3,46.5 L669.5,41.4 L673.6,32.5 L677.8,30.6 L682.0,22.3 L686.2,25.5 L690.4,28.2 L694.6,32.8 L698.7,35.9 L702.9,25.7 L707.1,23.5 L711.3,24.8 L715.5,25.1 L719.7,24.7 L723.8,33.5 L728.0,36.7 L732.2,35.4 L736.4,43.8 L740.6,45.8 L744.8,47.1 L749.0,53.4 L753.1,62.1 L757.3,66.3 L761.5,66.4 L765.7,64.8 L769.9,74.1 L774.1,72.5 L778.2,69.0 L782.4,80.7 L786.6,87.6 L790.8,84.6 L795.0,79.1 L799.2,76.3 L803.3,68.5 L807.5,64.5 L811.7,57.0 L815.9,58.4 L820.1,59.4 L824.3,65.4 L828.5,65.9 L832.6,67.9 L836.8,71.5 L841.0,68.7 L845.2,67.2 L849.4,69.3 L853.6,68.1 L857.7,67.5 L861.9,65.1 L866.1,67.9 L870.3,64.1 L874.5,68.0 L878.7,65.1 L882.8,66.3 L887.0,54.6 L891.2,65.4 L895.4,61.1 L899.6,65.5 L903.8,56.5 L907.9,63.5 L912.1,59.1 L916.3,60.2 L920.5,53.5 L924.7,61.3 L928.9,62.9 L933.1,60.2 L937.2,55.3 L941.4,57.0 L945.6,69.4 L949.8,72.9 L954.0,76.3 L958.2,77.4 L962.3,80.1 L966.5,87.5 L970.7,88.1 L974.9,80.1 L979.1,76.5 L983.3,79.7 L987.4,76.7 L991.6,87.4 L995.8,90.5 L1000.0,90.9 L1000,0 L0,0 Z",
    "path6": "M0.0,0.0 L4.2,0.0 L8.4,0.0 L12.6,0.0 L16.7,5.2 L20.9,7.4 L25.1,11.7 L29.3,12.4 L33.5,12.7 L37.7,20.3 L41.8,18.4 L46.0,24.7 L50.2,20.6 L54.4,25.1 L58.6,23.6 L62.8,21.5 L66.9,22.9 L71.1,26.5 L75.3,30.7 L79.5,39.4 L83.7,31.0 L87.9,29.2 L92.1,19.7 L96.2,18.9 L100.4,16.2 L104.6,19.2 L108.8,20.4 L113.0,30.2 L117.2,26.1 L121.3,21.1 L125.5,12.7 L129.7,4.7 L133.9,10.1 L138.1,24.9 L142.3,19.2 L146.4,17.4 L150.6,21.4 L154.8,26.6 L159.0,22.5 L163.2,13.3 L167.4,10.3 L171.5,13.5 L175.7,8.8 L179.9,2.4 L184.1,9.7 L188.3,6.0 L192.5,12.1 L196.7,13.9 L200.8,12.3 L205.0,12.2 L209.2,21.0 L213.4,18.1 L217.6,25.9 L221.8,21.9 L225.9,33.0 L230.1,38.2 L234.3,41.2 L238.5,46.3 L242.7,45.0 L246.9,44.1 L251.0,34.2 L255.2,32.4 L259.4,26.7 L263.6,35.2 L267.8,30.9 L272.0,25.1 L276.2,17.1 L280.3,9.7 L284.5,15.4 L288.7,23.7 L292.9,25.5 L297.1,29.0 L301.3,21.3 L305.4,33.6 L309.6,35.8 L313.8,30.2 L318.0,30.2 L322.2,37.9 L326.4,43.0 L330.5,40.8 L334.7,38.0 L338.9,39.1 L343.1,37.9 L347.3,31.3 L351.5,32.1 L355.6,21.9 L359.8,28.4 L364.0,20.0 L368.2,27.1 L372.4,19.8 L376.6,20.2 L380.8,29.2 L384.9,29.6 L389.1,27.3 L393.3,24.1 L397.5,24.5 L401.7,25.6 L405.9,26.6 L410.0,25.7 L414.2,17.8 L418.4,14.5 L422.6,9.2 L426.8,8.3 L431.0,0.1 L435.1,0.0 L439.3,0.0 L443.5,8.0 L447.7,13.5 L451.9,20.8 L456.1,23.0 L460.3,9.7 L464.4,12.9 L468.6,12.2 L472.8,13.2 L477.0,25.2 L481.2,32.7 L485.4,37.8 L489.5,42.7 L493.7,45.7 L497.9,46.5 L502.1,47.4 L506.3,56.1 L510.5,48.7 L514.6,45.0 L518.8,49.7 L523.0,52.6 L527.2,58.0 L531.4,69.3 L535.6,64.9 L539.7,69.6 L543.9,65.4 L548.1,57.4 L552.3,65.1 L556.5,72.5 L560.7,70.1 L564.9,72.7 L569.0,76.4 L573.2,79.2 L577.4,77.5 L581.6,87.1 L585.8,86.6 L590.0,80.5 L594.1,85.0 L598.3,87.2 L602.5,85.4 L606.7,80.5 L610.9,76.7 L615.1,73.5 L619.2,65.2 L623.4,69.0 L627.6,59.7 L631.8,57.2 L636.0,59.5 L640.2,68.4 L644.4,60.0 L648.5,58.7 L652.7,56.4 L656.9,47.0 L661.1,49.6 L665.3,46.5 L669.5,41.4 L673.6,32.5 L677.8,30.6 L682.0,22.3 L686.2,25.5 L690.4,28.2 L694.6,32.8 L698.7,35.9 L702.9,25.7 L707.1,23.5 L711.3,24.8 L715.5,25.1 L719.7,24.7 L723.8,33.5 L728.0,36.7 L732.2,35.4 L736.4,43.8 L740.6,45.8 L744.8,47.1 L749.0,53.4 L753.1,62.1 L757.3,66.3 L761.5,66.4 L765.7,64.8 L769.9,74.1 L774.1,72.5 L778.2,69.0 L782.4,80.7 L786.6,87.6 L790.8,84.6 L795.0,79.1 L799.2,76.3 L803.3,68.5 L807.5,64.5 L811.7,57.0 L815.9,58.4 L820.1,59.4 L824.3,65.4 L828.5,65.9 L832.6,67.9 L836.8,71.5 L841.0,68.7 L845.2,67.2 L849.4,69.3 L853.6,68.1 L857.7,67.5 L861.9,65.1 L866.1,67.9 L870.3,64.1 L874.5,68.0 L878.7,65.1 L882.8,66.3 L887.0,54.6 L891.2,65.4 L895.4,61.1 L899.6,65.5 L903.8,56.5 L907.9,63.5 L912.1,59.1 L916.3,60.2 L920.5,53.5 L924.7,61.3 L928.9,62.9 L933.1,60.2 L937.2,55.3 L941.4,57.0 L945.6,69.4 L949.8,72.9 L954.0,76.3 L958.2,77.4 L962.3,80.1 L966.5,87.5 L970.7,88.1 L974.9,80.1 L979.1,76.5 L983.3,79.7 L987.4,76.7 L991.6,87.4 L995.8,90.5 L1000.0,90.9"
  },
  runPerformanceSummary: {
    "runPerformance": "Run performance",
    "compact": "compact",
    "returnAB": "Return A / B",
    "value184": "+1.84%",
    "display": " / ",
    "value110": "+1.10%",
    "sharpeAB": "Sharpe A / B",
    "value212131": "2.12 / 1.31",
    "drawdownAB": "Drawdown A / B",
    "value068079": "−0.68% / −0.79%",
    "fillRateAB": "Fill rate A / B",
    "value971786": "97.1% / 78.6%",
    "divergentOrders": "Divergent orders",
    "value61Of412": "61 of 412",
    "missedQty": "Missed qty",
    "value13792Sh": "13,792 sh"
  },
  timeline: {
    "synchronizedEventTimelines": "Synchronized event timelines",
    "ord7f3a143207": "ord_7f3a · 14:32:07.412 → .662 · click any event",
    "qQuoteLLiquidityD": "Q quote · L liquidity · D decision · S submit · A arrive · F fill · X expire",
    "simT": "sim Δt",
    "value0Ms": "0 ms",
    "value99Ms": "99 ms",
    "value200Ms": "200 ms",
    "value300Ms": "300 ms",
    "a": "A",
    "run0a41": "run_0a41",
    "latency0Ms": "latency 0 ms",
    "market": "Market",
    "strategy": "Strategy",
    "order": "Order",
    "execution": "Execution",
    "b": "B",
    "run0a42": "run_0a42",
    "latency250Ms": "latency 250 ms",
    "ask100": "ask×100",
    "ask40": "ask×40",
    "inTransit250Ms": "in transit 250 ms",
    "runAEvents": "Run A · events",
    "runBEvents": "Run B · events",
    "initialEventId": "b4",
    "events": {
      "a1": {
        "id": "a1",
        "markerTitle": "a1 · 0 ms",
        "letter": "Q",
        "lane": "Market",
        "position": "calc(0.0% + 0px)",
        "markerColor": "#7A8391",
        "markerBorder": "1.5px solid #7A8391",
        "markerRadius": "2px",
        "markerBackground": "transparent",
        "delta": "+0 ms",
        "label": "Quote · 100 sh available at touch",
        "rowColor": "#7A8391",
        "run": "A",
        "badgeClass": "ab a",
        "title": "Quote · 100 sh available at touch",
        "timestamp": "14:32:07.412 · Δt +0 ms",
        "explanation": "Top-of-book snapshot recorded by the dataset. Ask 214.32 × 100.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 220"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 100"
          },
          {
            "label": "Last trade",
            "value": "214.31 × 30"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,022"
          }
        ]
      },
      "a2": {
        "id": "a2",
        "markerTitle": "a2 · 0 ms",
        "letter": "D",
        "lane": "Strategy",
        "position": "calc(0.0% + 0px)",
        "markerColor": "#0A0D12",
        "markerBorder": "1.5px solid #E5E7EB",
        "markerRadius": "7px",
        "markerBackground": "#E5E7EB",
        "delta": "+0 ms",
        "label": "Strategy decision · BUY 100",
        "rowColor": "#E5E7EB",
        "run": "A",
        "badgeClass": "ab a",
        "title": "Strategy decision · BUY 100",
        "timestamp": "14:32:07.412 · Δt +0 ms",
        "explanation": "ma_cross_v3: fast SMA (214.29) crossed above slow SMA (213.97). Signal emitted at 14:32:07.412.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 220"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 100"
          },
          {
            "label": "Last trade",
            "value": "214.31 × 30"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,022"
          }
        ]
      },
      "a3": {
        "id": "a3",
        "markerTitle": "a3 · 0 ms",
        "letter": "S",
        "lane": "Order",
        "position": "calc(0.0% + 0px)",
        "markerColor": "#0A0D12",
        "markerBorder": "1.5px solid #E5E7EB",
        "markerRadius": "7px",
        "markerBackground": "#E5E7EB",
        "delta": "+0 ms",
        "label": "Order submitted · ord_7f3a",
        "rowColor": "#E5E7EB",
        "run": "A",
        "badgeClass": "ab a",
        "title": "Order submitted · ord_7f3a",
        "timestamp": "14:32:07.412 · Δt +0 ms",
        "explanation": "BUY 100 AAPL LMT 214.33 IOC. Risk approved (order value $21,432 < $50,000).",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 220"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 100"
          },
          {
            "label": "Last trade",
            "value": "214.31 × 30"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,022"
          }
        ]
      },
      "a4": {
        "id": "a4",
        "markerTitle": "a4 · 0 ms",
        "letter": "A",
        "lane": "Order",
        "position": "calc(0.0% + 15px)",
        "markerColor": "#0A0D12",
        "markerBorder": "1.5px solid #E5E7EB",
        "markerRadius": "2px",
        "markerBackground": "#E5E7EB",
        "delta": "+0 ms",
        "label": "Order arrived · 0 ms latency",
        "rowColor": "#E5E7EB",
        "run": "A",
        "badgeClass": "ab a",
        "title": "Order arrived · 0 ms latency",
        "timestamp": "14:32:07.412 · Δt +0 ms",
        "explanation": "Arrives at the simulated exchange at the same instant it was submitted.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 220"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 100"
          },
          {
            "label": "Last trade",
            "value": "214.31 × 30"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,022"
          }
        ]
      },
      "a5": {
        "id": "a5",
        "markerTitle": "a5 · 0 ms",
        "letter": "F",
        "lane": "Execution",
        "position": "calc(0.0% + 0px)",
        "markerColor": "#0A0D12",
        "markerBorder": "1.5px solid #34B88A",
        "markerRadius": "2px",
        "markerBackground": "#34B88A",
        "delta": "+0 ms",
        "label": "Filled 100 @ 214.32",
        "rowColor": "#34B88A",
        "run": "A",
        "badgeClass": "ab a",
        "title": "Filled 100 @ 214.32",
        "timestamp": "14:32:07.412 · Δt +0 ms",
        "explanation": "Visible ask size 100 ≥ requested 100. Full fill, fee $0.35.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 220"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 0 (consumed)"
          },
          {
            "label": "Last trade",
            "value": "214.32 × 100"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,022"
          }
        ]
      },
      "b1": {
        "id": "b1",
        "markerTitle": "b1 · 0 ms",
        "letter": "Q",
        "lane": "Market",
        "position": "calc(0.0% + 0px)",
        "markerColor": "#7A8391",
        "markerBorder": "1.5px solid #7A8391",
        "markerRadius": "2px",
        "markerBackground": "transparent",
        "delta": "+0 ms",
        "label": "Quote · 100 sh available at touch",
        "rowColor": "#7A8391",
        "run": "B",
        "badgeClass": "ab b",
        "title": "Quote · 100 sh available at touch",
        "timestamp": "14:32:07.412 · Δt +0 ms",
        "explanation": "Identical market state to Run A at submission time.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 220"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 100"
          },
          {
            "label": "Last trade",
            "value": "214.31 × 30"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,022"
          }
        ]
      },
      "b2": {
        "id": "b2",
        "markerTitle": "b2 · 0 ms",
        "letter": "D",
        "lane": "Strategy",
        "position": "calc(0.0% + 0px)",
        "markerColor": "#0A0D12",
        "markerBorder": "1.5px solid #E5E7EB",
        "markerRadius": "7px",
        "markerBackground": "#E5E7EB",
        "delta": "+0 ms",
        "label": "Strategy decision · BUY 100",
        "rowColor": "#E5E7EB",
        "run": "B",
        "badgeClass": "ab b",
        "title": "Strategy decision · BUY 100",
        "timestamp": "14:32:07.412 · Δt +0 ms",
        "explanation": "Same signal and same size as Run A. No divergence in strategy logic.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 220"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 100"
          },
          {
            "label": "Last trade",
            "value": "214.31 × 30"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,022"
          }
        ]
      },
      "b3": {
        "id": "b3",
        "markerTitle": "b3 · 0 ms",
        "letter": "S",
        "lane": "Order",
        "position": "calc(0.0% + 0px)",
        "markerColor": "#0A0D12",
        "markerBorder": "1.5px solid #E5E7EB",
        "markerRadius": "7px",
        "markerBackground": "#E5E7EB",
        "delta": "+0 ms",
        "label": "Order submitted · ord_7f3a",
        "rowColor": "#E5E7EB",
        "run": "B",
        "badgeClass": "ab b",
        "title": "Order submitted · ord_7f3a",
        "timestamp": "14:32:07.412 · Δt +0 ms",
        "explanation": "Same order, same limit, same time. Configured transit latency: 250 ms.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 220"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 100"
          },
          {
            "label": "Last trade",
            "value": "214.31 × 30"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,022"
          }
        ]
      },
      "b4": {
        "id": "b4",
        "markerTitle": "b4 · 100 ms",
        "letter": "L",
        "lane": "Market",
        "position": "calc(33.33333333333333% + 0px)",
        "markerColor": "#D6A454",
        "markerBorder": "1.5px solid #D6A454",
        "markerRadius": "2px",
        "markerBackground": "#D6A454",
        "delta": "+100 ms",
        "label": "Liquidity decreases · ask 100 → 40",
        "rowColor": "#D6A454",
        "run": "B",
        "badgeClass": "ab b",
        "title": "Liquidity decreases · ask 100 → 40",
        "timestamp": "14:32:07.512 · Δt +100 ms",
        "explanation": "Another participant’s trade of 60 @ 214.32 prints at 14:32:07.511 and removes visible ask size. Recorded in the dataset.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 190"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 40"
          },
          {
            "label": "Last trade",
            "value": "214.32 × 60"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,030"
          }
        ]
      },
      "b5": {
        "id": "b5",
        "markerTitle": "b5 · 250 ms",
        "letter": "A",
        "lane": "Order",
        "position": "calc(83.33333333333334% + 0px)",
        "markerColor": "#0A0D12",
        "markerBorder": "1.5px solid #E5E7EB",
        "markerRadius": "2px",
        "markerBackground": "#E5E7EB",
        "delta": "+250 ms",
        "label": "Order arrived · 250 ms latency",
        "rowColor": "#E5E7EB",
        "run": "B",
        "badgeClass": "ab b",
        "title": "Order arrived · 250 ms latency",
        "timestamp": "14:32:07.662 · Δt +250 ms",
        "explanation": "Order reaches the exchange at 14:32:07.662. Market has moved since submission.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 190"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 40"
          },
          {
            "label": "Last trade",
            "value": "214.32 × 60"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,044"
          }
        ]
      },
      "b6": {
        "id": "b6",
        "markerTitle": "b6 · 250 ms",
        "letter": "F",
        "lane": "Execution",
        "position": "calc(83.33333333333334% + 0px)",
        "markerColor": "#0A0D12",
        "markerBorder": "1.5px solid #34B88A",
        "markerRadius": "2px",
        "markerBackground": "#34B88A",
        "delta": "+250 ms",
        "label": "Filled 40 @ 214.32",
        "rowColor": "#34B88A",
        "run": "B",
        "badgeClass": "ab b",
        "title": "Filled 40 @ 214.32",
        "timestamp": "14:32:07.662 · Δt +250 ms",
        "explanation": "Visible ask size 40 < requested 100. Partial fill of 40, fee $0.35.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 190"
          },
          {
            "label": "Best ask",
            "value": "214.32 × 0 (consumed)"
          },
          {
            "label": "Last trade",
            "value": "214.32 × 60"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,044"
          }
        ]
      },
      "b7": {
        "id": "b7",
        "markerTitle": "b7 · 250 ms",
        "letter": "X",
        "lane": "Execution",
        "position": "calc(83.33333333333334% + 15px)",
        "markerColor": "#7A8391",
        "markerBorder": "1.5px solid #7A8391",
        "markerRadius": "2px",
        "markerBackground": "transparent",
        "delta": "+250 ms",
        "label": "Remaining 60 expired · IOC",
        "rowColor": "#7A8391",
        "run": "B",
        "badgeClass": "ab b",
        "title": "Remaining 60 expired · IOC",
        "timestamp": "14:32:07.662 · Δt +250 ms",
        "explanation": "Time-in-force IOC cancels the unfilled remainder. No resting order.",
        "marketTitle": "Market state at this event · AAPL",
        "market": [
          {
            "label": "Best bid",
            "value": "214.31 × 190"
          },
          {
            "label": "Best ask",
            "value": "214.33 × 85"
          },
          {
            "label": "Last trade",
            "value": "214.32 × 40"
          },
          {
            "label": "Dataset record",
            "value": "seq 88,214,044"
          }
        ]
      }
    }
  },
  evidence: {
    "evidenceInspector": "Evidence inspector",
    "selectedEvent": "selected event",
    "explanationFromRecordedEvents": "Explanation from recorded events",
    "theOnlyDifferingParameterIs": "The only differing parameter is ",
    "executionLatencyMs": "execution.latency_ms",
    "inRunBTheOrder": ". In Run B the order arrives 250 ms later; in that interval a recorded trade of 60 shares removed visible ask size (100 → 40). The IOC order then fills 40 and expires 60. ",
    "e1": "[E1]",
    "seq88214030": " seq 88,214,030 · ",
    "e2": "[E2]",
    "ord7f3aLifecycle": " ord_7f3a lifecycle · ",
    "e3": "[E3]",
    "matchingAtArrivalThisExplains": " matching at arrival. This explains order #38 only; aggregate attribution needs a controlled sweep.",
    "exchange": "Exchange",
    "orderDetails": "Order details",
    "replay": "Replay",
    "portfolio": "Portfolio",
    "aiResearch": "AI Research",
    "createControlledExperiment": "Create controlled experiment"
  },
  runA: {
    "badge": "A",
    "id": "run_0a41",
    "strategy": "ma_cross_v3 · v3",
    "latency": "latency 0 ms"
  },
  runB: {
    "badge": "B",
    "id": "run_0a42",
    "strategy": "ma_cross_v3 · v3",
    "latency": "latency 250 ms"
  },
};

export const mockExperimentsSource: ExperimentsDataSource = {
  async getComparison(runAId, runBId) {
    if (runAId !== comparisonRunIds[0] || runBId !== comparisonRunIds[1]) {
      throw new Error(`Unknown experiment comparison: ${runAId} ↔ ${runBId}`);
    }
    return fixture;
  },
};

export function getExperimentsSource(): ExperimentsDataSource {
  const source = process.env.VITE_DATA_SOURCE ?? "mock";
  if (source === "mock") return mockExperimentsSource;
  throw new Error(`Experiments data source "${source}" is not configured`);
}
