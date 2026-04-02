"use client";

import { useState, useEffect } from "react";
import { FileText, Download } from "lucide-react";
import '../dashboard.css';

interface Submission {
  id: string;
  formDataJSON: string;
  createdAt: string;
  page: { title: string; slug: string };
}

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/submissions")
      .then((res) => res.json())
      .then((data) => {
        setSubmissions(data);
        setLoading(false);
      });
  }, []);

  const exportCSV = () => {
    if (submissions.length === 0) return;

    const allKeys = new Set<string>();
    submissions.forEach((s) => {
      const data = JSON.parse(s.formDataJSON);
      Object.keys(data).forEach((k) => allKeys.add(k));
    });

    const headers = ['Page', 'Date', ...Array.from(allKeys)];
    const rows = submissions.map((s) => {
      const data = JSON.parse(s.formDataJSON);
      return [
        s.page.title,
        new Date(s.createdAt).toLocaleString(),
        ...Array.from(allKeys).map((k) => data[k] || ''),
      ];
    });

    const csv = [headers.join(','), ...rows.map((r) => r.map((v: string) => `"${v}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'submissions.csv';
    a.click();
  };

  return (
    <div className="dashboard-content">
      <div className="dashboard-header">
        <div>
          <h2>Form Submissions</h2>
          <p>View and manage data collected from your page forms</p>
        </div>
        {submissions.length > 0 && (
          <button className="btn btn-secondary" onClick={exportCSV}>
            <Download size={16} /> Export CSV
          </button>
        )}
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading submissions...</p>
        </div>
      ) : submissions.length === 0 ? (
        <div className="empty-state glass-card">
          <div className="empty-icon">📋</div>
          <h3>No submissions yet</h3>
          <p>When visitors submit forms on your published pages, their data will appear here.</p>
        </div>
      ) : (
        <div className="submissions-table-wrapper glass">
          <table className="submissions-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Submitted Data</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((sub) => {
                const data = JSON.parse(sub.formDataJSON);
                const isExpanded = expandedId === sub.id;
                return (
                  <tr key={sub.id} onClick={() => setExpandedId(isExpanded ? null : sub.id)} style={{ cursor: 'pointer' }}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FileText size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                        <div>
                          <div style={{ fontWeight: 500 }}>{sub.page.title}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>/p/{sub.page.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      {isExpanded ? (
                        <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {JSON.stringify(data, null, 2)}
                        </pre>
                      ) : (
                        <div className="data-preview">
                          {Object.entries(data).map(([k, v]) => `${k}: ${v}`).join(', ')}
                        </div>
                      )}
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>{new Date(sub.createdAt).toLocaleDateString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
