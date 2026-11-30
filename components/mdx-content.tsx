import * as runtime from "react/jsx-runtime";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { MdxCallout } from "@/components/mdx-callout";
import { MermaidDiagram } from "@/components/mermaid-diagram";

type MDXComponents = Record<string, unknown>;

function getCodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getCodeText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const element = node as { props?: { children?: ReactNode } };
    return getCodeText(element.props?.children);
  }
  return "";
}

function Pre(props: ComponentPropsWithoutRef<"pre">) {
  const child = Array.isArray(props.children) ? props.children[0] : props.children;
  if (child && typeof child === "object" && "props" in child) {
    const codeElement = child as { props?: { className?: string; children?: ReactNode } };
    const className = codeElement.props?.className ?? "";
    const source = getCodeText(codeElement.props?.children).trim();
    const directive = source.match(/^@render\s+([a-z0-9-]+)\s*(?:\r?\n|$)/i);
    const renderType = directive?.[1].toLowerCase();
    const chart = directive ? source.slice(directive[0].length).trim() : source;

    if (renderType === "mermaid" || /(?:language-mermaid|\bmermaid\b)/.test(className)) {
      return <MermaidDiagram chart={chart} />;
    }
  }

  return <pre {...props} />;
}

const sharedComponents: MDXComponents = {
  Callout: MdxCallout,
  Mermaid: ({ children }: { children?: ReactNode }) => (
    <MermaidDiagram chart={getCodeText(children)} />
  ),
  pre: Pre,
};

function renderMDX(code: string, components?: MDXComponents) {
  // Velite emits a function body that expects the jsx runtime as arguments[0].
  const fn = new Function(code);
  const Component = fn({ ...runtime }).default as (props: {
    components?: MDXComponents;
  }) => ReactNode;

  return Component({ components: { ...sharedComponents, ...components } });
}

interface MdxContentProps {
  code: string;
  components?: MDXComponents;
}

export function MdxContent({ code, components }: MdxContentProps) {
  return <>{renderMDX(code, components)}</>;
}
