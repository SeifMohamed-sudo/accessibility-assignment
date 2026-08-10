import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
}

export function Tabs({ tabs }: TabsProps) {
  const [activeTab, setActiveTab] = useState(
    tabs[0]?.id ?? ""
  );

  const tabsId = useId();

  const tabRefs = useRef<
    Array<HTMLButtonElement | null>
  >([]);

  function getTabId(tabId: string) {
    return `${tabsId}-tab-${tabId}`;
  }

  function getPanelId(tabId: string) {
    return `${tabsId}-panel-${tabId}`;
  }

  function selectTab(index: number) {
    const tab = tabs[index];

    if (!tab) return;

    setActiveTab(tab.id);

    requestAnimationFrame(() => {
      tabRefs.current[index]?.focus();
    });
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    if (tabs.length === 0) return;

    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        nextIndex = (index + 1) % tabs.length;
        break;

      case "ArrowLeft":
        event.preventDefault();
        nextIndex =
          (index - 1 + tabs.length) % tabs.length;
        break;

      case "Home":
        event.preventDefault();
        nextIndex = 0;
        break;

      case "End":
        event.preventDefault();
        nextIndex = tabs.length - 1;
        break;

      default:
        return;
    }

    if (nextIndex !== null) {
      selectTab(nextIndex);
    }
  }

  if (tabs.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={`${tabsId}-heading`}>
      <h2 id={`${tabsId}-heading`}>Tabs Example</h2>

      <div
        role="tablist"
        aria-label="Example tabs"
      >
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={getTabId(tab.id)}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={getPanelId(tab.id)}
              tabIndex={isActive ? 0 : -1}
              onClick={() => {
                setActiveTab(tab.id);
              }}
              onKeyDown={(event) => {
                handleKeyDown(event, index);
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <div
            key={tab.id}
            id={getPanelId(tab.id)}
            role="tabpanel"
            aria-labelledby={getTabId(tab.id)}
            hidden={!isActive}
            tabIndex={0}
          >
            {tab.content}
          </div>
        );
      })}
    </section>
  );
}
