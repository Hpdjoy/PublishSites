"use client";

import React, { useState } from "react";
import { ComponentRegistration, componentRegistry } from "./registry";
import { Block } from "./types";

// Helper: Re-exporting from RND if needed, but we separate Editor Shell from Component Content.
// The ComponentRegistration only defines the INNER content and its specific config panel.

// ----------------------
// headings & text
// ----------------------

export const HeadingRegistration: ComponentRegistration = {
  type: "heading",
  label: "Heading",
  category: "Basic",
  defaultData: { text: "Heading Text", level: "h2" },
  defaultSize: { width: 300, height: 60 },
  renderEditor: ({ block }) => {
    const Tag = (block.data.level || "h2") as any;
    return <Tag style={{ margin: 0, height: '100%', display: 'flex', alignItems: 'center' }}>{block.data.text}</Tag>;
  },
  renderConfig: ({ block, onUpdateData }) => (
    <div className="style-grid">
      <div className="style-field">
        <label className="style-label">Text</label>
        <input 
          className="input-base input-sm" 
          value={block.data.text} 
          onChange={(e) => onUpdateData("text", e.target.value)} 
        />
      </div>
      <div className="style-field">
        <label className="style-label">Level</label>
        <select className="input-base input-sm" value={block.data.level} onChange={e => onUpdateData("level", e.target.value)}>
          <option value="h1">H1</option>
          <option value="h2">H2</option>
          <option value="h3">H3</option>
          <option value="h4">H4</option>
        </select>
      </div>
    </div>
  ),
  renderPublic: ({ block }) => {
    const Tag = (block.data.level || "h2") as any;
    return <Tag style={{ margin: 0 }}>{block.data.text}</Tag>;
  }
};

export const TextRegistration: ComponentRegistration = {
  type: "text",
  label: "Text",
  category: "Basic",
  defaultData: { text: "Add your text here. This can be edited." },
  defaultSize: { width: 400, height: 100 },
  renderEditor: ({ block }) => (
    <p style={{ margin: 0, width: '100%', height: '100%' }}>{block.data.text}</p>
  ),
  renderConfig: ({ block, onUpdateData }) => (
    <div className="style-field">
      <label className="style-label">Content</label>
      <textarea 
        className="input-base" 
        rows={4} 
        value={block.data.text} 
        onChange={(e) => onUpdateData("text", e.target.value)} 
      />
    </div>
  ),
  renderPublic: ({ block }) => <p style={{ margin: 0 }}>{block.data.text}</p>,
};

// ----------------------
// Image
// ----------------------

export const ImageRegistration: ComponentRegistration = {
  type: "image",
  label: "Image",
  category: "Media",
  defaultData: { src: "", alt: "Image", objectFit: "cover" },
  defaultSize: { width: 300, height: 200 },
  renderEditor: ({ block }) => (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: block.data.src ? 'transparent' : 'rgba(255,255,255,0.05)' }}>
      {block.data.src ? (
        <img src={block.data.src} alt={block.data.alt} draggable={false} style={{ width: '100%', height: '100%', objectFit: block.data.objectFit, pointerEvents: 'none', userSelect: 'none' }} />
      ) : (
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>No Image Src</span>
      )}
    </div>
  ),
  renderConfig: ({ block, onUpdateData }) => (
    <div className="style-grid">
      <div className="style-field" style={{ gridColumn: 'span 2' }}>
        <label className="style-label">Image URL</label>
        <input className="input-base input-sm" value={block.data.src || ""} onChange={e => onUpdateData("src", e.target.value)} placeholder="https://..." />
      </div>
      <div className="style-field">
        <label className="style-label">Alt Text</label>
        <input className="input-base input-sm" value={block.data.alt || ""} onChange={e => onUpdateData("alt", e.target.value)} />
      </div>
      <div className="style-field">
        <label className="style-label">Object Fit</label>
        <select className="input-base input-sm" value={block.data.objectFit || "cover"} onChange={e => onUpdateData("objectFit", e.target.value)}>
          <option value="cover">Cover (Crop)</option>
          <option value="contain">Contain (Fit)</option>
          <option value="fill">Fill (Stretch)</option>
        </select>
      </div>
    </div>
  ),
  renderPublic: ({ block }) => (
    <img src={block.data.src} alt={block.data.alt} style={{ width: '100%', height: '100%', objectFit: block.data.objectFit, display: 'block' }} />
  ),
};

// ----------------------
// Button
// ----------------------

export const ButtonRegistration: ComponentRegistration = {
  type: "button",
  label: "Button",
  category: "Interactive",
  defaultData: { text: "Click Me", url: "#", variant: "primary" },
  defaultStyle: { backgroundColor: "#4f46e5", color: "#ffffff", borderRadius: "8px", fontWeight: "600" },
  defaultSize: { width: 150, height: 45 },
  renderEditor: ({ block }) => (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span>{block.data.text}</span>
    </div>
  ),
  renderConfig: ({ block, onUpdateData }) => (
    <div className="style-grid">
      <div className="style-field" style={{ gridColumn: 'span 2' }}>
        <label className="style-label">Label</label>
        <input className="input-base input-sm" value={block.data.text} onChange={e => onUpdateData("text", e.target.value)} />
      </div>
      <div className="style-field" style={{ gridColumn: 'span 2' }}>
        <label className="style-label">Link (URL)</label>
        <input className="input-base input-sm" value={block.data.url} onChange={e => onUpdateData("url", e.target.value)} />
      </div>
    </div>
  ),
  renderPublic: ({ block }) => (
    <a href={block.data.url} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', textDecoration: 'none', color: 'inherit' }}>
      {block.data.text}
    </a>
  ),
};

// ----------------------
// Divider
// ----------------------

export const DividerRegistration: ComponentRegistration = {
  type: "divider",
  label: "Divider",
  category: "Layout",
  defaultData: { style: "solid", thickness: "1px" },
  defaultStyle: { borderColor: "rgba(255,255,255,0.15)" },
  defaultSize: { width: 400, height: 2 },
  renderEditor: ({ block }) => (
    <div style={{ 
      width: '100%', 
      height: '100%', 
      display: 'flex', 
      alignItems: 'center' 
    }}>
      <div style={{ 
        width: '100%', 
        borderTopWidth: block.data.thickness, 
        borderTopStyle: block.data.style,
        borderColor: 'inherit'
      }} />
    </div>
  ),
  renderConfig: ({ block, onUpdateData }) => (
    <div className="style-grid">
      <div className="style-field">
        <label className="style-label">Style</label>
        <select className="input-base input-sm" value={block.data.style} onChange={e => onUpdateData("style", e.target.value)}>
          <option value="solid">Solid</option>
          <option value="dashed">Dashed</option>
          <option value="dotted">Dotted</option>
        </select>
      </div>
      <div className="style-field">
        <label className="style-label">Thickness</label>
        <select className="input-base input-sm" value={block.data.thickness} onChange={e => onUpdateData("thickness", e.target.value)}>
          <option value="1px">Thin (1px)</option>
          <option value="2px">Medium (2px)</option>
          <option value="4px">Thick (4px)</option>
        </select>
      </div>
    </div>
  ),
  renderPublic: ({ block }) => (
    <div style={{ 
      width: '100%', 
      height: '100%', 
      display: 'flex', 
      alignItems: 'center' 
    }}>
      <div style={{ 
        width: '100%', 
        borderTopWidth: block.data.thickness, 
        borderTopStyle: block.data.style,
        borderColor: 'inherit'
      }} />
    </div>
  ),
};

// ----------------------
// NEW: Card
// ----------------------

export const CardRegistration: ComponentRegistration = {
  type: "card",
  label: "Card",
  category: "Interactive",
  defaultData: { title: "Card Title", description: "This is a sleek customizable card. RND brings it to life." },
  defaultStyle: { backgroundColor: "rgba(255,255,255,0.03)", borderRadius: "12px", borderWidth: "1px", borderColor: "rgba(255,255,255,0.1)", padding: "24px" },
  defaultSize: { width: 350, height: 200 },
  renderEditor: ({ block }) => (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>{block.data.title}</h3>
      <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.7 }}>{block.data.description}</p>
    </div>
  ),
  renderConfig: ({ block, onUpdateData }) => (
    <div className="style-grid">
      <div className="style-field" style={{ gridColumn: 'span 2' }}>
        <label className="style-label">Card Title</label>
        <input className="input-base input-sm" value={block.data.title} onChange={e => onUpdateData("title", e.target.value)} />
      </div>
      <div className="style-field" style={{ gridColumn: 'span 2' }}>
        <label className="style-label">Card Description</label>
        <textarea className="input-base input-sm" value={block.data.description} onChange={e => onUpdateData("description", e.target.value)} rows={3} />
      </div>
    </div>
  ),
  renderPublic: ({ block }) => (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>{block.data.title}</h3>
      <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.7 }}>{block.data.description}</p>
    </div>
  ),
};

// ----------------------
// NEW: Accordion
// ----------------------

const AccordionRenderer = ({ items, isEditor }: { items: { title: string, content: string }[], isEditor?: boolean }) => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      {items.map((item, i) => (
        <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '8px' }}>
          <div 
            style={{ padding: '12px 0', fontSize: '1rem', fontWeight: 500, cursor: isEditor ? 'default' : 'pointer', display: 'flex', justifyContent: 'space-between' }}
            onClick={() => !isEditor && setOpenIdx(openIdx === i ? -1 : i)}
          >
            {item.title}
            <span>{openIdx === i ? '▲' : '▼'}</span>
          </div>
          {(openIdx === i || isEditor) && (
            <div style={{ padding: '0 0 16px 0', fontSize: '0.9rem', opacity: 0.7 }}>
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export const AccordionRegistration: ComponentRegistration = {
  type: "accordion",
  label: "Accordion",
  category: "Interactive",
  defaultData: { 
    items: [
      { title: "Is it styling?", content: "Yes, it supports all styles." },
      { title: "Is it draggable?", content: "Free-form drag and drop anywhere." }
    ] 
  },
  defaultStyle: { padding: "16px", backgroundColor: "rgba(0,0,0,0.2)", borderRadius: "8px" },
  defaultSize: { width: 400, height: 250 },
  renderEditor: ({ block }) => <AccordionRenderer items={block.data.items} isEditor={false} />,
  renderConfig: ({ block, onUpdateData }) => {
    const items = block.data.items || [];
    const updateItem = (i: number, key: string, val: string) => {
      const copy = [...items];
      copy[i] = { ...copy[i], [key]: val };
      onUpdateData("items", copy);
    };
    const addItem = () => onUpdateData("items", [...items, { title: "New Item", content: "Content..." }]);
    const delItem = (i: number) => onUpdateData("items", items.filter((_: unknown, idx: number) => idx !== i));

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {items.map((it: any, i: number) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '4px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input className="input-base input-sm" value={it.title} onChange={e => updateItem(i, "title", e.target.value)} />
              <button className="icon-btn-xs" style={{ color: 'red' }} onClick={() => delItem(i)}>X</button>
            </div>
            <textarea className="input-base input-xs" value={it.content} onChange={e => updateItem(i, "content", e.target.value)} rows={2} />
          </div>
        ))}
        <button className="btn btn-secondary btn-sm" onClick={addItem}>+ Add Accordion Item</button>
      </div>
    );
  },
  renderPublic: ({ block }) => <AccordionRenderer items={block.data.items} />,
};

// ----------------------
// NEW: Alert
// ----------------------

export const AlertRegistration: ComponentRegistration = {
  type: "alert",
  label: "Alert",
  category: "Interactive",
  defaultData: { title: "Warning", description: "This is a highly important message." },
  defaultStyle: { backgroundColor: "rgba(239, 68, 68, 0.1)", borderColor: "rgba(239, 68, 68, 0.5)", borderWidth: "1px", color: "#fca5a5", borderRadius: "8px", padding: "16px" },
  defaultSize: { width: 350, height: 90 },
  renderEditor: ({ block }) => (
    <div style={{ width: '100%', height: '100%', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
      <span style={{ fontSize: '1.2rem', marginTop: '-2px' }}>⚠️</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <strong style={{ fontSize: '0.95rem' }}>{block.data.title}</strong>
        <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>{block.data.description}</span>
      </div>
    </div>
  ),
  renderConfig: ({ block, onUpdateData }) => (
    <div className="style-grid">
      <div className="style-field" style={{ gridColumn: 'span 2' }}>
        <label className="style-label">Alert Title</label>
        <input className="input-base input-sm" value={block.data.title} onChange={e => onUpdateData("title", e.target.value)} />
      </div>
      <div className="style-field" style={{ gridColumn: 'span 2' }}>
        <label className="style-label">Alert Message</label>
        <textarea className="input-base input-sm" value={block.data.description} onChange={e => onUpdateData("description", e.target.value)} rows={2} />
      </div>
    </div>
  ),
  renderPublic: ({ block }) => (
    <div style={{ width: '100%', height: '100%', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
      <span style={{ fontSize: '1.2rem', marginTop: '-2px' }}>⚠️</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <strong style={{ fontSize: '0.95rem' }}>{block.data.title}</strong>
        <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>{block.data.description}</span>
      </div>
    </div>
  ),
};

// ----------------------
// NEW: Tabs
// ----------------------

const TabsRenderer = ({ items }: { items: string[] }) => {
  const [active, setActive] = useState(0);
  return (
    <div style={{ display: 'flex', gap: '8px', padding: '4px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', height: '100%', width: '100%', alignItems: 'center' }}>
      {items.map((item, i) => (
        <div key={i} onClick={() => setActive(i)} style={{
          flex: 1, textAlign: 'center', padding: '8px 16px', borderRadius: '6px', fontSize: '0.9rem', cursor: 'pointer',
          background: active === i ? 'rgba(255,255,255,0.1)' : 'transparent',
          color: active === i ? '#fff' : 'rgba(255,255,255,0.6)',
          transition: 'all 0.2s',
          fontWeight: active === i ? 600 : 400
        }}>
          {item}
        </div>
      ))}
    </div>
  );
};

export const TabsRegistration: ComponentRegistration = {
  type: "tabs",
  label: "Tabs",
  category: "Layout",
  defaultData: { items: ["Account", "Password", "Settings"] },
  defaultSize: { width: 350, height: 50 },
  renderEditor: ({ block }) => <TabsRenderer items={block.data.items} />,
  renderConfig: ({ block, onUpdateData }) => {
    const items = [...(block.data.items || [])];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {items.map((it, i) => (
          <div key={i} style={{ display: 'flex', gap: '8px' }}>
            <input className="input-base input-sm" value={it} onChange={e => { items[i] = e.target.value; onUpdateData("items", items); }} />
            <button className="icon-btn-xs" style={{ color: 'red' }} onClick={() => { items.splice(i, 1); onUpdateData("items", items); }}>X</button>
          </div>
        ))}
        <button className="btn btn-secondary btn-sm" onClick={() => { items.push("New Tab"); onUpdateData("items", items); }}>+ Add Tab</button>
      </div>
    );
  },
  renderPublic: ({ block }) => <TabsRenderer items={block.data.items} />,
};

// --- Register all ---
componentRegistry.register(HeadingRegistration);
componentRegistry.register(TextRegistration);
componentRegistry.register(ImageRegistration);
componentRegistry.register(ButtonRegistration);
componentRegistry.register(DividerRegistration);
componentRegistry.register(CardRegistration);
componentRegistry.register(AccordionRegistration);
componentRegistry.register(AlertRegistration);
componentRegistry.register(TabsRegistration);
