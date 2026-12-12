import { getReplaySource, replaySelection } from "../../src/data/replay";
import { ReplayReport } from "./report";

export default function ReplayPage() {
  return <ReplayReport replay={getReplaySource().getReplay(replaySelection.runId, replaySelection.instrument)} />;
}
