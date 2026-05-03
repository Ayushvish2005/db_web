import { ComponentProps } from "react";
import {
  AlertTriangle,
  Info,
  CheckCircle2,
  Flame,
  Terminal,
  FileCode,
  Lightbulb,
  Zap,
} from "lucide-react";

/* ─── Base typography components ─── */

export const components = {
  h1: (props: ComponentProps<"h1">) => (
    <h1
      className="text-4xl font-bold mb-2 text-foreground tracking-tight"
      {...props}
    />
  ),
  h2: (props: ComponentProps<"h2">) => (
    <h2
      id={slugify(props.children)}
      className="text-2xl font-bold mt-14 mb-4 text-foreground tracking-tight border-b border-white/[0.06] pb-3 scroll-mt-24"
      {...props}
    />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3
      id={slugify(props.children)}
      className="text-lg font-semibold mt-10 mb-3 text-foreground tracking-tight scroll-mt-24"
      {...props}
    />
  ),
  h4: (props: ComponentProps<"h4">) => (
    <h4
      className="text-base font-semibold mt-8 mb-2 text-foreground/90 tracking-tight scroll-mt-24"
      {...props}
    />
  ),
  p: (props: ComponentProps<"p">) => (
    <p className="leading-7 text-[#a1a1aa] mb-5 [&:not(:first-child)]:mt-0" {...props} />
  ),
  ul: (props: ComponentProps<"ul">) => (
    <ul className="list-none mb-6 text-[#a1a1aa] space-y-2 ml-0" {...props} />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol className="list-decimal list-inside mb-6 text-[#a1a1aa] space-y-2 ml-1" {...props} />
  ),
  li: (props: ComponentProps<"li">) => (
    <li className="leading-7 pl-2 relative before:content-['›'] before:absolute before:left-[-0.5rem] before:text-white/20 before:font-mono" {...props} />
  ),
  code: (props: ComponentProps<"code">) => {
    const isInline = typeof props.children === "string";
    if (!isInline) return <code {...props} />;
    return (
      <code
        className="bg-white/[0.06] text-[#e4e4e7] px-1.5 py-0.5 rounded-md text-[13px] font-mono border border-white/[0.06]"
        {...props}
      />
    );
  },
  pre: (props: ComponentProps<"pre">) => (
    <pre
      className="bg-[#09090b] border border-white/[0.06] rounded-lg p-4 overflow-x-auto mb-6 text-sm leading-6 [&>code]:bg-transparent [&>code]:border-0 [&>code]:p-0"
      {...props}
    />
  ),
  a: (props: ComponentProps<"a">) => (
    <a
      className="text-white font-medium underline underline-offset-4 decoration-white/20 hover:decoration-white/60 transition-all"
      {...props}
    />
  ),
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote
      className="border-l-2 border-white/10 pl-6 italic text-[#a1a1aa]/80 my-6 py-1"
      {...props}
    />
  ),
  table: (props: ComponentProps<"table">) => (
    <div className="overflow-x-auto mb-6 rounded-lg border border-white/[0.06]">
      <table className="w-full text-sm" {...props} />
    </div>
  ),
  thead: (props: ComponentProps<"thead">) => (
    <thead className="bg-white/[0.03] border-b border-white/[0.06]" {...props} />
  ),
  th: (props: ComponentProps<"th">) => (
    <th
      className="text-left font-semibold text-foreground/90 px-4 py-3 text-xs uppercase tracking-wider"
      {...props}
    />
  ),
  td: (props: ComponentProps<"td">) => (
    <td className="px-4 py-3 text-[#a1a1aa] border-b border-white/[0.04]" {...props} />
  ),
  tr: (props: ComponentProps<"tr">) => (
    <tr className="hover:bg-white/[0.02] transition-colors" {...props} />
  ),
  hr: (props: ComponentProps<"hr">) => (
    <hr className="my-10 border-white/[0.06]" {...props} />
  ),
  img: (props: ComponentProps<"img">) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="rounded-lg border border-white/[0.06] my-6" alt="" {...props} />
  ),

  /* ─── Custom doc components ─── */
  Callout,
  CodeGroup,
  Step,
  Steps,
  Badge,
  Card,
  CardGroup,
  Param,
  ParamList,
};

/* ─── Utility ─── */

function slugify(children: React.ReactNode): string {
  if (typeof children === "string") {
    return children
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }
  return "";
}

/* ─── Callout ─── */

type CalloutVariant = "info" | "warning" | "danger" | "tip" | "note";

const calloutConfig: Record<
  CalloutVariant,
  { icon: React.ReactNode; border: string; bg: string; title: string }
> = {
  info: {
    icon: <Info className="w-4 h-4 text-blue-400" />,
    border: "border-blue-500/20",
    bg: "bg-blue-500/[0.05]",
    title: "Info",
  },
  warning: {
    icon: <AlertTriangle className="w-4 h-4 text-amber-400" />,
    border: "border-amber-500/20",
    bg: "bg-amber-500/[0.05]",
    title: "Warning",
  },
  danger: {
    icon: <Flame className="w-4 h-4 text-red-400" />,
    border: "border-red-500/20",
    bg: "bg-red-500/[0.05]",
    title: "Danger",
  },
  tip: {
    icon: <Lightbulb className="w-4 h-4 text-emerald-400" />,
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/[0.05]",
    title: "Tip",
  },
  note: {
    icon: <CheckCircle2 className="w-4 h-4 text-violet-400" />,
    border: "border-violet-500/20",
    bg: "bg-violet-500/[0.05]",
    title: "Note",
  },
};

function Callout({
  variant = "info",
  title,
  children,
}: {
  variant?: CalloutVariant;
  title?: string;
  children: React.ReactNode;
}) {
  const config = calloutConfig[variant];
  return (
    <div
      className={`rounded-lg border ${config.border} ${config.bg} p-4 my-6`}
    >
      <div className="flex items-center gap-2 mb-2 font-semibold text-sm text-foreground">
        {config.icon}
        <span>{title || config.title}</span>
      </div>
      <div className="text-[#a1a1aa] text-sm leading-6 [&>p]:mb-0">
        {children}
      </div>
    </div>
  );
}

/* ─── Code Group (tabbed code blocks) ─── */

function CodeGroup({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-white/[0.06] overflow-hidden mb-6 [&>pre]:rounded-none [&>pre]:border-0 [&>pre]:mb-0">
      {children}
    </div>
  );
}

/* ─── Steps ─── */

function Steps({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative ml-4 border-l border-white/[0.08] pl-8 space-y-8 my-8">
      {children}
    </div>
  );
}

function Step({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <div className="absolute -left-[2.55rem] top-0 w-5 h-5 rounded-full bg-[#09090b] border-2 border-white/20 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-white/40" />
      </div>
      <h4 className="text-base font-semibold text-foreground mb-2">{title}</h4>
      <div className="text-[#a1a1aa] text-sm leading-7 [&>p]:mb-3">
        {children}
      </div>
    </div>
  );
}

/* ─── Badge ─── */

function Badge({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
}) {
  const styles = {
    default: "bg-white/[0.06] text-white/70 border-white/[0.08]",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    danger: "bg-red-500/10 text-red-400 border-red-500/20",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${styles[variant]}`}
    >
      {children}
    </span>
  );
}

/* ─── Cards ─── */

function Card({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-5 hover:bg-white/[0.04] transition-colors">
      <div className="flex items-center gap-2 mb-2">
        {icon && <span className="text-white/60">{icon}</span>}
        <h4 className="font-semibold text-sm text-foreground">{title}</h4>
      </div>
      <div className="text-[#a1a1aa] text-sm leading-6">{children}</div>
    </div>
  );
}

function CardGroup({ children, cols = 2 }: { children: React.ReactNode; cols?: number }) {
  const gridCols =
    cols === 3
      ? "grid-cols-1 md:grid-cols-3"
      : cols === 1
        ? "grid-cols-1"
        : "grid-cols-1 md:grid-cols-2";
  return <div className={`grid ${gridCols} gap-4 my-6`}>{children}</div>;
}

/* ─── API Param ─── */

function Param({
  name,
  type,
  required,
  children,
}: {
  name: string;
  type: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="py-4 border-b border-white/[0.04] last:border-0">
      <div className="flex items-center gap-2 mb-1.5">
        <code className="text-sm font-mono font-semibold text-foreground">
          {name}
        </code>
        <span className="text-xs text-[#a1a1aa]/60 font-mono">{type}</span>
        {required && (
          <Badge variant="danger">required</Badge>
        )}
      </div>
      <div className="text-[#a1a1aa] text-sm leading-6 pl-0">{children}</div>
    </div>
  );
}

function ParamList({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.01] px-5 my-6 divide-y divide-white/[0.04]">
      {children}
    </div>
  );
}
