import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main
      id="main"
      data-mode="sky"
      style={{ minHeight: "100svh", display: "grid", placeItems: "center", textAlign: "center", padding: "var(--gutter)" }}
    >
      <div>
        <p className="readout">404 · Signal lost</p>
        <h1 className="h2" style={{ margin: "16px 0 24px" }}>
          This page drifted off.
        </h1>
        <ButtonLink href="/">Back to Stratosfi</ButtonLink>
      </div>
    </main>
  );
}
