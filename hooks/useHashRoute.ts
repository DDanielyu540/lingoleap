import { useEffect, useState } from "react";

export const PAGE_IDS = ["today", "vocab", "read", "write", "talk", "quest", "me"] as const;
export type PageId = (typeof PAGE_IDS)[number];

export type RouteInfo = {
  page: PageId;
  tab: string | null;
};

function parse(): RouteInfo {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [pathPart, queryPart] = raw.split("?");
  const first = pathPart.split("/").filter(Boolean)[0] ?? "today";
  const page: PageId = (PAGE_IDS as readonly string[]).includes(first)
    ? (first as PageId)
    : "today";
  const params = new URLSearchParams(queryPart ?? "");
  return { page, tab: params.get("tab") };
}

export function navigate(to: string) {
  if (window.location.hash === to) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = to;
  }
}

export function useHashRoute(): RouteInfo {
  const [route, setRoute] = useState<RouteInfo>(() => parse());
  useEffect(() => {
    const onChange = () => setRoute(parse());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}
