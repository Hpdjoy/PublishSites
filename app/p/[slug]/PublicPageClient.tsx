"use client";

import { useEffect, useState, useMemo } from "react";
import './public-page.css';

interface Block {
  id: string;
  type: string;
  data: Record<string, any>;
  style?: Record<string, any>;
  settings: {
    x: number;
    y: number;
    width: number | string;
    height: number | string;
    zIndex: number;
  };
}

interface PageSettings {
  backgroundColor?: string;
  backgroundImage?: string;
  fontFamily?: string;
}

// Build inline style from block.style object
function blockStyleToCSS(style?: Record<string, any>, isMobile?: boolean): React.CSSProperties {
  if (!style) return {};
  const s: React.CSSProperties = {};
  if (style.fontFamily) s.fontFamily = style.fontFamily;
  if (style.fontSize) {
    if (isMobile) {
      // Scale font sizes down for mobile readability
      const px = parseInt(style.fontSize);
      if (!isNaN(px)) {
        if (px >= 48) s.fontSize = '28px';
        else if (px >= 36) s.fontSize = '22px';
        else if (px >= 28) s.fontSize = '20px';
        else if (px >= 22) s.fontSize = '17px';
        else s.fontSize = style.fontSize;
      } else {
        s.fontSize = style.fontSize;
      }
    } else {
      s.fontSize = style.fontSize;
    }
  }
  if (style.fontWeight) s.fontWeight = style.fontWeight;
  if (style.fontStyle) s.fontStyle = style.fontStyle;
  if (style.textDecoration) s.textDecoration = style.textDecoration;
  if (style.textTransform) s.textTransform = style.textTransform as any;
  if (style.color) s.color = style.color;
  if (style.backgroundColor) s.backgroundColor = style.backgroundColor;
  if (style.textAlign) s.textAlign = isMobile ? 'center' as const : style.textAlign as any;
  if (style.lineHeight) s.lineHeight = style.lineHeight;
  if (style.letterSpacing) s.letterSpacing = style.letterSpacing;
  if (style.borderRadius) s.borderRadius = style.borderRadius;
  if (style.padding) s.padding = isMobile ? '16px 20px' : style.padding;
  if (style.opacity) s.opacity = parseInt(style.opacity) / 100;
  if (style.borderWidth) {
    s.border = `${style.borderWidth} solid ${style.borderColor || "rgba(0,0,0,0.15)"}`;
  }
  return s;
}

// Accordion with toggle state
function PublicAccordion({ items }: { items: { title: string; content: string }[] }) {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <div style={{ width: "100%", height: "100%", overflowY: "auto" }}>
      {items.map((item, i) => (
        <div key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", marginBottom: "8px" }}>
          <div
            onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
            style={{ padding: "12px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", fontWeight: 500 }}
          >
            {item.title}
            <span>{openIdx === i ? "▲" : "▼"}</span>
          </div>
          {openIdx === i && (
            <div style={{ padding: "0 0 16px 0", fontSize: "0.9rem", opacity: 0.7 }}>
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Tabs with active state
function PublicTabs({ items }: { items: string[] }) {
  const [active, setActive] = useState(0);
  return (
    <div style={{ display: "flex", gap: "8px", padding: "4px", background: "rgba(0,0,0,0.2)", borderRadius: "8px", height: "100%", width: "100%", alignItems: "center", flexWrap: "wrap" }}>
      {items.map((item, i) => (
        <div
          key={i}
          onClick={() => setActive(i)}
          style={{
            flex: 1, textAlign: "center", padding: "8px 16px", borderRadius: "6px", fontSize: "0.9rem", cursor: "pointer",
            background: active === i ? "rgba(255,255,255,0.1)" : "transparent",
            color: active === i ? "#fff" : "rgba(255,255,255,0.6)",
            transition: "all 0.2s",
            fontWeight: active === i ? 600 : 400,
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}

// Render a single block's inner content
function BlockContent({ block }: { block: Block }) {
  switch (block.type) {
    case "heading": {
      const Tag = (block.data.level || "h2") as any;
      return <Tag style={{ margin: 0 }}>{block.data.text}</Tag>;
    }
    case "text":
      return <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{block.data.text}</p>;
    case "image":
      return block.data.src ? (
        <img
          src={block.data.src}
          alt={block.data.alt || ""}
          style={{ width: "100%", height: "100%", objectFit: block.data.objectFit || "cover", display: "block" }}
        />
      ) : null;
    case "video": {
      const src = block.data.src || "";
      if (src.includes("youtube.com") || src.includes("youtu.be")) {
        const embedUrl = src.includes("watch?v=")
          ? src.replace("watch?v=", "embed/")
          : src.replace("youtu.be/", "youtube.com/embed/");
        return <iframe src={embedUrl} frameBorder="0" allowFullScreen title="Video" style={{ width: "100%", height: "100%" }} />;
      }
      return <video src={src} controls style={{ width: "100%", height: "100%" }} />;
    }
    case "button":
      return (
        <a
          href={block.data.href || block.data.url || "#"}
          style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", textDecoration: "none", color: "inherit", fontWeight: 600 }}
        >
          {block.data.text || "Click Me"}
        </a>
      );
    case "divider":
      return (
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center" }}>
          <div style={{ width: "100%", borderTopWidth: block.data.thickness || "1px", borderTopStyle: block.data.style || "solid", borderColor: "inherit" }} />
        </div>
      );
    case "card":
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%", height: "100%" }}>
          <h3 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 600 }}>{block.data.title}</h3>
          <p style={{ margin: 0, fontSize: "0.9rem", opacity: 0.7 }}>{block.data.description}</p>
        </div>
      );
    case "accordion":
      return <PublicAccordion items={block.data.items || []} />;
    case "tabs":
      return <PublicTabs items={block.data.items || []} />;
    case "alert":
      return (
        <div style={{ width: "100%", height: "100%", display: "flex", gap: "12px", alignItems: "flex-start" }}>
          <span style={{ fontSize: "1.2rem" }}>⚠️</span>
          <div>
            <strong style={{ fontSize: "0.95rem", display: "block" }}>{block.data.title}</strong>
            <span style={{ fontSize: "0.85rem", opacity: 0.8 }}>{block.data.description}</span>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export default function PublicPageClient({
  blocks,
  pageTitle,
  pageSlug,
  pageSettings,
}: {
  blocks: Block[];
  pageTitle: string;
  pageSlug: string;
  pageSettings?: PageSettings;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [scale, setScale] = useState(1);

  // Dynamically calculate the CANVAS_WIDTH based on the widest placed elements
  // This matches the editor's auto-expanding canvas behavior (so scaling is proportional)
  const CANVAS_WIDTH = useMemo(() => {
    if (!blocks || blocks.length === 0) return 1200;
    const maxWidth = Math.max(
      1200,
      ...blocks.map(b => {
        const x = typeof b.settings.x === 'number' ? b.settings.x : 0;
        const w = typeof b.settings.width === 'number' ? b.settings.width : parseInt(String(b.settings.width)) || 0;
        return x + w + 100;
      })
    );
    return maxWidth;
  }, [blocks]);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Bebas+Neue&family=Dancing+Script:wght@400;700&family=Inter:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,700&family=Merriweather:wght@400;700&family=Montserrat:wght@400;600;700&family=Poppins:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,700&family=Raleway:wght@400;600;700&family=Roboto:wght@400;500;700&family=Space+Grotesk:wght@400;500;600&display=swap";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      const mobile = vw < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setScale(vw / CANVAS_WIDTH);
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [CANVAS_WIDTH]);

  const pageStyle: React.CSSProperties = {
    backgroundColor: (pageSettings?.backgroundColor && pageSettings.backgroundColor !== '') ? pageSettings.backgroundColor : '#ffffff',
    fontFamily: pageSettings?.fontFamily || "Inter, sans-serif",
    ...(pageSettings?.backgroundImage
      ? { backgroundImage: `url(${pageSettings.backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
      : {}),
  };

  // Sort blocks by Y position for mobile stacking order
  const sortedBlocks = [...blocks].sort((a, b) => a.settings.y - b.settings.y);

  // Desktop: canvas height from lowest block
  const canvasHeight = Math.max(
    600,
    ...blocks.map(b => {
      const y = typeof b.settings.y === 'number' ? b.settings.y : 0;
      const h = typeof b.settings.height === 'number' ? b.settings.height : parseInt(String(b.settings.height)) || 100;
      return y + h + 60;
    })
  );

  // ─── MOBILE LAYOUT ───
  if (isMobile) {
    return (
      <div className="public-page public-page--mobile" style={pageStyle}>
        <div className="public-canvas--mobile">
          {sortedBlocks.map((block) => {
            const customStyle = blockStyleToCSS(block.style, true);
            return (
              <div
                key={block.id}
                className="public-block--mobile"
                style={customStyle}
              >
                <BlockContent block={block} />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ─── DESKTOP LAYOUT ───
  return (
    <div className="public-page" style={pageStyle}>
      <div
        className="public-canvas"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top center",
          width: CANVAS_WIDTH,
          height: canvasHeight,
          marginBottom: canvasHeight * (scale - 1),
        }}
      >
        {blocks.map((block) => {
          const customStyle = blockStyleToCSS(block.style, false);
          return (
            <div
              key={block.id}
              className="public-block-wrapper"
              style={{
                left: `${block.settings.x}px`,
                top: `${block.settings.y}px`,
                width: `${block.settings.width}${typeof block.settings.width === 'number' ? 'px' : ''}`,
                height: `${block.settings.height}${typeof block.settings.height === 'number' ? 'px' : ''}`,
                zIndex: block.settings.zIndex,
                ...customStyle,
              }}
            >
              <BlockContent block={block} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
