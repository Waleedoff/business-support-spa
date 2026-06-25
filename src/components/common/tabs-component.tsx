import { useState } from "react";
import { SizesEnum } from "src/core/enums/design-system.enum";
import { TapsModel } from "src/core/types/user.type";

export interface TapsProps {
  size?: string;
  tabList?: TapsModel[];
  color?: string;
  underline?: boolean;
  activeTab?: number;
  onTabChange?: (id: number) => void;
}

export function TabsComponent({
  size = SizesEnum.Medium,
  tabList,
  activeTab: controlledActive,
  onTabChange,
}: TapsProps) {
  const [internalActive, setInternalActive] = useState(tabList?.[0]?.id ?? 1);
  const activeTab = controlledActive ?? internalActive;

  const handleTabClick = (id: number) => {
    setInternalActive(id);
    onTabChange?.(id);
  };

  const textSize = size === SizesEnum.Large ? "text-sm" : "text-xs";
  const iconSize = size === SizesEnum.Large ? "w-4 h-4" : "w-3.5 h-3.5";

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {tabList?.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`relative flex items-center gap-1.5 px-4 py-2 rounded font-medium leading-none transition-colors duration-150 ${textSize} ${
              isActive
                ? "bg-primary text-white shadow-sm"
                : "text-secondary hover:text-primary hover:bg-primary-50"
            }`}
          >
            {tab.notification && (
              <span className="absolute top-1 end-1 w-1.5 h-1.5 bg-danger rounded-full" />
            )}
            {tab.icon && (
              <span className={`${iconSize} flex-shrink-0`}>{tab.icon}</span>
            )}
            {tab.title}
          </button>
        );
      })}
    </div>
  );
}

export default TabsComponent;
