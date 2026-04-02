import Link from 'next/link';
import { ArrowRight, Layout, Zap, Layers } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import './page.css';

export default function Home() {
  return (
    <main className="landing-page">
      {/* Decorative gradients */}
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
      <div className="grid-overlay"></div>

      <nav className="nav-bar glass animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="logo-container">
          <Layers className="logo-icon" />
          <span className="logo-text">PublishSites</span>
        </div>
        <div className="nav-links">
          <ThemeToggle />
          <Link href="/login" className="btn btn-secondary">Sign In</Link>
          <Link href="/register" className="btn btn-primary">
            Start Building <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      <section className="hero-section">
        <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Build Pages. <br />
          <span className="text-gradient">Without Limits.</span>
        </h1>
        <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.3s' }}>
          Drop and drag your way to beautiful, dynamic web pages. Assign custom links, collect form data natively, and manage it all in one premium dashboard.
        </p>
        <div className="hero-cta animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <Link href="/register" className="btn btn-primary btn-lg">
            Create Free Account
          </Link>
        </div>
      </section>

      <section className="features-grid animate-fade-in" style={{ animationDelay: '0.5s' }}>
        <div className="glass-card feature-card">
          <div className="icon-wrapper primary"><Layout /></div>
          <h3>Visual Builder</h3>
          <p>Drag and drop text, images, videos, and dynamic forms with complete layout freedom.</p>
        </div>
        <div className="glass-card feature-card">
          <div className="icon-wrapper accent"><Zap /></div>
          <h3>Instant Custom Links</h3>
          <p>Hit publish and instantly receive a custom hosted routing link for your audiences.</p>
        </div>
        <div className="glass-card feature-card">
          <div className="icon-wrapper success"><Layers /></div>
          <h3>Native Forms</h3>
          <p>Drop form components natively onto your canvas to capture registrations right to your dashboard.</p>
        </div>
      </section>
    </main>
  );
}
