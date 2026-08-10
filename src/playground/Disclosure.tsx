import { useId, useState, type ReactNode } from "react";

interface DisclosureProps {
  title: string;
  children: ReactNode;
}

export function Disclosure({
  title,
  children,
}: DisclosureProps) {
  const [open, setOpen] = useState(false);

  const id = useId();

  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div>
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((current) => !current);
        }}
      >
        {title}
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
      >
        {children}
      </div>
    </div>
  );
}