import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  variant?: "content" | "workspace";
};

/** Shared homepage-inspired frame. Interactive workspaces retain their own contrast. */
export default function PageShell({ children, className = "", variant = "workspace" }: Props) {
  return (
    <div className={["portfolio-page relative z-10", className].join(" ")}>
      <div className="portfolio-frame">
        <div className={[
          variant === "content" ? "portfolio-content portfolio-panel" : "portfolio-workspace",
          "p-3 sm:p-5 lg:p-6",
        ].join(" ")}>
          {children}
        </div>
      </div>
    </div>
  );
}
