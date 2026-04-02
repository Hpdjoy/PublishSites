"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, ExternalLink, Edit3, Trash2, Eye, EyeOff, Copy, Check } from "lucide-react";
import './dashboard.css';

interface Page {
  id: string;
  slug: string;
  title: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  _count: { submissions: number };
}

export default function DashboardPages() {
  const router = useRouter();
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [createError, setCreateError] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    const res = await fetch("/api/pages");
    if (res.ok) {
      const data = await res.json();
      setPages(data);
    }
    setLoading(false);
  };

  const createPage = async () => {
    setCreateError("");
    if (!newSlug.trim()) {
      setCreateError("Please enter a slug for your page.");
      return;
    }

    const res = await fetch("/api/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle || "Untitled Page", slug: newSlug }),
    });

    const data = await res.json();

    if (!res.ok) {
      setCreateError(data.error);
      return;
    }

    setShowCreateModal(false);
    setNewTitle("");
    setNewSlug("");
    router.push(`/editor/${data.id}`);
  };

  const deletePage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this page?")) return;
    await fetch(`/api/pages/${id}`, { method: "DELETE" });
    setPages(pages.filter((p) => p.id !== id));
  };

  const togglePublish = async (id: string, current: boolean) => {
    await fetch(`/api/pages/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !current }),
    });
    setPages(pages.map((p) => (p.id === id ? { ...p, published: !current } : p)));
  };

  const copyLink = (slug: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/p/${slug}`);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const duplicatePage = async (page: Page) => {
    const newSlug = `${page.slug}-copy-${Date.now().toString(36)}`;
    const newTitle = `Copy of ${page.title}`;

    const res = await fetch("/api/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, slug: newSlug }),
    });

    if (!res.ok) return;
    const created = await res.json();

    // Now copy the content from the original page
    const origRes = await fetch(`/api/pages/${page.id}`);
    if (origRes.ok) {
      const origData = await origRes.json();
      await fetch(`/api/pages/${created.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          contentJSON: origData.contentJSON,
        }),
      });
    }

    fetchPages();
  };

  return (
    <div className="dashboard-content">
      <div className="dashboard-header">
        <div>
          <h2>My Pages</h2>
          <p>Create and manage your published pages</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
          <Plus size={18} /> New Page
        </button>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading your pages...</p>
        </div>
      ) : pages.length === 0 ? (
        <div className="empty-state glass-card">
          <div className="empty-icon">📄</div>
          <h3>No pages yet</h3>
          <p>Create your first page to get started with drag-and-drop building.</p>
          <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
            <Plus size={18} /> Create First Page
          </button>
        </div>
      ) : (
        <div className="pages-grid">
          {pages.map((page) => (
            <div key={page.id} className="glass-card page-card">
              <div className="page-card-header">
                <h3 className="page-title">{page.title}</h3>
                <span className={`status-badge ${page.published ? 'published' : 'draft'}`}>
                  {page.published ? 'Published' : 'Draft'}
                </span>
              </div>

              <div className="page-slug-row">
                <code className="slug-display">/p/{page.slug}</code>
                <button className="icon-btn" onClick={() => copyLink(page.slug)} title="Copy link">
                  {copiedSlug === page.slug ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="page-stats">
                <span>{page._count.submissions} submissions</span>
                <span>Updated {new Date(page.updatedAt).toLocaleDateString()}</span>
              </div>

              <div className="page-actions">
                <button className="btn btn-secondary btn-sm" onClick={() => router.push(`/editor/${page.id}`)}>
                  <Edit3 size={14} /> Edit
                </button>
                {page.published && (
                  <button className="btn btn-secondary btn-sm" onClick={() => window.open(`/p/${page.slug}`, '_blank')}>
                    <ExternalLink size={14} /> View
                  </button>
                )}
                <button className="btn btn-secondary btn-sm" onClick={() => duplicatePage(page)}>
                  <Copy size={14} /> Duplicate
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => togglePublish(page.id, page.published)}>
                  {page.published ? <EyeOff size={14} /> : <Eye size={14} />}
                  {page.published ? 'Unpublish' : 'Publish'}
                </button>
                <button className="btn btn-secondary btn-sm btn-danger" onClick={() => deletePage(page.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Page Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal glass-card animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '20px' }}>Create New Page</h3>

            {createError && (
              <div className="error-box">{createError}</div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Page Title</label>
                <input
                  type="text"
                  className="input-base"
                  placeholder="My Landing Page"
                  value={newTitle}
                  onChange={(e) => {
                    setNewTitle(e.target.value);
                    setNewSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Custom Link Slug</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>/p/</span>
                  <input
                    type="text"
                    className="input-base"
                    placeholder="my-landing-page"
                    value={newSlug}
                    onChange={(e) => setNewSlug(e.target.value)}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button className="btn btn-secondary" onClick={() => setShowCreateModal(false)} style={{ flex: 1 }}>Cancel</button>
                <button className="btn btn-primary" onClick={createPage} style={{ flex: 1 }}>Create & Edit</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
