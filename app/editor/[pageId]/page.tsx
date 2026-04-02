"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import { Rnd } from "react-rnd";
import {
  Save,
  ArrowLeft,
  Eye,
  Trash2,
  Copy,
  LayoutTemplate,
  Palette,
  AlignLeft,
  Settings,
  MousePointer2,
  Smartphone,
  Tablet,
  Monitor
} from "lucide-react";
import './editor.css';
import { componentRegistry, ComponentRegistration } from "../components/registry";
import "../components/builtin-components"; // Ensure components are registered
import { Block, BlockStyle, PageSettings, BlockSettings } from "../components/types";

const FONT_LIBRARY = [
  // Sans-Serif
  { name: 'Inter', value: 'Inter, sans-serif', category: 'Sans-Serif' },
  { name: 'Roboto', value: 'Roboto, sans-serif', category: 'Sans-Serif' },
  { name: 'Poppins', value: 'Poppins, sans-serif', category: 'Sans-Serif' },
  { name: 'Montserrat', value: 'Montserrat, sans-serif', category: 'Sans-Serif' },
  { name: 'Open Sans', value: 'Open Sans, sans-serif', category: 'Sans-Serif' },
  { name: 'Lato', value: 'Lato, sans-serif', category: 'Sans-Serif' },
  { name: 'Nunito', value: 'Nunito, sans-serif', category: 'Sans-Serif' },
  { name: 'Raleway', value: 'Raleway, sans-serif', category: 'Sans-Serif' },
  { name: 'Space Grotesk', value: 'Space Grotesk, sans-serif', category: 'Sans-Serif' },
  { name: 'DM Sans', value: 'DM Sans, sans-serif', category: 'Sans-Serif' },
  { name: 'Outfit', value: 'Outfit, sans-serif', category: 'Sans-Serif' },
  // Serif
  { name: 'Playfair Display', value: 'Playfair Display, serif', category: 'Serif' },
  { name: 'Merriweather', value: 'Merriweather, serif', category: 'Serif' },
  { name: 'Lora', value: 'Lora, serif', category: 'Serif' },
  { name: 'PT Serif', value: 'PT Serif, serif', category: 'Serif' },
  { name: 'Crimson Text', value: 'Crimson Text, serif', category: 'Serif' },
  { name: 'EB Garamond', value: 'EB Garamond, serif', category: 'Serif' },
  // Display
  { name: 'Bebas Neue', value: 'Bebas Neue, sans-serif', category: 'Display' },
  { name: 'Abril Fatface', value: 'Abril Fatface, cursive', category: 'Display' },
  { name: 'Permanent Marker', value: 'Permanent Marker, cursive', category: 'Display' },
  // Monospace
  { name: 'Source Code Pro', value: 'Source Code Pro, monospace', category: 'Monospace' },
  { name: 'JetBrains Mono', value: 'JetBrains Mono, monospace', category: 'Monospace' },
  { name: 'Fira Code', value: 'Fira Code, monospace', category: 'Monospace' },
  // Handwriting
  { name: 'Dancing Script', value: 'Dancing Script, cursive', category: 'Handwriting' },
  { name: 'Pacifico', value: 'Pacifico, cursive', category: 'Handwriting' },
  { name: 'Caveat', value: 'Caveat, cursive', category: 'Handwriting' },
];

const FONT_SIZES = ['12px','14px','16px','18px','20px','24px','28px','32px','40px','48px','56px','64px','72px','96px'];
const FONT_WEIGHTS = [
  { label: 'Thin', value: '100' },
  { label: 'Light', value: '300' },
  { label: 'Regular', value: '400' },
  { label: 'Medium', value: '500' },
  { label: 'Semibold', value: '600' },
  { label: 'Bold', value: '700' },
  { label: 'Extrabold', value: '800' },
  { label: 'Black', value: '900' },
];

// Reusable Color Picker inline (same as old logic) setup
function ColorPickerInput({ value, onChange, label }: { value: string; onChange: (v: string) => void; label?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <label className="style-label">{label}</label>}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <input 
          type="color" 
          value={value || "#ffffff"} 
          onChange={(e) => onChange(e.target.value)} 
          style={{ width: '28px', height: '28px', padding: 0, border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px', cursor: 'pointer', background: 'transparent' }}
        />
        <input 
          type="text" 
          className="input-base input-xs" 
          value={value || ""} 
          onChange={(e) => onChange(e.target.value)} 
          placeholder="transparent"
        />
      </div>
    </div>
  );
}

// Helper: parse "500px", "auto", or number into a pixel number
function parseSize(val: number | string): number {
  if (typeof val === 'number') return val;
  if (val === 'auto' || !val) return 100; // default fallback for auto-height blocks
  const n = parseInt(val, 10);
  return isNaN(n) ? 100 : n;
}

export default function InfiniteEditorPage() {
  const router = useRouter();
  const params = useParams();
  const pageId = params.pageId as string;

  const [pageTitle, setPageTitle] = useState("");
  const [pageSlug, setPageSlug] = useState("");
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [pageSettings, setPageSettings] = useState<PageSettings>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  // Device preview mode
  type ViewMode = 'desktop' | 'tablet' | 'mobile';
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');
  const VIEW_WIDTHS: Record<ViewMode, number> = { desktop: 1200, tablet: 768, mobile: 375 };

  // ── Multi-selection ──
  const [selectedBlockIds, setSelectedBlockIds] = useState<Set<string>>(new Set());
  // Convenience: single selected for backwards compat with inspector
  const selectedBlockId = selectedBlockIds.size === 1 ? Array.from(selectedBlockIds)[0] : null;

  // ── Undo/Redo history ──
  const [history, setHistory] = useState<Block[][]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const pushHistory = useCallback((newBlocks: Block[]) => {
    setHistory(prev => {
      const trimmed = prev.slice(0, historyIdx + 1);
      const next = [...trimmed, JSON.parse(JSON.stringify(newBlocks))];
      // Keep max 50 snapshots
      if (next.length > 50) next.shift();
      return next;
    });
    setHistoryIdx(prev => Math.min(prev + 1, 49));
  }, [historyIdx]);

  const undo = useCallback(() => {
    if (historyIdx <= 0) return;
    const prevIdx = historyIdx - 1;
    setBlocks(JSON.parse(JSON.stringify(history[prevIdx])));
    setHistoryIdx(prevIdx);
  }, [history, historyIdx]);

  const redo = useCallback(() => {
    if (historyIdx >= history.length - 1) return;
    const nextIdx = historyIdx + 1;
    setBlocks(JSON.parse(JSON.stringify(history[nextIdx])));
    setHistoryIdx(nextIdx);
  }, [history, historyIdx]);

  // ── Clipboard ──
  const clipboardRef = useRef<Block[]>([]);

  // Wrapper: set blocks AND push to undo history
  const setBlocksWithHistory = useCallback((newBlocks: Block[] | ((prev: Block[]) => Block[])) => {
    setBlocks(prev => {
      const resolved = typeof newBlocks === 'function' ? newBlocks(prev) : newBlocks;
      pushHistory(resolved);
      return resolved;
    });
  }, [pushHistory]);

  // Advanced alignment system
  interface GuideLine {
    type: 'h' | 'v';
    pos: number;
    start: number; // start coordinate perpendicular to the guide
    end: number;   // end coordinate perpendicular to the guide
    label?: string; // distance label
  }
  const [guides, setGuides] = useState<GuideLine[]>([]);
  const [distanceIndicators, setDistanceIndicators] = useState<{ x: number; y: number; label: string; vertical: boolean }[]>([]);

  const canvasRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ blockId: string; startPositions: Map<string, { x: number; y: number }> } | null>(null);
  const SNAP_THRESHOLD = 6;
  const CANVAS_WIDTH = 1200;

  // Helper: parse width/height which can be number or string like "300px"
  const parseSize = (val: number | string): number => {
    if (typeof val === 'number') return val;
    return parseInt(String(val)) || 0;
  };

  // Core alignment calculation
  const computeAlignmentGuides = useCallback((dragId: string, dx: number, dy: number) => {
    const dragBlock = blocks.find(b => b.id === dragId);
    if (!dragBlock) return { guides: [], indicators: [] };

    const w = parseSize(dragBlock.settings.width);
    const h = parseSize(dragBlock.settings.height);

    // Dragged block edges & centers
    const drag = {
      left: dx, right: dx + w, top: dy, bottom: dy + h,
      cx: dx + w / 2, cy: dy + h / 2,
    };

    const newGuides: GuideLine[] = [];
    const newIndicators: { x: number; y: number; label: string; vertical: boolean }[] = [];

    // Collect all other blocks' geometries
    const others = blocks.filter(b => b.id !== dragId).map(b => {
      const bw = parseSize(b.settings.width);
      const bh = parseSize(b.settings.height);
      return {
        left: b.settings.x, right: b.settings.x + bw,
        top: b.settings.y, bottom: b.settings.y + bh,
        cx: b.settings.x + bw / 2, cy: b.settings.y + bh / 2,
        w: bw, h: bh,
      };
    });

    // Canvas center guides
    const canvasCX = CANVAS_WIDTH / 2;
    if (Math.abs(drag.cx - canvasCX) < SNAP_THRESHOLD) {
      newGuides.push({ type: 'v', pos: canvasCX, start: 0, end: 4000 });
    }

    // Check alignment against each other block
    for (const o of others) {
      // Vertical guide checks (X-axis alignment)
      const vChecks: [number, number, string][] = [
        [drag.left, o.left, 'left-left'],
        [drag.right, o.right, 'right-right'],
        [drag.cx, o.cx, 'center-center'],
        [drag.left, o.right, 'left-right'],
        [drag.right, o.left, 'right-left'],
        [drag.left, o.cx, 'left-center'],
        [drag.right, o.cx, 'right-center'],
        [drag.cx, o.left, 'center-left'],
        [drag.cx, o.right, 'center-right'],
      ];

      for (const [dragVal, otherVal] of vChecks) {
        if (Math.abs(dragVal - otherVal) < SNAP_THRESHOLD) {
          const spanStart = Math.min(drag.top, drag.bottom, o.top, o.bottom);
          const spanEnd = Math.max(drag.top, drag.bottom, o.top, o.bottom);
          newGuides.push({ type: 'v', pos: otherVal, start: spanStart, end: spanEnd });
        }
      }

      // Horizontal guide checks (Y-axis alignment)
      const hChecks: [number, number, string][] = [
        [drag.top, o.top, 'top-top'],
        [drag.bottom, o.bottom, 'bottom-bottom'],
        [drag.cy, o.cy, 'center-center'],
        [drag.top, o.bottom, 'top-bottom'],
        [drag.bottom, o.top, 'bottom-top'],
        [drag.top, o.cy, 'top-center'],
        [drag.bottom, o.cy, 'bottom-center'],
        [drag.cy, o.top, 'center-top'],
        [drag.cy, o.bottom, 'center-bottom'],
      ];

      for (const [dragVal, otherVal] of hChecks) {
        if (Math.abs(dragVal - otherVal) < SNAP_THRESHOLD) {
          const spanStart = Math.min(drag.left, drag.right, o.left, o.right);
          const spanEnd = Math.max(drag.left, drag.right, o.left, o.right);
          newGuides.push({ type: 'h', pos: otherVal, start: spanStart, end: spanEnd });
        }
      }

      // Distance indicators — show gap between adjacent blocks
      // Vertical gap (block above/below)
      if (Math.abs(drag.cx - o.cx) < w * 0.5) {
        if (drag.top > o.bottom && drag.top - o.bottom < 200) {
          const gap = Math.round(drag.top - o.bottom);
          newIndicators.push({ x: Math.max(drag.cx, o.cx), y: o.bottom + gap / 2, label: `${gap}px`, vertical: true });
        }
        if (o.top > drag.bottom && o.top - drag.bottom < 200) {
          const gap = Math.round(o.top - drag.bottom);
          newIndicators.push({ x: Math.max(drag.cx, o.cx), y: drag.bottom + gap / 2, label: `${gap}px`, vertical: true });
        }
      }

      // Horizontal gap (block left/right)
      if (Math.abs(drag.cy - o.cy) < h * 0.5) {
        if (drag.left > o.right && drag.left - o.right < 200) {
          const gap = Math.round(drag.left - o.right);
          newIndicators.push({ x: o.right + gap / 2, y: Math.max(drag.cy, o.cy), label: `${gap}px`, vertical: false });
        }
        if (o.left > drag.right && o.left - drag.right < 200) {
          const gap = Math.round(o.left - drag.right);
          newIndicators.push({ x: drag.right + gap / 2, y: Math.max(drag.cy, o.cy), label: `${gap}px`, vertical: false });
        }
      }
    }

    // Deduplicate guides (same type + pos within 2px)
    const unique: GuideLine[] = [];
    for (const g of newGuides) {
      if (!unique.some(u => u.type === g.type && Math.abs(u.pos - g.pos) < 2)) {
        unique.push(g);
      }
    }

    return { guides: unique, indicators: newIndicators };
  }, [blocks]);

  // Load predefined fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Bebas+Neue&family=Caveat:wght@400;700&family=Crimson+Text:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@400;500;600;700&family=Dancing+Script:wght@400;700&family=EB+Garamond:ital,wght@0,400;0,700;1,400&family=Fira+Code:wght@400;500;600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lato:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,700;1,400&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Montserrat:wght@400;500;600;700&family=Nunito:wght@400;600;700&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@400;500;600;700&family=PT+Serif:ital,wght@0,400;0,700;1,400&family=Pacifico&family=Permanent+Marker&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Poppins:wght@400;500;600;700&family=Raleway:wght@400;500;600;700&family=Roboto:ital,wght@0,400;0,500;0,700;1,400&family=Source+Code+Pro:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap';
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    fetch(`/api/pages/${pageId}`)
      .then((res) => res.json())
      .then((data) => {
        setPageTitle(data.title || "Untitled Page");
        setPageSlug(data.slug || "");
        try {
          const parsed = JSON.parse(data.contentJSON || "{}");
          const loadedBlocks = parsed.blocks || [];
          setBlocks(loadedBlocks);
          setPageSettings(parsed.pageSettings || {});
          // First history snapshot
          setHistory([JSON.parse(JSON.stringify(loadedBlocks))]);
          setHistoryIdx(0);
        } catch {
          setBlocks([]);
        }
        setLoading(false);
      })
      .catch(() => {
        router.push("/dashboard");
      });
  }, [pageId, router]);

  const savePage = async () => {
    setSaving(true);
    await fetch(`/api/pages/${pageId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: pageTitle,
        contentJSON: JSON.stringify({ blocks, pageSettings }),
      }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("block-type");
    if (!type || !canvasRef.current) return;

    const reg = componentRegistry.get(type);
    if (!reg) return;

    const rect = canvasRef.current.getBoundingClientRect();
    // Calculate drop relative to canvas scroll
    const x = e.clientX - rect.left + canvasRef.current.scrollLeft;
    const y = e.clientY - rect.top + canvasRef.current.scrollTop;

    const newBlock: Block = {
      id: `block_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type,
      data: { ...reg.defaultData },
      style: reg.defaultStyle ? { ...reg.defaultStyle } : {},
      settings: { x, y, width: reg.defaultSize.width, height: reg.defaultSize.height, zIndex: blocks.length + 1 },
    };

    setBlocksWithHistory([...blocks, newBlock]);
    setSelectedBlockIds(new Set([newBlock.id]));
  };

  const updateSelectedBlock = (changes: Partial<Block>) => {
    if (!selectedBlockId) return;
    setBlocks(prev => prev.map(b => (b.id === selectedBlockId ? { ...b, ...changes } : b)));
  };

  const updateSelectedStyle = (key: keyof BlockStyle, val: string) => {
    if (!selectedBlockId) return;
    setBlocksWithHistory(prev => prev.map(b => {
      if (b.id !== selectedBlockId) return b;
      return { ...b, style: { ...(b.style || {}), [key]: val } };
    }));
  };

  const updateSelectedData = (key: string, val: any) => {
    if (!selectedBlockId) return;
    setBlocksWithHistory(prev => prev.map(b => {
      if (b.id !== selectedBlockId) return b;
      return { ...b, data: { ...b.data, [key]: val } };
    }));
  };

  const deleteSelected = useCallback(() => {
    if (selectedBlockIds.size === 0) return;
    setBlocksWithHistory(prev => prev.filter(b => !selectedBlockIds.has(b.id)));
    setSelectedBlockIds(new Set());
  }, [selectedBlockIds, setBlocksWithHistory]);

  const deleteBlock = (id: string) => {
    setBlocksWithHistory(prev => prev.filter(b => b.id !== id));
    setSelectedBlockIds(prev => { const n = new Set(prev); n.delete(id); return n; });
  };

  const duplicateBlock = (id: string) => {
    const block = blocks.find(b => b.id === id);
    if (!block) return;
    const clone: Block = {
      ...block,
      id: `block_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      data: JSON.parse(JSON.stringify(block.data)),
      style: block.style ? JSON.parse(JSON.stringify(block.style)) : undefined,
      settings: { ...block.settings, x: block.settings.x + 20, y: block.settings.y + 20, zIndex: blocks.length + 1 },
    };
    setBlocksWithHistory([...blocks, clone]);
    setSelectedBlockIds(new Set([clone.id]));
  };

  const duplicateSelected = useCallback(() => {
    if (selectedBlockIds.size === 0) return;
    const clones: Block[] = [];
    blocks.forEach(b => {
      if (!selectedBlockIds.has(b.id)) return;
      clones.push({
        ...b,
        id: `block_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        data: JSON.parse(JSON.stringify(b.data)),
        style: b.style ? JSON.parse(JSON.stringify(b.style)) : undefined,
        settings: { ...b.settings, x: b.settings.x + 20, y: b.settings.y + 20, zIndex: blocks.length + clones.length + 1 },
      });
    });
    setBlocksWithHistory([...blocks, ...clones]);
    setSelectedBlockIds(new Set(clones.map(c => c.id)));
  }, [blocks, selectedBlockIds, setBlocksWithHistory]);

  const copySelected = useCallback(() => {
    clipboardRef.current = blocks.filter(b => selectedBlockIds.has(b.id)).map(b => ({
      ...b,
      data: JSON.parse(JSON.stringify(b.data)),
      style: b.style ? JSON.parse(JSON.stringify(b.style)) : undefined,
    }));
  }, [blocks, selectedBlockIds]);

  const pasteClipboard = useCallback(() => {
    if (clipboardRef.current.length === 0) return;
    const pasted: Block[] = clipboardRef.current.map(b => ({
      ...b,
      id: `block_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      data: JSON.parse(JSON.stringify(b.data)),
      style: b.style ? JSON.parse(JSON.stringify(b.style)) : undefined,
      settings: { ...b.settings, x: b.settings.x + 30, y: b.settings.y + 30, zIndex: blocks.length + 1 },
    }));
    setBlocksWithHistory([...blocks, ...pasted]);
    setSelectedBlockIds(new Set(pasted.map(p => p.id)));
  }, [blocks, setBlocksWithHistory]);

  const moveSelectedByArrow = useCallback((dx: number, dy: number) => {
    if (selectedBlockIds.size === 0) return;
    setBlocksWithHistory(prev => prev.map(b => {
      if (!selectedBlockIds.has(b.id)) return b;
      return { ...b, settings: { ...b.settings, x: Math.max(0, b.settings.x + dx), y: Math.max(0, b.settings.y + dy) } };
    }));
  }, [selectedBlockIds, setBlocksWithHistory]);

  // ── Global Keyboard Shortcuts ──
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const mod = e.ctrlKey || e.metaKey;

      // Delete/Backspace
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        deleteSelected();
        return;
      }

      // Ctrl+Z — Undo
      if (mod && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
        return;
      }

      // Ctrl+Shift+Z or Ctrl+Y — Redo
      if ((mod && e.key === 'z' && e.shiftKey) || (mod && e.key === 'y')) {
        e.preventDefault();
        redo();
        return;
      }

      // Ctrl+C — Copy
      if (mod && e.key === 'c') {
        e.preventDefault();
        copySelected();
        return;
      }

      // Ctrl+V — Paste
      if (mod && e.key === 'v') {
        e.preventDefault();
        pasteClipboard();
        return;
      }

      // Ctrl+D — Duplicate
      if (mod && e.key === 'd') {
        e.preventDefault();
        duplicateSelected();
        return;
      }

      // Ctrl+A — Select All
      if (mod && e.key === 'a') {
        e.preventDefault();
        setSelectedBlockIds(new Set(blocks.map(b => b.id)));
        return;
      }

      // Arrow keys — move selected blocks (Shift = 10px, normal = 1px)
      const step = e.shiftKey ? 10 : 1;
      if (e.key === 'ArrowUp') { e.preventDefault(); moveSelectedByArrow(0, -step); }
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSelectedByArrow(0, step); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); moveSelectedByArrow(-step, 0); }
      if (e.key === 'ArrowRight') { e.preventDefault(); moveSelectedByArrow(step, 0); }

      // Escape — deselect all
      if (e.key === 'Escape') {
        setSelectedBlockIds(new Set());
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedBlockIds, blocks, deleteSelected, undo, redo, copySelected, pasteClipboard, duplicateSelected, moveSelectedByArrow]);

  if (loading) return <div className="editor-loading"><div className="spinner" /><p>Loading Infinite Studio...</p></div>;

  const categories = componentRegistry.getByCategory();
  const selectedBlock = selectedBlockId ? blocks.find(b => b.id === selectedBlockId) : null;
  const selectedReg = selectedBlock ? componentRegistry.get(selectedBlock.type) : null;


  // Auto-expand canvas: find the lowest block bottom edge, add 200px breathing room
  const canvasHeight = Math.max(
    900,
    ...blocks.map(b => {
      const y = typeof b.settings.y === 'number' ? b.settings.y : 0;
      const h = parseSize(b.settings.height);
      return y + h + 200;
    })
  );

  // Auto-expand canvas width: find the right-most block edge, add 100px breathing room
  const dynamicCanvasWidth = Math.max(
    VIEW_WIDTHS[viewMode],
    ...blocks.map(b => {
      const x = typeof b.settings.x === 'number' ? b.settings.x : 0;
      const w = parseSize(b.settings.width);
      return x + w + 100;
    })
  );

  return (
    <div className="absolute-editor-page">
      {/* Top Navbar */}
      <div className="navbar glass">
        <div className="nav-group">
          <button className="icon-btn" onClick={() => router.push("/dashboard")} title="Back"><ArrowLeft size={18} /></button>
          <input className="doc-title" value={pageTitle} onChange={e => setPageTitle(e.target.value)} placeholder="Untitled" />
        </div>
        <div className="nav-group">
          <div className="device-toggle">
            <button className={`device-btn ${viewMode === 'mobile' ? 'active' : ''}`} onClick={() => setViewMode('mobile')} title="Mobile (375px)">
              <Smartphone size={14} />
            </button>
            <button className={`device-btn ${viewMode === 'tablet' ? 'active' : ''}`} onClick={() => setViewMode('tablet')} title="Tablet (768px)">
              <Tablet size={14} />
            </button>
            <button className={`device-btn ${viewMode === 'desktop' ? 'active' : ''}`} onClick={() => setViewMode('desktop')} title="Desktop (1200px)">
              <Monitor size={14} />
            </button>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => window.open(`/p/${pageSlug}`, '_blank')}>
            <Eye size={14} /> Preview
          </button>
          <button className="btn btn-primary btn-sm" onClick={savePage} disabled={saving}>
            <Save size={14} /> {saving ? 'Saving...' : saved ? 'Saved ✓' : 'Save'}
          </button>
        </div>
      </div>

      <div className="editor-workspace">
        {/* Left Sidebar: Components */}
        <div className="sidebar left-sidebar">
          <h3 className="sidebar-title"><LayoutTemplate size={16} /> Elements</h3>
          <p className="sidebar-hint">Drag into canvas.</p>
          <div className="palette">
            {Object.entries(categories).map(([cat, comps]) => comps.length > 0 && (
              <div key={cat} className="palette-category">
                <span className="cat-title">{cat}</span>
                <div className="cat-grid">
                  {comps.map(comp => (
                    <div 
                      key={comp.type} 
                      className="draggable-item" 
                      draggable 
                      onDragStart={(e) => {
                        e.dataTransfer.setData("block-type", comp.type);
                        e.dataTransfer.effectAllowed = "copy";
                      }}
                    >
                      <span>{comp.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <h3 className="sidebar-title"><Settings size={16} /> Page Settings</h3>
            <div className="style-grid" style={{ marginTop: '12px' }}>
              <div className="style-field" style={{ gridColumn: 'span 2' }}>
                <ColorPickerInput value={pageSettings.backgroundColor || ""} onChange={v => setPageSettings({ ...pageSettings, backgroundColor: v })} label="Background Color" />
              </div>
              <div className="style-field" style={{ gridColumn: 'span 2' }}>
                <label className="style-label">Global Font</label>
                <select 
                  className="input-base input-sm" 
                  value={pageSettings.fontFamily || ""} 
                  onChange={e => setPageSettings({ ...pageSettings, fontFamily: e.target.value })}
                  style={{ fontFamily: pageSettings.fontFamily || 'inherit' }}
                >
                  <option value="">Default (Inter)</option>
                  {(['Sans-Serif','Serif','Display','Monospace','Handwriting'] as const).map(cat => (
                    <optgroup key={cat} label={cat}>
                      {FONT_LIBRARY.filter(f => f.category === cat).map(f => (
                        <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>{f.name}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Center Canvas */}
        <div 
          className="canvas-container" 
          onClick={(e) => {
            if (e.target === canvasRef.current || (e.target as Element).classList.contains('canvas-inner')) {
              setSelectedBlockIds(new Set());
            }
          }}
        >
          <div 
            ref={canvasRef}
            className={`canvas-inner ${viewMode !== 'desktop' ? 'canvas-preview-mode' : ''}`}
            style={{ 
              backgroundColor: (pageSettings.backgroundColor && pageSettings.backgroundColor !== '') ? pageSettings.backgroundColor : undefined,
              fontFamily: pageSettings.fontFamily || 'Inter, sans-serif',
              minHeight: canvasHeight,
              width: viewMode === 'desktop' ? dynamicCanvasWidth : VIEW_WIDTHS[viewMode],
              transition: 'min-height 0.2s ease, width 0.3s ease',
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            {blocks.map(block => {
              const reg = componentRegistry.get(block.type);
              if (!reg) return null;

              const isSelected = selectedBlockIds.has(block.id);
              const bStyle = block.style || {};

              return (
                <Rnd
                  key={block.id}
                  bounds="parent"
                  position={{ x: block.settings.x, y: block.settings.y }}
                  size={{ width: block.settings.width, height: block.settings.height }}
                  onDragStart={() => {
                    // If this block isn't already selected, select it (replacing selection unless Shift)
                    if (!selectedBlockIds.has(block.id)) {
                      setSelectedBlockIds(new Set([block.id]));
                    }
                    // Store starting positions of all selected blocks for multi-drag
                    const starts = new Map<string, { x: number; y: number }>();
                    blocks.forEach(b => {
                      if (selectedBlockIds.has(b.id) || b.id === block.id) {
                        starts.set(b.id, { x: b.settings.x, y: b.settings.y });
                      }
                    });
                    dragStartRef.current = { blockId: block.id, startPositions: starts };
                  }}
                  onDrag={(e, d) => {
                    const result = computeAlignmentGuides(block.id, d.x, d.y);
                    setGuides(result.guides);
                    setDistanceIndicators(result.indicators);
                    // Multi-drag: move all selected blocks by the same delta
                    if (dragStartRef.current && selectedBlockIds.size > 1) {
                      const startPos = dragStartRef.current.startPositions.get(block.id);
                      if (startPos) {
                        const dx = d.x - startPos.x;
                        const dy = d.y - startPos.y;
                        setBlocks(prev => prev.map(b => {
                          if (b.id === block.id || !selectedBlockIds.has(b.id)) return b;
                          const bStart = dragStartRef.current!.startPositions.get(b.id);
                          if (!bStart) return b;
                          return { ...b, settings: { ...b.settings, x: Math.max(0, bStart.x + dx), y: Math.max(0, bStart.y + dy) } };
                        }));
                      }
                    }
                  }}
                  onDragStop={(e, d) => {
                    setGuides([]);
                    setDistanceIndicators([]);
                    // Commit the dragged block position
                    const newBlocks = blocks.map(b => {
                      if (b.id === block.id) return { ...b, settings: { ...b.settings, x: d.x, y: d.y } };
                      return b;
                    });
                    setBlocksWithHistory(newBlocks);
                    dragStartRef.current = null;
                  }}
                  onResizeStart={() => {
                    setSelectedBlockIds(new Set([block.id]));
                  }}
                  onResizeStop={(e, dir, ref, delta, pos) => {
                    const newBlocks = blocks.map(b => {
                      if (b.id !== block.id) return b;
                      return { ...b, settings: { ...b.settings, width: ref.style.width, height: ref.style.height, x: pos.x, y: pos.y } };
                    });
                    setBlocksWithHistory(newBlocks);
                  }}
                  className={`rnd-block ${isSelected ? 'selected' : ''}`}
                  style={{ zIndex: isSelected ? 999 : block.settings.zIndex }}
                >
                  <div 
                    className="rnd-block-inner"
                    style={{
                      fontFamily: bStyle.fontFamily,
                      fontSize: bStyle.fontSize,
                      fontWeight: bStyle.fontWeight,
                      fontStyle: bStyle.fontStyle,
                      color: bStyle.color,
                      backgroundColor: bStyle.backgroundColor,
                      textAlign: bStyle.textAlign as any,
                      lineHeight: bStyle.lineHeight,
                      letterSpacing: bStyle.letterSpacing,
                      textTransform: bStyle.textTransform as any,
                      textDecoration: bStyle.textDecoration,
                      borderRadius: bStyle.borderRadius,
                      border: bStyle.borderWidth ? `${bStyle.borderWidth} solid ${bStyle.borderColor || 'rgba(255,255,255,0.2)'}` : undefined,
                      padding: bStyle.padding,
                      opacity: bStyle.opacity ? parseInt(bStyle.opacity)/100 : 1,
                      width: '100%',
                      height: '100%',
                      overflow: 'hidden',
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (e.shiftKey || e.ctrlKey || e.metaKey) {
                        // Toggle multi-select
                        setSelectedBlockIds(prev => {
                          const next = new Set(prev);
                          if (next.has(block.id)) next.delete(block.id);
                          else next.add(block.id);
                          return next;
                        });
                      } else {
                        setSelectedBlockIds(new Set([block.id]));
                      }
                    }}
                  >
                    {reg.renderEditor({ block, onUpdateData: () => {} })}
                    {isSelected && (
                      <div className="block-toolbar">
                        <button onClick={() => duplicateBlock(block.id)} title="Duplicate"><Copy size={12} /></button>
                        <button onClick={() => deleteBlock(block.id)} title="Delete" className="danger"><Trash2 size={12} /></button>
                      </div>
                    )}
                  </div>
                </Rnd>
              );
            })}

            {/* Alignment Guide Lines */}
            {guides.map((guide, i) => (
              <div
                key={`g-${i}`}
                className={`guide-line guide-${guide.type}`}
                style={
                  guide.type === 'v'
                    ? { left: guide.pos, top: guide.start - 10, height: guide.end - guide.start + 20 }
                    : { top: guide.pos, left: guide.start - 10, width: guide.end - guide.start + 20 }
                }
              >
                {/* Diamond endpoint markers */}
                <span className="guide-diamond" style={
                  guide.type === 'v'
                    ? { top: 0, left: '50%', transform: 'translateX(-50%)' }
                    : { left: 0, top: '50%', transform: 'translateY(-50%)' }
                } />
                <span className="guide-diamond" style={
                  guide.type === 'v'
                    ? { bottom: 0, left: '50%', transform: 'translateX(-50%)' }
                    : { right: 0, top: '50%', transform: 'translateY(-50%)' }
                } />
              </div>
            ))}

            {/* Distance Indicators */}
            {distanceIndicators.map((ind, i) => (
              <div
                key={`d-${i}`}
                className="distance-indicator"
                style={{ left: ind.x, top: ind.y }}
              >
                <span className="distance-label">{ind.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Details */}
        <div className="sidebar right-sidebar">
          {selectedBlockIds.size > 1 ? (
            <>
              <div className="inspector-header">
                <h3>{selectedBlockIds.size} Blocks Selected</h3>
              </div>
              <div className="inspector-panel">
                <h4 className="panel-title"><Trash2 size={14} /> Actions</h4>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={duplicateSelected}>
                    <Copy size={14} /> Duplicate All
                  </button>
                  <button className="btn btn-danger btn-sm" style={{ flex: 1 }} onClick={deleteSelected}>
                    <Trash2 size={14} /> Delete All
                  </button>
                </div>
                <div style={{ marginTop: '12px', fontSize: '0.7rem', color: 'var(--text-subtle)', lineHeight: '1.6' }}>
                  <p>⌨️ <b>Ctrl+C</b> Copy · <b>Ctrl+V</b> Paste</p>
                  <p>⌨️ <b>Ctrl+Z</b> Undo · <b>Ctrl+Shift+Z</b> Redo</p>
                  <p>⌨️ <b>Arrow Keys</b> Move 1px · <b>Shift+Arrow</b> 10px</p>
                  <p>⌨️ <b>Ctrl+D</b> Duplicate · <b>Ctrl+A</b> Select All</p>
                </div>
              </div>
            </>
          ) : selectedBlock && selectedReg ? (
            <>
              <div className="inspector-header">
                <h3>{selectedReg.label} Props</h3>
              </div>
              
              <div className="inspector-panel">
                <h4 className="panel-title"><AlignLeft size={14} /> Properties</h4>
                {selectedReg.renderConfig({ block: selectedBlock, onUpdateData: updateSelectedData })}
                
              </div>

              <div className="inspector-panel">
                <h4 className="panel-title"><AlignLeft size={14} /> Typography</h4>
                
                <div className="style-grid">
                  {/* Font Family */}
                  <div className="style-field" style={{ gridColumn: 'span 2' }}>
                    <label className="style-label">Font Family</label>
                    <select 
                      className="input-base input-sm"
                      value={selectedBlock.style?.fontFamily || ''}
                      onChange={e => updateSelectedStyle('fontFamily', e.target.value)}
                      style={{ fontFamily: selectedBlock.style?.fontFamily || 'inherit' }}
                    >
                      <option value="">Default (Inter)</option>
                      {(['Sans-Serif','Serif','Display','Monospace','Handwriting'] as const).map(cat => (
                        <optgroup key={cat} label={cat}>
                          {FONT_LIBRARY.filter(f => f.category === cat).map(f => (
                            <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>{f.name}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  {/* Font Size */}
                  <div className="style-field">
                    <label className="style-label">Size</label>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <select 
                        className="input-base input-sm" 
                        value={FONT_SIZES.includes(selectedBlock.style?.fontSize || '') ? selectedBlock.style?.fontSize : '__custom'}
                        onChange={e => { if (e.target.value !== '__custom') updateSelectedStyle('fontSize', e.target.value); }}
                        style={{ flex: 1 }}
                      >
                        <option value="__custom">{selectedBlock.style?.fontSize || 'Auto'}</option>
                        {FONT_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Font Weight */}
                  <div className="style-field">
                    <label className="style-label">Weight</label>
                    <select className="input-base input-sm" value={selectedBlock.style?.fontWeight || ''} onChange={e => updateSelectedStyle('fontWeight', e.target.value)}>
                      <option value="">Default</option>
                      {FONT_WEIGHTS.map(w => <option key={w.value} value={w.value}>{w.label} ({w.value})</option>)}
                    </select>
                  </div>

                  {/* Font Style (italic/normal) */}
                  <div className="style-field">
                    <label className="style-label">Style</label>
                    <select className="input-base input-sm" value={selectedBlock.style?.fontStyle || ''} onChange={e => updateSelectedStyle('fontStyle', e.target.value)}>
                      <option value="">Normal</option>
                      <option value="italic">Italic</option>
                    </select>
                  </div>

                  {/* Text Alignment */}
                  <div className="style-field">
                    <label className="style-label">Alignment</label>
                    <div className="text-align-group">
                      {(['left','center','right','justify'] as const).map(a => (
                        <button 
                          key={a}
                          className={`align-btn ${selectedBlock.style?.textAlign === a ? 'active' : ''}`}
                          onClick={() => updateSelectedStyle('textAlign', a)}
                          title={a.charAt(0).toUpperCase() + a.slice(1)}
                        >
                          {a === 'left' && '⫷'}
                          {a === 'center' && '⫶'}
                          {a === 'right' && '⫸'}
                          {a === 'justify' && '☰'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Line Height */}
                  <div className="style-field">
                    <label className="style-label">Line Height</label>
                    <select className="input-base input-sm" value={selectedBlock.style?.lineHeight || ''} onChange={e => updateSelectedStyle('lineHeight', e.target.value)}>
                      <option value="">Auto</option>
                      <option value="1">1 (Tight)</option>
                      <option value="1.2">1.2</option>
                      <option value="1.4">1.4</option>
                      <option value="1.5">1.5</option>
                      <option value="1.6">1.6 (Normal)</option>
                      <option value="1.8">1.8</option>
                      <option value="2">2 (Loose)</option>
                    </select>
                  </div>

                  {/* Letter Spacing */}
                  <div className="style-field">
                    <label className="style-label">Letter Spacing</label>
                    <select className="input-base input-sm" value={selectedBlock.style?.letterSpacing || ''} onChange={e => updateSelectedStyle('letterSpacing', e.target.value)}>
                      <option value="">Normal</option>
                      <option value="-0.05em">Tight (-0.05)</option>
                      <option value="-0.02em">Slight (-0.02)</option>
                      <option value="0.02em">Wide (0.02)</option>
                      <option value="0.05em">Wider (0.05)</option>
                      <option value="0.1em">Widest (0.1)</option>
                    </select>
                  </div>

                  {/* Text Transform */}
                  <div className="style-field">
                    <label className="style-label">Transform</label>
                    <select className="input-base input-sm" value={selectedBlock.style?.textTransform || ''} onChange={e => updateSelectedStyle('textTransform', e.target.value)}>
                      <option value="">None</option>
                      <option value="uppercase">UPPERCASE</option>
                      <option value="lowercase">lowercase</option>
                      <option value="capitalize">Capitalize</option>
                    </select>
                  </div>

                  {/* Text Decoration */}
                  <div className="style-field">
                    <label className="style-label">Decoration</label>
                    <select className="input-base input-sm" value={selectedBlock.style?.textDecoration || ''} onChange={e => updateSelectedStyle('textDecoration', e.target.value)}>
                      <option value="">None</option>
                      <option value="underline">Underline</option>
                      <option value="line-through">Strikethrough</option>
                      <option value="overline">Overline</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="inspector-panel">
                <h4 className="panel-title"><Palette size={14} /> Colors & Layout</h4>
                
                <div className="style-grid">
                  <div className="style-field" style={{ gridColumn: 'span 2' }}>
                    <ColorPickerInput value={selectedBlock.style?.backgroundColor || ''} onChange={v => updateSelectedStyle('backgroundColor', v)} label="Background Color" />
                  </div>
                  <div className="style-field" style={{ gridColumn: 'span 2' }}>
                    <ColorPickerInput value={selectedBlock.style?.color || ''} onChange={v => updateSelectedStyle('color', v)} label="Text Color" />
                  </div>

                  <div className="style-field">
                    <label className="style-label">Border Radius</label>
                    <input className="input-base input-sm" value={selectedBlock.style?.borderRadius || ''} onChange={e => updateSelectedStyle('borderRadius', e.target.value)} placeholder="e.g. 8px" />
                  </div>
                  <div className="style-field">
                    <label className="style-label">Padding</label>
                    <input className="input-base input-sm" value={selectedBlock.style?.padding || ''} onChange={e => updateSelectedStyle('padding', e.target.value)} placeholder="e.g. 16px" />
                  </div>

                  <div className="style-field">
                    <label className="style-label">Border Width</label>
                    <select className="input-base input-sm" value={selectedBlock.style?.borderWidth || ''} onChange={e => updateSelectedStyle('borderWidth', e.target.value)}>
                      <option value="">None</option>
                      <option value="1px">1px</option>
                      <option value="2px">2px</option>
                      <option value="3px">3px</option>
                    </select>
                  </div>
                  {selectedBlock.style?.borderWidth && (
                    <div className="style-field">
                      <ColorPickerInput value={selectedBlock.style?.borderColor || ''} onChange={v => updateSelectedStyle('borderColor', v)} label="Border Color" />
                    </div>
                  )}

                  <div className="style-field">
                    <label className="style-label">Opacity</label>
                    <input type="range" min="0" max="100" value={selectedBlock.style?.opacity || '100'} onChange={e => updateSelectedStyle('opacity', e.target.value)} className="opacity-slider" />
                  </div>
                </div>
              </div>
              <div className="inspector-panel">
                <h4 className="panel-title"><Trash2 size={14} /> Actions</h4>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => duplicateBlock(selectedBlock.id)}>
                    <Copy size={14} /> Duplicate
                  </button>
                  <button className="btn btn-danger btn-sm" style={{ flex: 1 }} onClick={() => deleteBlock(selectedBlock.id)}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', marginTop: '8px' }}>Tip: Press Delete key to remove selected block</p>
              </div>
            </>
          ) : (
            <div className="empty-inspector">
              <MousePointer2 size={32} />
              <p>Select a block to edit its properties and styles.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
