"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { menuCategories, menuItems, type MenuCategoryId } from "@/lib/menu-data";
import { MenuItemCard } from "@/components/sections/MenuItemCard";

type FilterId = "all" | MenuCategoryId;

export function MenuBrowser() {
  const [active, setActive] = useState<FilterId>("all");

  const tabs = useMemo(
    () => [{ id: "all" as FilterId, label: "Tümü" }, ...menuCategories.map((c) => ({ id: c.id, label: c.shortLabel }))],
    []
  );

  const groups = useMemo(() => {
    const list = active === "all" ? menuCategories : menuCategories.filter((c) => c.id === active);
    return list.map((category) => ({
      category,
      items: menuItems.filter((item) => item.category === category.id),
    }));
  }, [active]);

  return (
    <div>
      <div className="sticky top-[4.5rem] z-30 -mx-5 border-b border-line bg-cream/95 px-5 py-3 backdrop-blur-sm sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              aria-pressed={active === tab.id}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors",
                active === tab.id
                  ? "bg-burgundy text-cream"
                  : "bg-ink/5 text-ink/60 hover:bg-ink/10"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 space-y-14">
        {groups.map(({ category, items }) => (
          <div key={category.id} id={category.id}>
            <div className="mb-2 border-b border-ink/15 pb-3">
              <h2 className="font-display text-2xl text-ink sm:text-3xl">{category.label}</h2>
              <p className="mt-1 text-sm text-ink/50">{category.description}</p>
            </div>
            <div>
              {items.map((item) => (
                <MenuItemCard key={item.slug} item={item} withImage />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
