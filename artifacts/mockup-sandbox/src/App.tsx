import { useEffect, useState, type ComponentType } from "react";

import { modules as discoveredModules } from "./.generated/mockup-components";

type ModuleMap = Record<string, () => Promise<Record<string, unknown>>>;

function _resolveComponent(
  mod: Record<string, unknown>,
  name: string,
): ComponentType | undefined {
  const fns = Object.values(mod).filter(
    (v) => typeof v === "function",
  ) as ComponentType[];
  return (
    (mod.default as ComponentType) ||
    (mod.Preview as ComponentType) ||
    (mod[name] as ComponentType) ||
    fns[fns.length - 1]
  );
}

function PreviewRenderer({
  componentPath,
  modules,
}: {
  componentPath: string;
  modules: ModuleMap;
}) {
  const [Component, setComponent] = useState<ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setComponent(null);
    setError(null);

    async function loadComponent(): Promise<void> {
      const key = `./components/mockups/${componentPath}.tsx`;
      const loader = modules[key];
      if (!loader) {
        setError(`No component found at ${componentPath}.tsx`);
        return;
      }

      try {
        const mod = await loader();
        if (cancelled) {
          return;
        }
        const name = componentPath.split("/").pop()!;
        const comp = _resolveComponent(mod, name);
        if (!comp) {
          setError(
            `No exported React component found in ${componentPath}.tsx\n\nMake sure the file has at least one exported function component.`,
          );
          return;
        }
        setComponent(() => comp);
      } catch (e) {
        if (cancelled) {
          return;
        }

        const message = e instanceof Error ? e.message : String(e);
        setError(`Failed to load preview.\n${message}`);
      }
    }

    void loadComponent();

    return () => {
      cancelled = true;
    };
  }, [componentPath, modules]);

  if (error) {
    return (
      <pre style={{ color: "red", padding: "2rem", fontFamily: "system-ui" }}>
        {error}
      </pre>
    );
  }

  if (!Component) return null;

  return <Component />;
}

function getBasePath(): string {
  return import.meta.env.BASE_URL.replace(/\/$/, "");
}

function getPreviewExamplePath(): string {
  const basePath = getBasePath();
  return `${basePath}/preview/ComponentName`;
}

const RIPPLE_BOARDS = [
  {
    id: "board1",
    path: "ripple/Board1ColorTypography",
    label: "Board 1",
    title: "Color & Typography",
    description: "Palette, type specimen, contrast audit, dark mode",
    color: "#0EA5E9",
  },
  {
    id: "board2",
    path: "ripple/Board2LogoConcepts",
    label: "Board 2",
    title: "Logo Concepts",
    description: "Wordmark, icon+text, icon-only, app icon, SVG source",
    color: "#0369A1",
  },
  {
    id: "board3",
    path: "ripple/Board3BrandInAction",
    label: "Board 3",
    title: "Brand in Action",
    description: "Mobile feed, share card, app store listing",
    color: "#F97316",
  },
  {
    id: "board4",
    path: "ripple/Board4Guidelines",
    label: "Board 4",
    title: "Brand Guidelines",
    description: "Color rules, type hierarchy, voice & tone, accessibility",
    color: "#0284C7",
  },
];

function RippleCanvasGallery() {
  const basePath = getBasePath();

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F0FAFF",
      fontFamily: "'Inter', sans-serif",
      padding: "40px 48px 64px",
      boxSizing: "border-box",
    }}>
      <div style={{
        marginBottom: 40,
        paddingBottom: 24,
        borderBottom: "2px solid #E0F4FE",
        display: "flex",
        alignItems: "center",
        gap: 20,
      }}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="5.5" fill="#0EA5E9" />
          <circle cx="20" cy="20" r="11" stroke="#0EA5E9" strokeWidth="2.5" opacity="0.7" />
          <circle cx="20" cy="20" r="17" stroke="#0EA5E9" strokeWidth="2" opacity="0.35" />
          <circle cx="20" cy="20" r="19" stroke="#0EA5E9" strokeWidth="1.2" opacity="0.18" />
        </svg>
        <div>
          <p style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 700,
            fontSize: 12,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#0EA5E9",
            margin: "0 0 4px",
          }}>Ripple — Brand Identity Kit</p>
          <h1 style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 800,
            fontSize: 28,
            color: "#0F172A",
            margin: 0,
            lineHeight: 1.2,
          }}>Visual Design System Canvas</h1>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#94A3B8", margin: 0 }}>4 boards · June 2026</p>
          <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 600, color: "#64748B", margin: "2px 0 0" }}>"Every referral creates a ripple."</p>
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 28,
      }}>
        {RIPPLE_BOARDS.map((board) => {
          const iframeUrl = `${basePath}/preview/${board.path}`;
          return (
            <div key={board.id} style={{
              background: "#FFFFFF",
              borderRadius: 20,
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(14,165,233,0.08), 0 8px 32px rgba(14,165,233,0.06)",
              border: "1px solid #E0F4FE",
              display: "flex",
              flexDirection: "column",
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 20px",
                background: "#FAFEFF",
                borderBottom: "1px solid #E0F4FE",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 10, height: 10, borderRadius: 999,
                    background: board.color,
                  }} />
                  <div>
                    <span style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#94A3B8",
                      marginRight: 8,
                    }}>{board.label}</span>
                    <span style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontWeight: 800,
                      fontSize: 14,
                      color: "#0F172A",
                    }}>{board.title}</span>
                  </div>
                </div>
                <a
                  href={iframeUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 700,
                    fontSize: 12,
                    color: board.color,
                    textDecoration: "none",
                    padding: "4px 10px",
                    borderRadius: 6,
                    background: board.color + "12",
                  }}
                >
                  Open ↗
                </a>
              </div>

              <div style={{ padding: "0 20px 12px", paddingTop: 10, borderBottom: "1px solid #F0FAFF" }}>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  color: "#64748B",
                  margin: 0,
                }}>{board.description}</p>
              </div>

              <div style={{ flex: 1, position: "relative", minHeight: 640 }}>
                <iframe
                  src={iframeUrl}
                  title={board.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: 640,
                    border: "none",
                    display: "block",
                  }}
                  loading="lazy"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        marginTop: 40,
        padding: "20px 28px",
        background: "#FFFFFF",
        borderRadius: 16,
        border: "1px solid #E0F4FE",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div>
          <p style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 14, color: "#0F172A", margin: "0 0 4px" }}>Design Tokens</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#64748B", margin: 0 }}>CSS custom properties and Tailwind config tokens are embedded in each board's source file</p>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {[
            { label: "Primary", hex: "#0EA5E9" },
            { label: "Accent", hex: "#F97316" },
            { label: "Background", hex: "#F0FAFF" },
            { label: "Text", hex: "#0F172A" },
          ].map(t => (
            <div key={t.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 14, height: 14, borderRadius: 4, background: t.hex, boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)" }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#64748B" }}>{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Gallery() {
  const hasBoardsContext = true;

  if (hasBoardsContext) {
    return <RippleCanvasGallery />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-semibold text-gray-900 mb-3">
          Component Preview Server
        </h1>
        <p className="text-gray-500 mb-4">
          This server renders individual components for the workspace canvas.
        </p>
        <p className="text-sm text-gray-400">
          Access component previews at{" "}
          <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">
            {getPreviewExamplePath()}
          </code>
        </p>
      </div>
    </div>
  );
}

function getPreviewPath(): string | null {
  const basePath = getBasePath();
  const { pathname } = window.location;
  const local =
    basePath && pathname.startsWith(basePath)
      ? pathname.slice(basePath.length) || "/"
      : pathname;
  const match = local.match(/^\/preview\/(.+)$/);
  return match ? match[1] : null;
}

function App() {
  const previewPath = getPreviewPath();

  if (previewPath) {
    return (
      <PreviewRenderer
        componentPath={previewPath}
        modules={discoveredModules}
      />
    );
  }

  return <Gallery />;
}

export default App;
