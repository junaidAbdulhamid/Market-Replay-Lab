export type Algorithm = "gr" | "ba";

export interface ParameterRange {
  param: string;
  min: string;
  max: string;
  minLabel: string;
  maxLabel: string;
  step: string;
}

interface SensitivityCell {
  value: number;
  display: string;
  alpha: number;
  best: boolean;
}

interface SensitivityRow {
  y: string;
  cells: (SensitivityCell | null)[];
}

interface HistoryPoint {
  x: string;
  y: string;
  width: string;
  height: string;
  fill: string;
  fillOpacity: string;
}

type IsOosPoint = HistoryPoint;

interface ParallelTrial {
  d: string;
  fill: string;
  stroke: string;
  strokeWidth: string;
  strokeOpacity?: string;
  vectorEffect: "non-scaling-stroke";
  strokeLinejoin: "round";
  best: boolean;
  normalizedValues: number[];
}

interface ImportanceValue {
  label: string;
  display: string;
  width: string;
}

export interface TrialRow {
  id: string;
  parameters: string;
  objective: string | null;
  returnIs: string | null;
  maxDrawdown: string | null;
  validationSharpe: string | null;
  status: string;
  statusDot: string;
  duration: string | null;
  selected: boolean;
}

export interface WorkerSlot {
  id: string;
  assignment: string;
  background: string;
  assignmentClass: string;
  dotClass: string;
}

export interface SearchBreadcrumb {
  research: string;
  optimization: string;
  opt0032: string;
}

export interface SearchHeader {
  strategyOptimization: string;
}

export interface SearchProgress {
  running91120Trials: string;
  fillWidth: string;
  value004112Elapsed: string;
  state: "running" | "completed" | "failed";
  completed: number;
  total: number;
}

export interface SearchConfig {
  searchConfiguration: string;
  opt0032: string;
  strategy: string;
  maCrossV3V3: string;
  searchAlgorithm: string;
  grid: string;
  bayesianTPE: string;
  exhaustive883192: string;
  sequentialModelBasedSeededUp: string;
  parameterRanges: string;
  param: string;
  min: string;
  max: string;
  step: string;
  objectiveBudget: string;
  objective: string;
  sharpeValidation: string;
  trials: string;
  value120: string;
  concurrency: string;
  value8Workers: string;
  earlyStop: string;
  noGainIn30: string;
  walkForwardValidation: string;
  train: string;
  value202501202512: string;
  validate: string;
  value202601202606: string;
  folds: string;
  value4Expanding: string;
  holdout: string;
  value202607Untouched: string;
  startSearch: string;
  save: string;
  initialAlgorithm: Algorithm;
  ranges: ParameterRange[];
}

export interface SensitivityGrid {
  parameterSensitivity: string;
  sharpeOOS: string;
  xFastWindowYSlow: string;
  best147: string;
  xValues: string[];
  rows: SensitivityRow[];
}

export interface HistorySeries {
  optimizationHistory: string;
  objectiveByTrialBestSo: string;
  value00: string;
  value05: string;
  value10: string;
  value15: string;
  value0: string;
  trial60: string;
  value120: string;
  bestPath: string;
  points: HistoryPoint[];
}

export interface ParameterImportance {
  parameterImportance: string;
  fanovaImportance120TrialsBayesian: string;
  values: ImportanceValue[];
}

export interface ParallelCoordinates {
  parallelCoordinates: string;
  value46CompletedTrialsWhiteBest: string;
  fastWindow: string;
  slowWindow: string;
  threshold: string;
  sizePct: string;
  sharpeOOS: string;
  trials: ParallelTrial[];
}

export interface IsOosSeries {
  inSampleVsOutOf: string;
  redISOOSOverfit: string;
  value16: string;
  value08: string;
  value0: string;
  inSampleSharpe: string;
  value24: string;
  points: IsOosPoint[];
}

export interface TrialResults {
  trialResults: string;
  value8Of120SortedBy: string;
  runSelectedInBacktesting: string;
  trial: string;
  parameters: string;
  objective: string;
  returnIS: string;
  maxDD: string;
  validSharpe: string;
  status: string;
  duration: string;
  rows: TrialRow[];
  missingValue: string;
  backtestingHref: string;
}

export interface ExecutionStatus {
  execution: string;
  rayCluster8Slots: string;
  cancelSearch: string;
  activeWorkers: string;
  value68: string;
  queuedTrials: string;
  value24: string;
  completed: string;
  value70: string;
  failed: string;
  value1: string;
  cpu71: string;
  fillWidth: string;
  memory58: string;
  fillWidth2: string;
  slots: WorkerSlot[];
}

export interface SearchData {
  source: "synthetic";
  breadcrumb: SearchBreadcrumb;
  header: SearchHeader;
  searchProgress: SearchProgress;
  searchConfig: SearchConfig;
  sensitivityGrid: SensitivityGrid;
  historySeries: HistorySeries;
  parameterImportance: ParameterImportance;
  parallelCoordinates: ParallelCoordinates;
  isOos: IsOosSeries;
  trialResults: TrialResults;
  execution: ExecutionStatus;
}

export interface OptimizationDataSource {
  getSearch(searchId: string): Promise<SearchData>;
  subscribe(searchId: string, onUpdate: (progress: SearchProgress) => void): () => void;
}

export const optimizationSearchId = "opt_0032";

const fixture: SearchData = {
  source: "synthetic",
  breadcrumb: {
    "research": "Research",
    "optimization": "Optimization",
    "opt0032": "opt_0032"
  },
  header: {
    "strategyOptimization": "Strategy Optimization"
  },
  searchProgress: {
    "running91120Trials": "running · 91 / 120 trials",
    "fillWidth": "76%",
    "value004112Elapsed": "00:41:12 elapsed",
    "state": "running",
    "completed": 91,
    "total": 120
  },
  searchConfig: {
    "searchConfiguration": "Search configuration",
    "opt0032": "opt_0032",
    "strategy": "Strategy",
    "maCrossV3V3": "ma_cross_v3 · v3",
    "searchAlgorithm": "Search algorithm",
    "grid": "Grid",
    "bayesianTPE": "Bayesian (TPE)",
    "exhaustive883192": "Exhaustive · 8 × 8 × 3 = 192 trials · deterministic",
    "sequentialModelBasedSeededUp": "Sequential model-based · seeded · up to 120 trials",
    "parameterRanges": "Parameter ranges",
    "param": "Param",
    "min": "Min",
    "max": "Max",
    "step": "Step",
    "objectiveBudget": "Objective & budget",
    "objective": "Objective",
    "sharpeValidation": "Sharpe (validation)",
    "trials": "Trials",
    "value120": "120",
    "concurrency": "Concurrency",
    "value8Workers": "8 workers",
    "earlyStop": "Early stop",
    "noGainIn30": "no gain in 30",
    "walkForwardValidation": "Walk-forward validation",
    "train": "Train",
    "value202501202512": "2025-01 → 2025-12",
    "validate": "Validate",
    "value202601202606": "2026-01 → 2026-06",
    "folds": "Folds",
    "value4Expanding": "4 · expanding",
    "holdout": "Holdout",
    "value202607Untouched": "2026-07 · untouched",
    "startSearch": "Start search",
    "save": "Save",
    "initialAlgorithm": "ba",
    "ranges": [
      {
        "param": "fast",
        "min": "5",
        "max": "50",
        "minLabel": "fast min",
        "maxLabel": "fast max",
        "step": "5"
      },
      {
        "param": "slow",
        "min": "20",
        "max": "150",
        "minLabel": "slow min",
        "maxLabel": "slow max",
        "step": "10"
      },
      {
        "param": "thresh",
        "min": "0",
        "max": "2",
        "minLabel": "thresh min",
        "maxLabel": "thresh max",
        "step": "0.1"
      }
    ]
  },
  sensitivityGrid: {
    "parameterSensitivity": "Parameter sensitivity",
    "sharpeOOS": "Sharpe (OOS)",
    "xFastWindowYSlow": "x: fast_window · y: slow_window · cell: validation Sharpe",
    "best147": "best ▢ 1.47",
    "xValues": [
      "5",
      "10",
      "15",
      "20",
      "25",
      "30",
      "40",
      "50"
    ],
    "rows": [
      {
        "y": "20",
        "cells": [
          {
            "value": 0.37,
            "display": "0.37",
            "alpha": 0.17,
            "best": false
          },
          {
            "value": 0.65,
            "display": "0.65",
            "alpha": 0.3,
            "best": false
          },
          {
            "value": 0.75,
            "display": "0.75",
            "alpha": 0.35,
            "best": false
          },
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "y": "30",
        "cells": [
          {
            "value": 0.5,
            "display": "0.50",
            "alpha": 0.24,
            "best": false
          },
          {
            "value": 0.75,
            "display": "0.75",
            "alpha": 0.35,
            "best": false
          },
          {
            "value": 1.0,
            "display": "1.00",
            "alpha": 0.47,
            "best": false
          },
          {
            "value": 1.12,
            "display": "1.12",
            "alpha": 0.53,
            "best": false
          },
          {
            "value": 0.98,
            "display": "0.98",
            "alpha": 0.46,
            "best": false
          },
          null,
          null,
          null
        ]
      },
      {
        "y": "40",
        "cells": [
          {
            "value": 0.51,
            "display": "0.51",
            "alpha": 0.24,
            "best": false
          },
          {
            "value": 0.85,
            "display": "0.85",
            "alpha": 0.4,
            "best": false
          },
          {
            "value": 1.19,
            "display": "1.19",
            "alpha": 0.56,
            "best": false
          },
          {
            "value": 1.41,
            "display": "1.41",
            "alpha": 0.66,
            "best": false
          },
          {
            "value": 1.28,
            "display": "1.28",
            "alpha": 0.6,
            "best": false
          },
          {
            "value": 0.98,
            "display": "0.98",
            "alpha": 0.46,
            "best": false
          },
          null,
          null
        ]
      },
      {
        "y": "50",
        "cells": [
          {
            "value": 0.63,
            "display": "0.63",
            "alpha": 0.3,
            "best": false
          },
          {
            "value": 1.03,
            "display": "1.03",
            "alpha": 0.48,
            "best": false
          },
          {
            "value": 1.44,
            "display": "1.44",
            "alpha": 0.68,
            "best": false
          },
          {
            "value": 1.58,
            "display": "1.58",
            "alpha": 0.74,
            "best": false
          },
          {
            "value": 1.31,
            "display": "1.31",
            "alpha": 0.62,
            "best": false
          },
          {
            "value": 1.06,
            "display": "1.06",
            "alpha": 0.5,
            "best": false
          },
          {
            "value": 0.32,
            "display": "0.32",
            "alpha": 0.15,
            "best": false
          },
          null
        ]
      },
      {
        "y": "60",
        "cells": [
          {
            "value": 0.62,
            "display": "0.62",
            "alpha": 0.29,
            "best": false
          },
          {
            "value": 1.0,
            "display": "1.00",
            "alpha": 0.47,
            "best": false
          },
          {
            "value": 1.56,
            "display": "1.56",
            "alpha": 0.73,
            "best": false
          },
          {
            "value": 1.64,
            "display": "1.64",
            "alpha": 0.75,
            "best": true
          },
          {
            "value": 1.43,
            "display": "1.43",
            "alpha": 0.67,
            "best": false
          },
          {
            "value": 0.95,
            "display": "0.95",
            "alpha": 0.45,
            "best": false
          },
          {
            "value": 0.39,
            "display": "0.39",
            "alpha": 0.18,
            "best": false
          },
          {
            "value": 0.12,
            "display": "0.12",
            "alpha": 0.06,
            "best": false
          }
        ]
      },
      {
        "y": "80",
        "cells": [
          {
            "value": 0.51,
            "display": "0.51",
            "alpha": 0.24,
            "best": false
          },
          {
            "value": 0.64,
            "display": "0.64",
            "alpha": 0.3,
            "best": false
          },
          {
            "value": 0.98,
            "display": "0.98",
            "alpha": 0.46,
            "best": false
          },
          {
            "value": 1.14,
            "display": "1.14",
            "alpha": 0.54,
            "best": false
          },
          {
            "value": 0.94,
            "display": "0.94",
            "alpha": 0.44,
            "best": false
          },
          {
            "value": 0.73,
            "display": "0.73",
            "alpha": 0.34,
            "best": false
          },
          {
            "value": 0.29,
            "display": "0.29",
            "alpha": 0.13,
            "best": false
          },
          {
            "value": 0.21,
            "display": "0.21",
            "alpha": 0.1,
            "best": false
          }
        ]
      },
      {
        "y": "100",
        "cells": [
          {
            "value": 0.24,
            "display": "0.24",
            "alpha": 0.11,
            "best": false
          },
          {
            "value": 0.41,
            "display": "0.41",
            "alpha": 0.19,
            "best": false
          },
          {
            "value": 0.58,
            "display": "0.58",
            "alpha": 0.27,
            "best": false
          },
          {
            "value": 0.44,
            "display": "0.44",
            "alpha": 0.2,
            "best": false
          },
          {
            "value": 0.43,
            "display": "0.43",
            "alpha": 0.2,
            "best": false
          },
          {
            "value": 0.39,
            "display": "0.39",
            "alpha": 0.18,
            "best": false
          },
          {
            "value": 0.17,
            "display": "0.17",
            "alpha": 0.08,
            "best": false
          },
          {
            "value": 0.09,
            "display": "0.09",
            "alpha": 0.04,
            "best": false
          }
        ]
      },
      {
        "y": "150",
        "cells": [
          {
            "value": 0.23,
            "display": "0.23",
            "alpha": 0.11,
            "best": false
          },
          {
            "value": 0.21,
            "display": "0.21",
            "alpha": 0.1,
            "best": false
          },
          {
            "value": 0.22,
            "display": "0.22",
            "alpha": 0.1,
            "best": false
          },
          {
            "value": 0.22,
            "display": "0.22",
            "alpha": 0.1,
            "best": false
          },
          {
            "value": 0.2,
            "display": "0.20",
            "alpha": 0.09,
            "best": false
          },
          {
            "value": 0.12,
            "display": "0.12",
            "alpha": 0.05,
            "best": false
          },
          {
            "value": 0.03,
            "display": "0.03",
            "alpha": 0.04,
            "best": false
          },
          {
            "value": 0.18,
            "display": "0.18",
            "alpha": 0.09,
            "best": false
          }
        ]
      }
    ]
  },
  historySeries: {
    "optimizationHistory": "Optimization history",
    "objectiveByTrialBestSo": "objective by trial · best so far",
    "value00": "0.0",
    "value05": "0.5",
    "value10": "1.0",
    "value15": "1.5",
    "value0": "0",
    "trial60": "trial 60",
    "value120": "120",
    "bestPath": "M0.0,243.3 L8.4,243.3 L16.8,228.9 L25.2,228.9 L33.6,218.3 L42.0,200.8 L50.4,200.8 L58.8,200.8 L67.2,165.2 L75.6,165.2 L84.0,165.2 L92.4,160.0 L100.8,160.0 L109.2,160.0 L117.6,160.0 L126.1,160.0 L134.5,158.6 L142.9,158.6 L151.3,158.6 L159.7,158.6 L168.1,158.6 L176.5,158.6 L184.9,125.5 L193.3,125.5 L201.7,125.5 L210.1,125.5 L218.5,125.5 L226.9,125.5 L235.3,122.9 L243.7,122.9 L252.1,107.6 L260.5,107.6 L268.9,107.6 L277.3,107.6 L285.7,107.6 L294.1,107.6 L302.5,107.6 L310.9,107.6 L319.3,99.1 L327.7,99.1 L336.1,99.1 L344.5,99.1 L352.9,98.8 L361.3,98.8 L369.7,98.8 L378.2,96.5 L386.6,72.8 L395.0,72.8 L403.4,72.8 L411.8,72.8 L420.2,72.8 L428.6,72.8 L437.0,72.8 L445.4,64.1 L453.8,64.1 L462.2,64.1 L470.6,50.0 L479.0,50.0 L487.4,50.0 L495.8,50.0 L504.2,50.0 L512.6,50.0 L521.0,50.0 L529.4,50.0 L537.8,50.0 L546.2,50.0 L554.6,50.0 L563.0,50.0 L571.4,50.0 L579.8,50.0 L588.2,50.0 L596.6,50.0 L605.0,50.0 L613.4,50.0 L621.8,50.0 L630.3,50.0 L638.7,44.3 L647.1,44.3 L655.5,44.3 L663.9,44.3 L672.3,44.3 L680.7,44.3 L689.1,44.3 L697.5,24.2 L705.9,24.2 L714.3,24.2 L722.7,24.2 L731.1,24.2 L739.5,24.2 L747.9,24.2 L756.3,24.2 L764.7,24.2 L773.1,24.2 L781.5,24.2 L789.9,24.2 L798.3,24.2 L806.7,24.2 L815.1,24.2 L823.5,24.2 L831.9,24.2 L840.3,24.2 L848.7,24.2 L857.1,24.2 L865.5,24.2 L873.9,24.2 L882.4,24.2 L890.8,24.2 L899.2,24.2 L907.6,24.2 L916.0,24.2 L924.4,24.2 L932.8,24.2 L941.2,24.2 L949.6,24.2 L958.0,24.2 L966.4,24.2 L974.8,24.2 L983.2,24.2 L991.6,24.2 L1000.0,24.2",
    "points": [
      {
        "x": "-2.0",
        "y": "241.3",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "6.3",
        "y": "241.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "14.7",
        "y": "226.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "23.0",
        "y": "230.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "31.3",
        "y": "216.3",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "39.7",
        "y": "198.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "48.0",
        "y": "207.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "56.3",
        "y": "218.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "64.7",
        "y": "163.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "73.0",
        "y": "211.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "81.3",
        "y": "174.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "89.7",
        "y": "158.0",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "98.0",
        "y": "167.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "106.3",
        "y": "218.0",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "114.7",
        "y": "208.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "123.0",
        "y": "172.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "131.3",
        "y": "156.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "139.7",
        "y": "180.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "148.0",
        "y": "205.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "156.3",
        "y": "186.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "164.7",
        "y": "157.3",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "173.0",
        "y": "157.5",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "181.3",
        "y": "123.5",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "189.7",
        "y": "192.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "198.0",
        "y": "157.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "206.3",
        "y": "141.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "214.7",
        "y": "125.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "223.0",
        "y": "215.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "231.3",
        "y": "120.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "239.7",
        "y": "181.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "248.0",
        "y": "105.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "256.3",
        "y": "112.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "264.7",
        "y": "106.0",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "273.0",
        "y": "201.7",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "281.3",
        "y": "143.7",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "289.7",
        "y": "159.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "298.0",
        "y": "120.0",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "306.3",
        "y": "197.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "314.7",
        "y": "97.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "323.0",
        "y": "137.7",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "331.3",
        "y": "149.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "339.7",
        "y": "167.5",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "348.0",
        "y": "96.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "356.3",
        "y": "101.5",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "364.7",
        "y": "136.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "373.0",
        "y": "94.5",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "381.3",
        "y": "70.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "389.7",
        "y": "118.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "398.0",
        "y": "160.3",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "406.3",
        "y": "111.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "414.7",
        "y": "234.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "423.0",
        "y": "80.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "431.3",
        "y": "82.3",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "439.7",
        "y": "62.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "448.0",
        "y": "93.0",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "456.3",
        "y": "85.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "464.7",
        "y": "48.0",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "473.0",
        "y": "131.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "481.3",
        "y": "102.3",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "489.7",
        "y": "129.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "498.0",
        "y": "130.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "506.3",
        "y": "51.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "514.7",
        "y": "144.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "523.0",
        "y": "79.7",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "531.3",
        "y": "76.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "539.7",
        "y": "69.7",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "548.0",
        "y": "139.0",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "556.3",
        "y": "129.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "564.7",
        "y": "64.3",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "573.0",
        "y": "114.5",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "581.3",
        "y": "125.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "589.7",
        "y": "91.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "598.0",
        "y": "115.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "606.3",
        "y": "124.7",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "614.7",
        "y": "148.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "623.0",
        "y": "68.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "631.3",
        "y": "42.3",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "639.7",
        "y": "66.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "648.0",
        "y": "73.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "656.3",
        "y": "79.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "664.7",
        "y": "77.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "673.0",
        "y": "79.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "681.3",
        "y": "51.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "689.7",
        "y": "22.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "698.0",
        "y": "171.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "706.3",
        "y": "85.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "714.7",
        "y": "107.0",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "723.0",
        "y": "27.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "731.3",
        "y": "188.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "739.7",
        "y": "68.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "748.0",
        "y": "137.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "756.3",
        "y": "166.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "764.7",
        "y": "89.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "773.0",
        "y": "101.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "781.3",
        "y": "90.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "789.7",
        "y": "87.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "798.0",
        "y": "104.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "806.3",
        "y": "126.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "814.7",
        "y": "68.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "823.0",
        "y": "110.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "831.3",
        "y": "100.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "839.7",
        "y": "102.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "848.0",
        "y": "144.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "856.3",
        "y": "114.5",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "864.7",
        "y": "143.8",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "873.0",
        "y": "206.3",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "881.3",
        "y": "63.0",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "889.7",
        "y": "98.9",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "898.0",
        "y": "38.5",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "906.3",
        "y": "126.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "914.7",
        "y": "50.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "923.0",
        "y": "35.2",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "931.3",
        "y": "96.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "939.7",
        "y": "148.7",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "948.0",
        "y": "52.7",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "956.3",
        "y": "92.4",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "964.7",
        "y": "52.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "973.0",
        "y": "56.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "981.3",
        "y": "87.6",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      },
      {
        "x": "989.7",
        "y": "51.1",
        "width": "4",
        "height": "5",
        "fill": "#7A8391",
        "fillOpacity": ".8"
      }
    ]
  },
  parameterImportance: {
    "parameterImportance": "Parameter importance",
    "fanovaImportance120TrialsBayesian": "fANOVA importance · 120 trials · Bayesian (TPE)",
    "values": [
      {
        "label": "fast_window",
        "display": "0.46",
        "width": "92.0%"
      },
      {
        "label": "slow_window",
        "display": "0.31",
        "width": "62.0%"
      },
      {
        "label": "signal_threshold",
        "display": "0.12",
        "width": "24.0%"
      },
      {
        "label": "size_pct_equity",
        "display": "0.07",
        "width": "14.0%"
      },
      {
        "label": "stop_pct",
        "display": "0.04",
        "width": "8.0%"
      }
    ]
  },
  parallelCoordinates: {
    "parallelCoordinates": "Parallel coordinates",
    "value46CompletedTrialsWhiteBest": "46 completed trials · white = best",
    "fastWindow": "fast_window",
    "slowWindow": "slow_window",
    "threshold": "threshold",
    "sizePct": "size_pct",
    "sharpeOOS": "Sharpe (OOS)",
    "trials": [
      {
        "d": "M80,44.3 L290,113.8 L500,162.1 L710,80.4 L920,125.3",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.23322774382336306",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.8154167,
          0.5258333,
          0.3245833,
          0.665,
          0.4779167
        ]
      },
      {
        "d": "M80,201.9 L290,45.7 L500,120.0 L710,16.3 L920,112.6",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.26239721375056974",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.15875,
          0.8095833,
          0.5,
          0.9320833,
          0.5308333
        ]
      },
      {
        "d": "M80,23.9 L290,166.4 L500,182.2 L710,114.2 L920,61.3",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.41393318799335155",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.9004167,
          0.3066667,
          0.2408333,
          0.5241667,
          0.7445833
        ]
      },
      {
        "d": "M80,48.5 L290,87.6 L500,202.7 L710,143.3 L920,222.3",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.12061076772687067",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.7979167,
          0.635,
          0.1554167,
          0.4029167,
          0.07375
        ]
      },
      {
        "d": "M80,148.3 L290,22.2 L500,153.7 L710,76.2 L920,93.3",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.3130874663331983",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.3820833,
          0.9075,
          0.3595833,
          0.6825,
          0.61125
        ]
      },
      {
        "d": "M80,198.5 L290,78.6 L500,212.5 L710,189.4 L920,102.4",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.28815182360441083",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.1729167,
          0.6725,
          0.1145833,
          0.2108333,
          0.5733333
        ]
      },
      {
        "d": "M80,202.0 L290,17.8 L500,136.4 L710,91.3 L920,17.7",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.5857358303595736",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.1583333,
          0.9258333,
          0.4316667,
          0.6195833,
          0.92625
        ]
      },
      {
        "d": "M80,206.2 L290,10.2 L500,221.3 L710,97.7 L920,85.7",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.33511981506413646",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.1408333,
          0.9575,
          0.0779167,
          0.5929167,
          0.6429167
        ]
      },
      {
        "d": "M80,13.1 L290,151.2 L500,21.7 L710,87.0 L920,125.1",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.23360247942259948",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.9454167,
          0.37,
          0.9095833,
          0.6375,
          0.47875
        ]
      },
      {
        "d": "M80,192.7 L290,178.1 L500,149.7 L710,153.8 L920,148.2",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.1890968885006089",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.1970833,
          0.2579167,
          0.37625,
          0.3591667,
          0.3825
        ]
      },
      {
        "d": "M80,52.2 L290,147.5 L500,91.7 L710,221.5 L920,199.0",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.12989775922443736",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.7825,
          0.3854167,
          0.6179167,
          0.0770833,
          0.1708333
        ]
      },
      {
        "d": "M80,73.8 L290,34.1 L500,161.1 L710,222.9 L920,178.8",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.14705511991450146",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.6925,
          0.8579167,
          0.32875,
          0.07125,
          0.255
        ]
      },
      {
        "d": "M80,150.7 L290,149.4 L500,106.5 L710,163.6 L920,87.7",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.32932669067503817",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.3720833,
          0.3775,
          0.55625,
          0.3183333,
          0.6345833
        ]
      },
      {
        "d": "M80,57.1 L290,57.7 L500,66.9 L710,101.5 L920,172.6",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.15400811012854848",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.7620833,
          0.7595833,
          0.72125,
          0.5770833,
          0.2808333
        ]
      },
      {
        "d": "M80,44.9 L290,166.3 L500,40.8 L710,131.6 L920,91.6",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.3179484887785804",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.8129167,
          0.3070833,
          0.83,
          0.4516667,
          0.6183333
        ]
      },
      {
        "d": "M80,120.2 L290,86.2 L500,155.0 L710,102.8 L920,68.0",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.3912606151853464",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.4991667,
          0.6408333,
          0.3541667,
          0.5716667,
          0.7166667
        ]
      },
      {
        "d": "M80,150.5 L290,97.9 L500,129.6 L710,126.6 L920,145.6",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.19358393968920198",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.3729167,
          0.5920833,
          0.46,
          0.4725,
          0.3933333
        ]
      },
      {
        "d": "M80,109.7 L290,73.9 L500,191.8 L710,197.9 L920,48.9",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.45885721942744995",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.5429167,
          0.6920833,
          0.2008333,
          0.1754167,
          0.79625
        ]
      },
      {
        "d": "M80,210.5 L290,55.5 L500,63.0 L710,182.1 L920,90.1",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.3222674115066644",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.1229167,
          0.76875,
          0.7375,
          0.24125,
          0.6245833
        ]
      },
      {
        "d": "M80,174.2 L290,36.0 L500,186.6 L710,204.6 L920,221.9",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.1206695066817174",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.2741667,
          0.85,
          0.2225,
          0.1475,
          0.0754167
        ]
      },
      {
        "d": "M80,71.9 L290,183.4 L500,160.9 L710,15.1 L920,68.1",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.39090590037527895",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.7004167,
          0.2358333,
          0.3295833,
          0.9370833,
          0.71625
        ]
      },
      {
        "d": "M80,67.7 L290,103.3 L500,89.1 L710,227.6 L920,51.2",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.4501218407612679",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.7179167,
          0.5695833,
          0.62875,
          0.0516667,
          0.7866667
        ]
      },
      {
        "d": "M80,157.6 L290,42.0 L500,138.8 L710,29.5 L920,229.9",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.12000010386469363",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.3433333,
          0.825,
          0.4216667,
          0.8770833,
          0.0420833
        ]
      },
      {
        "d": "M80,14.3 L290,208.9 L500,117.6 L710,124.1 L920,13.0",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.6064057175388367",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.9404167,
          0.1295833,
          0.51,
          0.4829167,
          0.9458333
        ]
      },
      {
        "d": "M80,72.3 L290,14.0 L500,30.7 L710,136.5 L920,197.5",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.13091680889057902",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.69875,
          0.9416667,
          0.8720833,
          0.43125,
          0.1770833
        ]
      },
      {
        "d": "M80,197.9 L290,73.9 L500,20.7 L710,83.7 L920,153.8",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.17993696663188352",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.1754167,
          0.6920833,
          0.91375,
          0.65125,
          0.3591667
        ]
      },
      {
        "d": "M80,98.6 L290,85.5 L500,174.3 L710,77.3 L920,186.2",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.13982786183559573",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.5891667,
          0.64375,
          0.27375,
          0.6779167,
          0.2241667
        ]
      },
      {
        "d": "M80,223.9 L290,215.9 L500,122.6 L710,76.9 L920,180.4",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.14543502412461207",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.0670833,
          0.1004167,
          0.4891667,
          0.6795833,
          0.2483333
        ]
      },
      {
        "d": "M80,142.7 L290,77.5 L500,172.1 L710,115.1 L920,97.4",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.30174395259877107",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.4054167,
          0.6770833,
          0.2829167,
          0.5204167,
          0.5941667
        ]
      },
      {
        "d": "M80,140.7 L290,184.1 L500,77.6 L710,75.8 L920,188.4",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.13785595548161475",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.41375,
          0.2329167,
          0.6766667,
          0.6841667,
          0.215
        ]
      },
      {
        "d": "M80,52.4 L290,85.8 L500,39.4 L710,58.4 L920,121.2",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.24218762915697412",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.7816667,
          0.6425,
          0.8358333,
          0.7566667,
          0.495
        ]
      },
      {
        "d": "M80,72.5 L290,160.8 L500,86.2 L710,211.9 L920,153.9",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.17982268798017892",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.6979167,
          0.33,
          0.6408333,
          0.1170833,
          0.35875
        ]
      },
      {
        "d": "M80,118.7 L290,35.2 L500,79.6 L710,30.0 L920,38.8",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.4978320134440376",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.5054167,
          0.8533333,
          0.6683333,
          0.875,
          0.8383333
        ]
      },
      {
        "d": "M80,16.4 L290,94.1 L500,94.3 L710,126.8 L920,181.3",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.1444641449678413",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.9316667,
          0.6079167,
          0.6070833,
          0.4716667,
          0.2445833
        ]
      },
      {
        "d": "M80,54.8 L290,95.7 L500,194.4 L710,177.2 L920,181.4",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.14438897744312054",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.7716667,
          0.60125,
          0.19,
          0.2616667,
          0.2441667
        ]
      },
      {
        "d": "M80,71.0 L290,98.6 L500,185.8 L710,78.7 L920,106.1",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.27866728920225836",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.7041667,
          0.5891667,
          0.2258333,
          0.6720833,
          0.5579167
        ]
      },
      {
        "d": "M80,171.3 L290,132.2 L500,11.6 L710,199.0 L920,177.9",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.14799583781892275",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.28625,
          0.4491667,
          0.9516667,
          0.1708333,
          0.25875
        ]
      },
      {
        "d": "M80,99.4 L290,45.2 L500,27.2 L710,142.2 L920,60.9",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.41557394943649256",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.5858333,
          0.8116667,
          0.8866667,
          0.4075,
          0.74625
        ]
      },
      {
        "d": "M80,203.9 L290,145.0 L500,41.5 L710,83.7 L920,131.7",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.21974264108465213",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.1504167,
          0.3958333,
          0.8270833,
          0.65125,
          0.45125
        ]
      },
      {
        "d": "M80,98.3 L290,122.8 L500,109.5 L710,35.5 L920,15.4",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.5959427873559479",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.5904167,
          0.4883333,
          0.54375,
          0.8520833,
          0.9358333
        ]
      },
      {
        "d": "M80,185.9 L290,63.9 L500,22.2 L710,96.4 L920,119.9",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.2452348829443672",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.2254167,
          0.73375,
          0.9075,
          0.5983333,
          0.5004167
        ]
      },
      {
        "d": "M80,148.0 L290,123.5 L500,102.3 L710,95.5 L920,204.9",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.12649723734471113",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.3833333,
          0.4854167,
          0.57375,
          0.6020833,
          0.14625
        ]
      },
      {
        "d": "M80,10.3 L290,169.3 L500,109.5 L710,186.4 L920,91.1",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.3193101199465899",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.9570833,
          0.2945833,
          0.54375,
          0.2233333,
          0.6204167
        ]
      },
      {
        "d": "M80,213.6 L290,156.2 L500,145.4 L710,161.1 L920,122.8",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.23869605361142734",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.11,
          0.3491667,
          0.3941667,
          0.32875,
          0.4883333
        ]
      },
      {
        "d": "M80,195.2 L290,122.1 L500,55.0 L710,91.7 L920,16.6",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.5905969284995871",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.1866667,
          0.49125,
          0.7708333,
          0.6179167,
          0.9308333
        ]
      },
      {
        "d": "M80,21.0 L290,124.9 L500,127.1 L710,62.3 L920,36.5",
        "fill": "none",
        "stroke": "#6B9EFF",
        "strokeWidth": "1",
        "strokeOpacity": "0.5069968349071807",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": false,
        "normalizedValues": [
          0.9125,
          0.4795833,
          0.4704167,
          0.7404167,
          0.8479167
        ]
      },
      {
        "d": "M80,161.8 L290,133.2 L500,186.0 L710,120.0 L920,21.0",
        "fill": "none",
        "stroke": "#E5E7EB",
        "strokeWidth": "2",
        "strokeOpacity": "1",
        "vectorEffect": "non-scaling-stroke",
        "strokeLinejoin": "round",
        "best": true,
        "normalizedValues": [
          0.3258333,
          0.445,
          0.225,
          0.5,
          0.9125
        ]
      }
    ]
  },
  isOos: {
    "inSampleVsOutOf": "In-sample vs out-of-sample",
    "redISOOSOverfit": "red = IS ≫ OOS (overfit)",
    "value16": "1.6",
    "value08": "0.8",
    "value0": "0",
    "inSampleSharpe": "in-sample Sharpe",
    "value24": "2.4",
    "points": [
      {
        "x": "538.0",
        "y": "233.3",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "664.3",
        "y": "223.3",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "687.8",
        "y": "211.3",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "510.9",
        "y": "254.3",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "505.2",
        "y": "239.7",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "398.0",
        "y": "262.7",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "445.8",
        "y": "251.9",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "471.1",
        "y": "249.8",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "799.8",
        "y": "241.9",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "156.8",
        "y": "271.7",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "114.7",
        "y": "278.0",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "920.4",
        "y": "253.5",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "507.3",
        "y": "236.2",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "693.9",
        "y": "195.5",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "912.8",
        "y": "222.5",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "733.2",
        "y": "251.6",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "563.5",
        "y": "230.0",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "949.1",
        "y": "244.4",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "621.1",
        "y": "220.7",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "443.7",
        "y": "265.0",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "179.7",
        "y": "278.3",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "156.3",
        "y": "293.2",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "789.4",
        "y": "264.7",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "893.5",
        "y": "259.0",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "354.0",
        "y": "251.8",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "526.0",
        "y": "241.4",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "675.5",
        "y": "214.8",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "603.8",
        "y": "219.0",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "272.3",
        "y": "261.3",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "908.4",
        "y": "247.8",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "548.9",
        "y": "229.2",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "711.3",
        "y": "278.9",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "685.4",
        "y": "224.2",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "435.3",
        "y": "239.5",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "698.2",
        "y": "266.0",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "186.9",
        "y": "274.3",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "544.9",
        "y": "233.5",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "648.5",
        "y": "192.1",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "626.3",
        "y": "248.2",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "289.3",
        "y": "278.6",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "178.5",
        "y": "258.3",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "98.3",
        "y": "293.2",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "120.8",
        "y": "283.2",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "181.3",
        "y": "256.0",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "482.4",
        "y": "265.0",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "565.5",
        "y": "233.8",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "703.0",
        "y": "253.0",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "435.0",
        "y": "230.9",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      },
      {
        "x": "764.7",
        "y": "263.4",
        "width": "6",
        "height": "7",
        "fill": "#E06C75",
        "fillOpacity": ".75"
      },
      {
        "x": "26.6",
        "y": "286.0",
        "width": "6",
        "height": "7",
        "fill": "#6B9EFF",
        "fillOpacity": ".75"
      }
    ]
  },
  trialResults: {
    "trialResults": "Trial results",
    "value8Of120SortedBy": "8 of 120 · sorted by objective",
    "runSelectedInBacktesting": "Run selected in Backtesting",
    "trial": "Trial",
    "parameters": "Parameters",
    "objective": "Objective",
    "returnIS": "Return IS %",
    "maxDD": "Max DD %",
    "validSharpe": "Valid. Sharpe",
    "status": "Status",
    "duration": "Duration",
    "rows": [
      {
        "id": "t_0088",
        "parameters": "f20 s50 t0.0 z2.0",
        "objective": "1.47",
        "returnIs": "1.92",
        "maxDrawdown": "-0.62",
        "validationSharpe": "1.31",
        "status": "completed",
        "duration": "38.1 s",
        "selected": true,
        "statusDot": "dot g"
      },
      {
        "id": "t_0101",
        "parameters": "f20 s60 t0.0 z2.0",
        "objective": "1.44",
        "returnIs": "1.88",
        "maxDrawdown": "-0.66",
        "validationSharpe": "1.28",
        "status": "completed",
        "duration": "37.4 s",
        "selected": false,
        "statusDot": "dot g"
      },
      {
        "id": "t_0074",
        "parameters": "f15 s50 t0.2 z2.0",
        "objective": "1.39",
        "returnIs": "1.71",
        "maxDrawdown": "-0.58",
        "validationSharpe": "1.24",
        "status": "completed",
        "duration": "41.0 s",
        "selected": false,
        "statusDot": "dot g"
      },
      {
        "id": "t_0117",
        "parameters": "f25 s60 t0.0 z1.5",
        "objective": "1.21",
        "returnIs": "2.04",
        "maxDrawdown": "-0.81",
        "validationSharpe": "0.84",
        "status": "completed",
        "duration": "36.8 s",
        "selected": false,
        "statusDot": "dot g"
      },
      {
        "id": "t_0119",
        "parameters": "f10 s30 t0.5 z3.0",
        "objective": "0.62",
        "returnIs": "1.12",
        "maxDrawdown": "-1.31",
        "validationSharpe": "0.41",
        "status": "completed",
        "duration": "35.2 s",
        "selected": false,
        "statusDot": "dot g"
      },
      {
        "id": "t_0118",
        "parameters": "f30 s80 t0.0 z2.0",
        "objective": null,
        "returnIs": null,
        "maxDrawdown": null,
        "validationSharpe": null,
        "status": "running",
        "duration": "19.4 s…",
        "selected": false,
        "statusDot": "dot b"
      },
      {
        "id": "t_0120",
        "parameters": "f40 s100 t0.2 z2.0",
        "objective": null,
        "returnIs": null,
        "maxDrawdown": null,
        "validationSharpe": null,
        "status": "queued",
        "duration": null,
        "selected": false,
        "statusDot": "dot h"
      },
      {
        "id": "t_0093",
        "parameters": "f50 s60 t0.0 z1.0",
        "objective": null,
        "returnIs": null,
        "maxDrawdown": null,
        "validationSharpe": null,
        "status": "failed",
        "duration": "2.9 s",
        "selected": false,
        "statusDot": "dot r"
      }
    ],
    "missingValue": "—",
    "backtestingHref": "/backtesting"
  },
  execution: {
    "execution": "Execution",
    "rayCluster8Slots": "ray cluster · 8 slots",
    "cancelSearch": "Cancel search",
    "activeWorkers": "Active workers",
    "value68": "6 / 8",
    "queuedTrials": "Queued trials",
    "value24": "24",
    "completed": "Completed",
    "value70": "70",
    "failed": "Failed",
    "value1": "1",
    "cpu71": "CPU 71%",
    "fillWidth": "71%",
    "memory58": "Memory 58%",
    "fillWidth2": "58%",
    "slots": [
      {
        "id": "w-01",
        "assignment": "t_0118",
        "background": "#101722",
        "assignmentClass": "mono xs mut",
        "dotClass": "dot b"
      },
      {
        "id": "w-02",
        "assignment": "t_0119",
        "background": "#101722",
        "assignmentClass": "mono xs mut",
        "dotClass": "dot b"
      },
      {
        "id": "w-03",
        "assignment": "t_0117",
        "background": "#101722",
        "assignmentClass": "mono xs mut",
        "dotClass": "dot b"
      },
      {
        "id": "w-04",
        "assignment": "t_0116",
        "background": "#101722",
        "assignmentClass": "mono xs mut",
        "dotClass": "dot b"
      },
      {
        "id": "w-05",
        "assignment": "t_0115",
        "background": "#101722",
        "assignmentClass": "mono xs mut",
        "dotClass": "dot b"
      },
      {
        "id": "w-06",
        "assignment": "t_0114",
        "background": "#101722",
        "assignmentClass": "mono xs mut",
        "dotClass": "dot b"
      },
      {
        "id": "w-07",
        "assignment": "idle",
        "background": "#13161B",
        "assignmentClass": "mono xs mut",
        "dotClass": "dot h"
      },
      {
        "id": "w-08",
        "assignment": "down",
        "background": "#13161B",
        "assignmentClass": "mono xs mut",
        "dotClass": "dot r"
      }
    ]
  },
};

function checkSearchId(searchId: string) {
  if (searchId !== optimizationSearchId) throw new Error(`Unknown optimization search: ${searchId}`);
}

export const mockOptimizationSource: OptimizationDataSource = {
  async getSearch(searchId) {
    checkSearchId(searchId);
    return fixture;
  },
  subscribe(searchId, onUpdate) {
    checkSearchId(searchId);
    onUpdate(fixture.searchProgress);
    return () => {};
  },
};

export function getOptimizationSource(): OptimizationDataSource {
  const source = process.env.VITE_DATA_SOURCE ?? "mock";
  if (source === "mock") return mockOptimizationSource;
  throw new Error(`Optimization data source "${source}" is not configured`);
}
