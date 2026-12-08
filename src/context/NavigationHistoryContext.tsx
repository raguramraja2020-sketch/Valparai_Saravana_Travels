"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export interface NavHistorySnapshot {
  section: string;
  mobileMenuOpen: boolean;
  faqIdx: number | null;
  fleetFilter: string;
  packageFilter: string;
}

const DEFAULT_SNAPSHOT: NavHistorySnapshot = {
  section: "home",
  mobileMenuOpen: false,
  faqIdx: 0,
  fleetFilter: "All Cars",
  packageFilter: "all",
};

const NAV_STORAGE_KEY = "saravana_travels_nav_snapshot_v1";

interface NavigationHistoryContextValue {
  activeSection: string;
  mobileMenuOpen: boolean;
  faqIdx: number | null;
  fleetFilter: string;
  packageFilter: string;
  navigateToSection: (sectionId: string) => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  toggleFaq: (idx: number) => void;
  setFleetFilter: (category: string) => void;
  setPackageFilter: (region: string) => void;
  setPassiveSection: (sectionId: string) => void;
}

const NavigationHistoryContext = createContext<NavigationHistoryContextValue | null>(null);

function scrollToSectionElement(sectionId: string, instant = false) {
  if (typeof window === "undefined") return;
  if (sectionId === "home") {
    window.scrollTo({ top: 0, behavior: instant ? "instant" : "smooth" });
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: instant ? "instant" : "smooth", block: "start" });
  }
}

function mergeHistoryState(snapshot: NavHistorySnapshot) {
  const current =
    window.history.state && typeof window.history.state === "object" ? window.history.state : {};
  return { ...current, stNav: snapshot };
}

function snapshotsEqual(a: NavHistorySnapshot, b: NavHistorySnapshot): boolean {
  return (
    a.section === b.section &&
    a.mobileMenuOpen === b.mobileMenuOpen &&
    a.faqIdx === b.faqIdx &&
    a.fleetFilter === b.fleetFilter &&
    a.packageFilter === b.packageFilter
  );
}

export function NavigationHistoryProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<NavHistorySnapshot>(DEFAULT_SNAPSHOT);
  const [passiveSection, setPassiveSection] = useState<string>("home");
  const snapshotRef = useRef<NavHistorySnapshot>(DEFAULT_SNAPSHOT);

  const persistSnapshot = useCallback((next: NavHistorySnapshot) => {
    try {
      sessionStorage.setItem(NAV_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }, []);

  const commitPushState = useCallback(
    (next: NavHistorySnapshot, targetHashSection?: string) => {
      if (typeof window === "undefined") return;
      if (snapshotsEqual(snapshotRef.current, next)) return;

      snapshotRef.current = next;
      setSnapshot(next);
      setPassiveSection(next.section);
      persistSnapshot(next);

      const base = `${window.location.pathname}${window.location.search}`;
      const hash = targetHashSection
        ? targetHashSection === "home"
          ? "#home"
          : `#${targetHashSection}`
        : window.location.hash;

      window.history.pushState(mergeHistoryState(next), "", `${base}${hash}`);
    },
    [persistSnapshot]
  );

  const commitReplaceState = useCallback(
    (next: NavHistorySnapshot, targetHashSection?: string) => {
      if (typeof window === "undefined") return;
      snapshotRef.current = next;
      setSnapshot(next);
      setPassiveSection(next.section);
      persistSnapshot(next);

      const base = `${window.location.pathname}${window.location.search}`;
      const hash = targetHashSection
        ? targetHashSection === "home"
          ? "#home"
          : `#${targetHashSection}`
        : window.location.hash;

      window.history.replaceState(mergeHistoryState(next), "", `${base}${hash}`);
    },
    [persistSnapshot]
  );

  // Hydrate initial state from History API or URL hash or sessionStorage on mount (refresh/direct URL support)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const hashSection = window.location.hash.replace(/^#/, "").trim();
    const existingHistorySnap = window.history.state?.stNav as NavHistorySnapshot | undefined;

    let restored: NavHistorySnapshot = { ...DEFAULT_SNAPSHOT };

    if (existingHistorySnap) {
      restored = {
        ...DEFAULT_SNAPSHOT,
        ...existingHistorySnap,
        mobileMenuOpen: false, // Never leave drawer unexpectedly open across full page reloads
      };
    } else {
      try {
        const raw = sessionStorage.getItem(NAV_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<NavHistorySnapshot>;
          restored = {
            ...DEFAULT_SNAPSHOT,
            ...parsed,
            mobileMenuOpen: false,
            section: hashSection || DEFAULT_SNAPSHOT.section,
          };
        }
      } catch {
        // Ignore invalid stored state
      }
    }

    if (hashSection) {
      restored = { ...restored, section: hashSection };
    }

    snapshotRef.current = restored;
    const base = `${window.location.pathname}${window.location.search}`;
    const currentHash = window.location.hash;
    window.history.replaceState(mergeHistoryState(restored), "", `${base}${currentHash}`);

    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setSnapshot(restored);
      setPassiveSection(restored.section);
    });

    if (hashSection && hashSection !== "home") {
      // Wait briefly for dynamic sections to lay out before scrolling on direct/refreshed hash URLs
      const timer = window.setTimeout(() => {
        if (!cancelled) scrollToSectionElement(hashSection, false);
      }, 80);
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      const cleanId = sectionId.replace(/^#/, "").trim() || "home";
      const cur = snapshotRef.current;

      const next: NavHistorySnapshot = {
        ...cur,
        section: cleanId,
        mobileMenuOpen: false,
      };

      // If coming from an open mobile drawer, replace the transient overlay entry so pressing Back
      // returns directly to the prior section instead of reopening the closed menu.
      if (cur.mobileMenuOpen) {
        if (cur.section === cleanId) {
          commitReplaceState(next, cleanId);
        } else {
          commitReplaceState(next, cleanId);
        }
      } else if (cur.section !== cleanId) {
        commitPushState(next, cleanId);
      } else if (typeof window !== "undefined" && window.location.hash !== `#${cleanId}`) {
        commitPushState(next, cleanId);
      }

      scrollToSectionElement(cleanId);
    },
    [commitPushState, commitReplaceState]
  );

  const setMobileMenuOpen = useCallback(
    (open: boolean) => {
      const cur = snapshotRef.current;
      if (cur.mobileMenuOpen === open) return;

      if (open) {
        commitPushState({ ...cur, mobileMenuOpen: true });
      } else {
        // Only pop history if the active top entry belongs to our mobile menu overlay
        if (typeof window !== "undefined" && window.history.state?.stNav?.mobileMenuOpen === true) {
          window.history.back();
        } else {
          commitReplaceState({ ...cur, mobileMenuOpen: false });
        }
      }
    },
    [commitPushState, commitReplaceState]
  );

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen(!snapshotRef.current.mobileMenuOpen);
  }, [setMobileMenuOpen]);

  const toggleFaq = useCallback(
    (idx: number) => {
      const cur = snapshotRef.current;
      const nextFaqIdx = cur.faqIdx === idx ? null : idx;
      if (nextFaqIdx === cur.faqIdx) return;

      const base = cur.mobileMenuOpen ? { ...cur, mobileMenuOpen: false } : cur;
      commitPushState({ ...base, faqIdx: nextFaqIdx });
    },
    [commitPushState]
  );

  const setFleetFilter = useCallback(
    (category: string) => {
      const cur = snapshotRef.current;
      if (cur.fleetFilter === category) return;
      commitPushState({ ...cur, mobileMenuOpen: false, fleetFilter: category });
    },
    [commitPushState]
  );

  const setPackageFilter = useCallback(
    (region: string) => {
      const cur = snapshotRef.current;
      if (cur.packageFilter === region) return;
      commitPushState({ ...cur, mobileMenuOpen: false, packageFilter: region });
    },
    [commitPushState]
  );

  // Single centralized popstate listener (supports Android hardware/edge-swipe back and desktop back/forward)
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const prev = snapshotRef.current;
      const stateNav = event.state?.stNav as NavHistorySnapshot | undefined;

      if (stateNav) {
        const uiSubStateChanged =
          prev.mobileMenuOpen !== stateNav.mobileMenuOpen ||
          prev.faqIdx !== stateNav.faqIdx ||
          prev.fleetFilter !== stateNav.fleetFilter ||
          prev.packageFilter !== stateNav.packageFilter;

        snapshotRef.current = stateNav;
        setSnapshot(stateNav);
        setPassiveSection(stateNav.section);
        persistSnapshot(stateNav);

        // Only scroll when popping an actual section navigation entry (not an overlay/FAQ/filter state)
        if (!uiSubStateChanged && stateNav.section !== prev.section) {
          scrollToSectionElement(stateNav.section, false);
        }
        return;
      }

      // Fallback when browser pops to a hash entry without custom stNav metadata
      const hashSection = window.location.hash.replace(/^#/, "").trim() || "home";
      const fallback: NavHistorySnapshot = {
        ...prev,
        section: hashSection,
        mobileMenuOpen: false,
      };
      snapshotRef.current = fallback;
      setSnapshot(fallback);
      setPassiveSection(hashSection);
      persistSnapshot(fallback);
      window.history.replaceState(mergeHistoryState(fallback), "", window.location.href);

      if (hashSection !== prev.section) {
        scrollToSectionElement(hashSection, false);
      }
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        const navState = window.history.state?.stNav as NavHistorySnapshot | undefined;
        if (navState) {
          snapshotRef.current = navState;
          setSnapshot(navState);
          setPassiveSection(navState.section);
        }
      }
    };

    // Intercept same-page hash anchor clicks so Navbar, Hero, Footer, and in-page buttons maintain clean history
    const handleDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;

      const rawHref = anchor.getAttribute("href") || "";
      if (!rawHref.startsWith("#") || rawHref.length <= 1) return;

      event.preventDefault();
      navigateToSection(rawHref.slice(1));
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("pageshow", handlePageShow);
    document.addEventListener("click", handleDocumentClick, true);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("pageshow", handlePageShow);
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, [navigateToSection, persistSnapshot]);

  return (
    <NavigationHistoryContext.Provider
      value={{
        activeSection: passiveSection,
        mobileMenuOpen: snapshot.mobileMenuOpen,
        faqIdx: snapshot.faqIdx,
        fleetFilter: snapshot.fleetFilter,
        packageFilter: snapshot.packageFilter,
        navigateToSection,
        setMobileMenuOpen,
        toggleMobileMenu,
        toggleFaq,
        setFleetFilter,
        setPackageFilter,
        setPassiveSection,
      }}
    >
      {children}
    </NavigationHistoryContext.Provider>
  );
}

export function useNavigationHistory() {
  const ctx = useContext(NavigationHistoryContext);
  if (!ctx) {
    throw new Error("useNavigationHistory must be used within NavigationHistoryProvider");
  }
  return ctx;
}
