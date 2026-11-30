import type { ReactNode } from "react";

type CalloutVariant = "tip" | "note" | "warning";

const labels: Record<CalloutVariant, string> = {
  tip: "Tip",
  note: "Nota",
  warning: "Atención",
};

interface MdxCalloutProps {
  variant?: CalloutVariant;
  title?: string;
  children: ReactNode;
}

export function MdxCallout({ variant = "note", title, children }: MdxCalloutProps) {
  const heading = title ?? labels[variant];

  return (
    <aside
      data-callout={variant}
      className="mdx-callout my-8 rounded-lg border border-border bg-surface px-5 py-4"
      role="note"
    >
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">{heading}</p>
      <div className="mdx-callout-body text-[0.98rem] leading-relaxed text-foreground [&_p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}
