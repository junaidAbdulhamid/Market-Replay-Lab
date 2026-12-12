"use client";

import { use } from "react";
import type { HomeData } from "../../src/data/home";
import { HomeBreadcrumb, HomePanels } from "../(overview)/home-markup";
import { OverviewShell } from "../(overview)/overview";

function useHome(home: Promise<HomeData>) {
  return use(home);
}

export function HomeReport({ home }: { home: Promise<HomeData> }) {
  const data = useHome(home);
  return (
    <OverviewShell
      page="home"
      breadcrumb={<HomeBreadcrumb data={data} />}
      renderPanels={openPalette => <HomePanels data={data} openPalette={openPalette} />}
    />
  );
}
