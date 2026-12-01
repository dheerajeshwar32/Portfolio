"use client";

import * as React from "react";
import { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  label: string;
}

interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  tabs: Tab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ className, tabs, activeTab, onTabChange, ...props }, ref) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [internalActiveIndex, setInternalActiveIndex] = useState(0);
    const activeIndex = activeTab
      ? Math.max(0, tabs.findIndex((t) => t.id === activeTab))
      : internalActiveIndex;
    const [hoverStyle, setHoverStyle] = useState<{ left?: string; width?: string }>({});
    const [activeStyle, setActiveStyle] = useState({ left: "0px", width: "0px" });
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const syncActiveIndicator = useCallback(() => {
      const activeElement = tabRefs.current[activeIndex];
      if (activeElement) {
        const { offsetLeft, offsetWidth } = activeElement;
        setActiveStyle({ left: `${offsetLeft}px`, width: `${offsetWidth}px` });
      }
    }, [activeIndex]);

    useEffect(() => {
      if (hoveredIndex !== null) {
        const hoveredElement = tabRefs.current[hoveredIndex];
        if (hoveredElement) {
          const { offsetLeft, offsetWidth } = hoveredElement;
          setHoverStyle({ left: `${offsetLeft}px`, width: `${offsetWidth}px` });
        }
      }
    }, [hoveredIndex]);

    useEffect(() => {
      const frame = requestAnimationFrame(syncActiveIndicator);
      window.addEventListener("resize", syncActiveIndicator);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", syncActiveIndicator);
      };
    }, [syncActiveIndicator]);

    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[30px] transition-all duration-300 ease-out bg-secondary rounded-[6px] flex items-center"
            style={{ ...hoverStyle, opacity: hoveredIndex !== null ? 1 : 0 }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-6px] h-[2px] bg-foreground transition-all duration-300 ease-out"
            style={activeStyle}
          />
          <div role="tablist" aria-label="Portfolio sections" className="relative flex space-x-[6px] items-center">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                className={cn(
                  "px-3 py-2 cursor-pointer transition-colors duration-300 h-[30px] rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  index === activeIndex
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground/80"
                )}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => {
                  setInternalActiveIndex(index);
                  onTabChange?.(tab.id);
                }}
              >
                <span className="text-sm font-medium leading-5 whitespace-nowrap flex items-center justify-center h-full">
                  {tab.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }
);
Tabs.displayName = "Tabs";

export { Tabs };
