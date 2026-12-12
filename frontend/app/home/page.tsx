import { getHomeSource } from "../../src/data/home";
import { HomeReport } from "./report";

export default function HomePage() {
  return <HomeReport home={getHomeSource().getHome()} />;
}
