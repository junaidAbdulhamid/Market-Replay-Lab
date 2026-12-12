export interface ModelVersion {
  model: string;
  version: string;
  stage: "candidate" | "archived" | "draft";
  dataset: string;
  trained: string;
  usedBy: string | null;
}

export interface FeatureImportance {
  feature: string;
  score: string;
  width: number;
}

export interface FeatureDrift {
  feature: string;
  psi: string;
  state: "stable" | "shifting" | "drifted";
}

export interface CalibrationBin {
  x: number;
  y: number;
  width: number;
  height: number;
  predictedFrequency: number;
  observedFrequency: number;
}

export interface MlResearchData {
  source: "synthetic";
  geometry: { gridColumns: string; leftGridColumns: string; leftGridRows: string; rightGridRows: string; registrySpan: string; calibrationViewBox: string; importanceTrack: string; importanceFill: string };
  modelId: string;
  registryCount: string;
  registry: ModelVersion[];
  importance: FeatureImportance[];
  driftLabel: string;
  drift: FeatureDrift[];
  calibrationLabel: string;
  bins: CalibrationBin[];
  offline: { title: string; metrics: { label: string; value: string }[]; note: string };
  trading: { title: string; metrics: { label: string; value: string }[]; runId: string; href: string; note: string };
  page: { title: string; disclaimer: string; newExperiment: string; accuracyTitle: string; tradingTitle: string };
  copy: {
    registryTitle: string;
    registryColumns: string[];
    importanceTitle: string;
    driftTitle: string;
    driftColumns: string[];
    calibrationTitle: string;
    calibrationDescription: string;
    runMetric: string;
    emptyValue: string;
    leftImportanceWidth: number;
    leftImportanceFlex: string;
    clippedOverflow: string;
    nowrap: string;
    rowHeight: number;
    trackHeight: number;
    trackRadius: number;
    scoreWidth: number;
    captionGap: number;
    captionMarginBottom: number;
    calibrationBarOpacity: string;
    metricLabelWidth: string;
    metricFontSize: number;
    metricRowGap: number;
    metricColumnGap: number;
    evidenceLineHeight: number;
  };
}

const fixture: MlResearchData = {
  source: "synthetic",
  geometry: { gridColumns:"1fr 330px", leftGridColumns:"1fr 1fr 1fr", leftGridRows:"auto 1fr", rightGridRows:"1fr 1fr", registrySpan:"1/4", calibrationViewBox:"0 0 330 80", importanceTrack:"#1b2029", importanceFill:"#6B9EFF" },
  modelId: "xgb_signal v7",
  registryCount: "4 models",
  registry: [
    { model: "xgb_signal", version: "v7", stage: "candidate", dataset: "us_eq_l1@v14", trained: "2026-07-02", usedBy: "xgb_signal_v7" },
    { model: "xgb_signal", version: "v6", stage: "archived", dataset: "us_eq_l1@v13", trained: "2026-06-18", usedBy: null },
    { model: "lstm_micro", version: "v2", stage: "draft", dataset: "us_eq_l1@v14", trained: "2026-06-29", usedBy: null },
    { model: "regime_hmm", version: "v1", stage: "candidate", dataset: "us_eq_l1@v14", trained: "2026-06-25", usedBy: "risk overlay (research)" },
  ],
  importance: [
    { feature: "ret_5s", score: "0.92", width: 92 }, { feature: "spread_bp", score: "0.74", width: 74 },
    { feature: "ofi_10", score: "0.63", width: 63 }, { feature: "vol_30s", score: "0.51", width: 51 },
    { feature: "imb_l1", score: "0.44", width: 44 }, { feature: "ret_60s", score: "0.31", width: 31 },
    { feature: "tod_sin", score: "0.12", width: 12 },
  ],
  driftLabel: "recent vs training",
  drift: [
    { feature: "ret_5s", psi: "0.04", state: "stable" }, { feature: "spread_bp", psi: "0.12", state: "stable" },
    { feature: "ofi_10", psi: "0.27", state: "shifting" }, { feature: "imb_l1", psi: "0.31", state: "drifted" },
  ],
  calibrationLabel: "holdout",
  bins: [
    [1,69.1,31,10.9,.05,.06],[34,61.9,31,18.1,.15,.17],[67,47.4,31,32.6,.25,.29],
    [100,29.3,31,50.7,.35,.41],[133,14.9,31,65.1,.45,.51],[166,4,31,76,.55,.61],
    [199,18.5,31,61.5,.65,.59],[232,36.6,31,43.4,.75,.54],[265,51,31,29,.85,.36],[298,65.5,31,14.5,.95,.18],
  ].map(([x,y,width,height,predictedFrequency,observedFrequency]) => ({x,y,width,height,predictedFrequency,observedFrequency})),
  offline: {
    title: "Prediction quality · offline",
    metrics: [{label:"Directional accuracy",value:"53.1%"},{label:"AUC",value:"0.548"},{label:"Log loss",value:"0.689"},{label:"Evaluation",value:"walk-forward · 5 folds"}],
    note: "Offline prediction quality. It says nothing about trading results after latency, fees and fills.",
  },
  trading: {
    title: "Simulated trading performance",
    metrics: [{label:"Backtest return",value:"+0.62%"},{label:"Sharpe",value:"0.71"},{label:"Fill rate",value:"81.4%"},{label:"Run",value:"run_0a40"}],
    runId: "run_0a40", href: "/experiments", note: "Simulated trading performance from the exchange simulator. Kept apart from accuracy on purpose.",
  },
  page: { title:"ML Research", disclaimer:"All values illustrative", newExperiment:"New experiment", accuracyTitle:"Prediction quality · offline", tradingTitle:"Simulated trading performance" },
  copy: {
    registryTitle: "Model registry",
    registryColumns: ["Model", "Version", "Stage", "Dataset", "Trained", "Used by"],
    importanceTitle: "Feature importance",
    driftTitle: "Feature drift",
    driftColumns: ["Feature", "PSI", "State"],
    calibrationTitle: "Calibration",
    calibrationDescription: "Predicted vs observed up-move frequency",
    runMetric: "Run",
    emptyValue: "—",
    leftImportanceWidth: 90, leftImportanceFlex: "none", clippedOverflow: "hidden", nowrap: "nowrap",
    rowHeight: 22, trackHeight: 10, trackRadius: 1, scoreWidth: 44, captionGap: 6,
    captionMarginBottom: 6, calibrationBarOpacity: ".8", metricLabelWidth: "auto", metricFontSize: 12,
    metricRowGap: 5, metricColumnGap: 12, evidenceLineHeight: 1.5,
  },
};

export interface MlResearchDataSource {
  getMlResearch(modelId: string): Promise<MlResearchData>;
}

export function useMlResearchData(source: MlResearchDataSource, modelId: string): Promise<MlResearchData> {
  return source.getMlResearch(modelId);
}

const mockSource: MlResearchDataSource = {
  async getMlResearch(modelId) {
    if (modelId !== fixture.modelId) throw new Error(`Unknown ML research model: ${modelId}`);
    return fixture;
  },
};

export function getMlResearchSource(): MlResearchDataSource {
  if (process.env.NEXT_PUBLIC_DATA_SOURCE === "api") throw new Error("ML research API source is not configured");
  return mockSource;
}
