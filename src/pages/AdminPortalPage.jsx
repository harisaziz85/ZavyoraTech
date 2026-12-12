import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Boxes,
  MessageSquareQuote,
  Layers,
  HelpCircle,
  Inbox,
  Settings,
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Search,
  ExternalLink,
  LogOut,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Download,
  RefreshCw,
  Mail,
  Users,
  ShieldCheck,
  RotateCcw,
  Star,
} from 'lucide-react';
import Logo from '../components/Logo';
import { useCms } from '../context/CmsContext';
import { defaultCmsData } from '../data/defaultCmsData';
import CmsItemModal from '../components/admin/CmsItemModal';

const TOKEN_STORAGE_KEY = 'zavyora_admin_token';

const NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'blogs', label: 'Blogs', icon: FileText, cmsKey: 'blogs' },
  { id: 'projects', label: 'Projects', icon: Briefcase, cmsKey: 'projects' },
  { id: 'products', label: 'SaaS Products', icon: Boxes, cmsKey: 'products' },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, cmsKey: 'testimonials' },
  { id: 'services', label: 'Services', icon: Layers, cmsKey: 'services' },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle, cmsKey: 'faqs' },
  { id: 'leads', label: 'Inbox & Leads', icon: Inbox },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const SECTION_META = {
  blogs: {
    title: 'Blogs & Articles',
    subtitle: 'Publish, edit, feature, or reorder technical articles across the site.',
    addLabel: 'New Blog Post',
  },
  projects: {
    title: 'Portfolio Projects',
    subtitle: 'Manage featured projects and full case study detail pages.',
    addLabel: 'New Project',
  },
  products: {
    title: 'SaaS Products',
    subtitle: 'Manage proprietary SaaS platforms, features, tech stacks, and live links.',
    addLabel: 'New Product',
  },
  testimonials: {
    title: 'Client Testimonials',
    subtitle: 'Control verified client reviews displayed in the homepage slider.',
    addLabel: 'New Testimonial',
  },
  services: {
    title: 'Services Offered',
    subtitle: 'Edit service cards, icons, headlines, and bullet highlights.',
    addLabel: 'New Service',
  },
  faqs: {
    title: 'Frequently Asked Questions',
    subtitle: 'Update client FAQs by category across the homepage and FAQ page.',
    addLabel: 'New FAQ',
  },
};

function formatIsoDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function downloadFile(filename, content, mime = 'application/json') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function AdminPortalPage() {
  const { cms, updatedAt, refreshCms, updateLocalSection } = useCms();

  // Auth state
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState('');

  // Login form state
  const [loginUser, setLoginUser] = useState('admin');
  const [loginPass, setLoginPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Shell UI state
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  // Modal state
  const [editorState, setEditorState] = useState({ open: false, section: 'blogs', item: null, index: -1 });
  const [confirmState, setConfirmState] = useState({ open: false, title: '', message: '', onConfirm: null });

  // Leads state
  const [leadsTab, setLeadsTab] = useState('contacts');
  const [contacts, setContacts] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [leadsLoading, setLeadsLoading] = useState(false);

  // Settings password form state
  const [newUsername, setNewUsername] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdSaving, setPwdSaving] = useState(false);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // Add noindex meta + admin title while mounted
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Admin Portal — Zavyora Tech';
    let robots = document.querySelector('meta[name="robots"]');
    const hadRobots = Boolean(robots);
    const prevRobots = robots?.getAttribute('content') || '';
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = prevTitle;
      if (hadRobots && robots) {
        robots.setAttribute('content', prevRobots);
      } else if (robots) {
        robots.remove();
      }
    };
  }, []);

  // Verify existing token on mount
  useEffect(() => {
    let active = true;
    async function verify() {
      if (!token) {
        if (active) {
          setAuthenticated(false);
          setAuthChecked(true);
        }
        return;
      }
      try {
        const res = await fetch('/api/admin_auth.php', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();
        if (active && res.ok && json.authenticated) {
          setAuthenticated(true);
          setAdminUser(json.username || 'admin');
          setNewUsername(json.username || 'admin');
        } else if (active) {
          localStorage.removeItem(TOKEN_STORAGE_KEY);
          setToken('');
          setAuthenticated(false);
        }
      } catch {
        if (active) setAuthenticated(false);
      } finally {
        if (active) setAuthChecked(true);
      }
    }
    verify();
    return () => {
      active = false;
    };
  }, [token]);

  const fetchLeads = useCallback(async () => {
    if (!token) return;
    setLeadsLoading(true);
    try {
      const res = await fetch('/api/leads.php', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setContacts(Array.isArray(json.contacts) ? json.contacts : []);
        setSubscribers(Array.isArray(json.subscribers) ? json.subscribers : []);
      }
    } catch {
      // ignore on offline dev
    } finally {
      setLeadsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (authenticated) {
      fetchLeads();
    }
  }, [authenticated, fetchLeads]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      const res = await fetch('/api/admin_auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          username: loginUser.trim(),
          password: loginPass,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok || !json.token) {
        throw new Error(json.error || 'Invalid credentials');
      }
      localStorage.setItem(TOKEN_STORAGE_KEY, json.token);
      setToken(json.token);
      setAdminUser(json.username || loginUser.trim());
      setNewUsername(json.username || loginUser.trim());
      setAuthenticated(true);
      setLoginPass('');
      showToast('success', 'Signed in to Zavyora Admin Portal');
    } catch (err) {
      setLoginError(err.message || 'Sign in failed. Please check credentials.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setAuthenticated(false);
    setAdminUser('');
    setActiveTab('overview');
  };

  // Persist a CMS section to /api/cms.php
  const persistSection = async (section, nextItems, successMessage) => {
    setSaving(true);
    try {
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ section, items: nextItems }),
      });
      const json = await res.json();
      if (res.status === 401) {
        handleLogout();
        throw new Error('Session expired. Please sign in again.');
      }
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Failed to save changes');
      }
      updateLocalSection(section, nextItems);
      showToast('success', successMessage);
      return true;
    } catch (err) {
      showToast('error', err.message || 'Could not save to server');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleSaveItem = async (payload) => {
    const { section, index } = editorState;
    const list = [...(cms[section] || [])];

    // If marking a blog as featured, unfeature others so featured banner stays deterministic
    if (section === 'blogs' && payload.featured) {
      for (let i = 0; i < list.length; i += 1) {
        if (i !== index && list[i].featured) {
          list[i] = { ...list[i], featured: false };
        }
      }
    }

    if (index >= 0) {
      list[index] = payload;
    } else {
      list.unshift(payload);
    }

    const ok = await persistSection(
      section,
      list,
      index >= 0 ? 'Changes published live!' : 'New item published live!'
    );
    if (ok) {
      setEditorState({ open: false, section, item: null, index: -1 });
    }
  };

  const handleDeleteItem = (section, index, title) => {
    setConfirmState({
      open: true,
      title: 'Delete Item?',
      message: `Remove "${title}" from live website? This updates zavyoratech.com immediately.`,
      onConfirm: async () => {
        const list = (cms[section] || []).filter((_, i) => i !== index);
        await persistSection(section, list, 'Item removed from live site');
        setConfirmState((prev) => ({ ...prev, open: false }));
      },
    });
  };

  const handleMoveItem = async (section, index, delta) => {
    const list = [...(cms[section] || [])];
    const target = index + delta;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    // Keep service numbers synced if reordering services
    if (section === 'services') {
      for (let i = 0; i < list.length; i += 1) {
        list[i] = { ...list[i], number: String(i + 1).padStart(2, '0') };
      }
    }
    await persistSection(section, list, 'Order updated live');
  };

  const handleDeleteContact = (contact) => {
    setConfirmState({
      open: true,
      title: 'Delete Inquiry?',
      message: `Delete inquiry from ${contact.name} (${contact.email})?`,
      onConfirm: async () => {
        try {
          const res = await fetch('/api/leads.php', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ action: 'delete_contact', id: contact.id }),
          });
          const json = await res.json();
          if (res.ok && json.ok) {
            setContacts(json.contacts || []);
            showToast('success', 'Inquiry deleted');
          }
        } catch {
          showToast('error', 'Failed to delete inquiry');
        } finally {
          setConfirmState((prev) => ({ ...prev, open: false }));
        }
      },
    });
  };

  const handleDeleteSubscriber = (email) => {
    setConfirmState({
      open: true,
      title: 'Remove Subscriber?',
      message: `Remove ${email} from your newsletter list?`,
      onConfirm: async () => {
        try {
          const res = await fetch('/api/leads.php', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ action: 'delete_subscriber', email }),
          });
          const json = await res.json();
          if (res.ok && json.ok) {
            setSubscribers(json.subscribers || []);
            showToast('success', 'Subscriber removed');
          }
        } catch {
          showToast('error', 'Failed to remove subscriber');
        } finally {
          setConfirmState((prev) => ({ ...prev, open: false }));
        }
      },
    });
  };

  const handleExportLeadsCsv = () => {
    const escapeCsv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    if (leadsTab === 'contacts') {
      const header = ['Date', 'Name', 'Email', 'Company', 'Phone', 'Service', 'Budget', 'Message'];
      const rows = contacts.map((c) =>
        [c.timestamp, c.name, c.email, c.company, c.phone, c.service, c.budget, c.message]
          .map(escapeCsv)
          .join(',')
      );
      downloadFile(
        `zavyora-inquiries-${new Date().toISOString().slice(0, 10)}.csv`,
        [header.join(','), ...rows].join('\n'),
        'text/csv;charset=utf-8'
      );
    } else {
      const header = ['Date', 'Email'];
      const rows = subscribers.map((s) => [s.timestamp, s.email].map(escapeCsv).join(','));
      downloadFile(
        `zavyora-subscribers-${new Date().toISOString().slice(0, 10)}.csv`,
        [header.join(','), ...rows].join('\n'),
        'text/csv;charset=utf-8'
      );
    }
    showToast('success', 'CSV exported');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      return showToast('error', 'New password must be at least 8 characters.');
    }
    if (newPassword !== confirmPassword) {
      return showToast('error', 'New password and confirmation do not match.');
    }
    setPwdSaving(true);
    try {
      const res = await fetch('/api/admin_auth.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          action: 'change_password',
          currentPassword,
          newPassword,
          newUsername: newUsername.trim() || adminUser,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Could not update credentials');
      }
      if (json.token) {
        localStorage.setItem(TOKEN_STORAGE_KEY, json.token);
        setToken(json.token);
      }
      setAdminUser(json.username || newUsername.trim());
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      showToast('success', 'Admin credentials updated!');
    } catch (err) {
      showToast('error', err.message || 'Password update failed');
    } finally {
      setPwdSaving(false);
    }
  };

  const handleResetDefaults = () => {
    setConfirmState({
      open: true,
      title: 'Reset All CMS Content?',
      message:
        'This restores Blogs, Projects, SaaS Products, Testimonials, Services, and FAQs back to their original defaults (your Inbox & Leads stay safe).',
      onConfirm: async () => {
        setSaving(true);
        try {
          const res = await fetch('/api/cms.php', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ data: defaultCmsData }),
          });
          const json = await res.json();
          if (!res.ok || !json.ok) throw new Error(json.error || 'Reset failed');
          await refreshCms();
          showToast('success', 'CMS reset to default content');
        } catch (err) {
          showToast('error', err.message || 'Reset failed');
        } finally {
          setSaving(false);
          setConfirmState((prev) => ({ ...prev, open: false }));
        }
      },
    });
  };

  // Filtered items for active CMS tab
  const activeCmsItems = useMemo(() => {
    if (!SECTION_META[activeTab]) return [];
    const list = cms[activeTab] || [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list.map((item, originalIndex) => ({ item, originalIndex }));
    return list
      .map((item, originalIndex) => ({ item, originalIndex }))
      .filter(({ item }) => JSON.stringify(item).toLowerCase().includes(q));
  }, [activeTab, cms, searchQuery]);

  // ==================== LOADING CHECK ====================
  if (!authChecked) {
    return (
      <div className="min-h-screen w-full bg-[#030712] text-slate-200 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-[#00A7E1] animate-spin" />
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
            Verifying Admin Session...
          </span>
        </div>
      </div>
    );
  }

  // ==================== LOGIN SCREEN ====================
  if (!authenticated) {
    return (
      <div className="min-h-screen w-full bg-[#030712] text-white flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-[#00A7E1]/20 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[300px] bg-indigo-600/15 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-md p-8 sm:p-10 rounded-[32px] glassy-card border border-slate-800/90 shadow-2xl">
          <div className="flex flex-col items-center text-center mb-8">
            <Logo className="h-9 mb-4" />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A7E1]/15 border border-[#00A7E1]/40 text-[#00E5FF] text-[11px] font-mono uppercase tracking-widest mb-3">
              <Lock className="w-3 h-3" />
              <span>Admin Content Portal</span>
            </div>
            <h1 className="text-xl font-bold text-white">Sign In to Dashboard</h1>
            <p className="text-xs text-slate-400 mt-1">
              Manage blogs, projects, SaaS products, testimonials, services, FAQs &amp; leads.
            </p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {loginError && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                autoComplete="username"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] focus:ring-2 focus:ring-[#00A7E1]/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  autoComplete="current-password"
                  required
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] focus:ring-2 focus:ring-[#00A7E1]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="mt-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#00A7E1]/30 transition-all cursor-pointer disabled:opacity-60"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In to Portal</span>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-800/80 text-center">
            <Link
              to="/"
              className="text-xs text-slate-400 hover:text-[#00E5FF] transition-colors inline-flex items-center gap-1.5"
            >
              <span>Return to zavyoratech.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ==================== AUTHENTICATED DASHBOARD ====================
  const statCards = [
    { label: 'Blogs', count: (cms.blogs || []).length, tab: 'blogs', icon: FileText, color: '#00A7E1' },
    { label: 'Projects', count: (cms.projects || []).length, tab: 'projects', icon: Briefcase, color: '#6366F1' },
    { label: 'SaaS Products', count: (cms.products || []).length, tab: 'products', icon: Boxes, color: '#00E5FF' },
    { label: 'Testimonials', count: (cms.testimonials || []).length, tab: 'testimonials', icon: MessageSquareQuote, color: '#F59E0B' },
    { label: 'Services', count: (cms.services || []).length, tab: 'services', icon: Layers, color: '#EC66B7' },
    { label: 'FAQs', count: (cms.faqs || []).length, tab: 'faqs', icon: HelpCircle, color: '#10B981' },
    { label: 'Inquiries', count: contacts.length, tab: 'leads', icon: Mail, color: '#00A7E1' },
    { label: 'Subscribers', count: subscribers.length, tab: 'leads', icon: Users, color: '#00E5FF' },
  ];

  const getItemPreviewMeta = (section, item) => {
    if (section === 'blogs') {
      return {
        title: item.title,
        subtitle: `${item.category || 'Blog'} • ${item.date || ''} • ${item.readTime || ''}`,
        image: item.image,
        badge: item.featured ? 'FEATURED' : null,
        liveUrl: `/blogs/${item.id}`,
      };
    }
    if (section === 'projects') {
      return {
        title: item.title,
        subtitle: `${item.subtitle || ''} • Client: ${item.client || 'N/A'}`,
        image: item.image,
        badge: item.stats || null,
        liveUrl: `/projects/${item.id}`,
      };
    }
    if (section === 'products') {
      return {
        title: item.name,
        subtitle: item.tagline || item.description,
        image: item.previewImg || item.image,
        badge: item.badge || null,
        liveUrl: `/products/${item.id}`,
      };
    }
    if (section === 'testimonials') {
      return {
        title: `${item.author} — ${item.company || item.role}`,
        subtitle: item.quote,
        image: item.avatar,
        badge: item.metric || `${item.rating || 5}★`,
        liveUrl: null,
      };
    }
    if (section === 'services') {
      return {
        title: `${item.number || ''} ${item.name}`,
        subtitle: item.headline || item.overview,
        image: null,
        badge: item.tagline || item.iconName,
        liveUrl: '/services',
      };
    }
    return {
      title: item.question,
      subtitle: item.answer,
      image: null,
      badge: item.tag || item.category,
      liveUrl: '/faqs',
    };
  };

  return (
    <div className="min-h-screen w-full bg-[#030712] text-slate-100 flex">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-[60] px-4 py-3 rounded-2xl border shadow-2xl backdrop-blur-md flex items-center gap-2.5 text-xs font-medium ${
            toast.type === 'error'
              ? 'bg-rose-950/90 border-rose-500/50 text-rose-200'
              : 'bg-slate-900/95 border-[#00A7E1]/50 text-[#00E5FF]'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 bg-[#02050e] border-r border-slate-800/80 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-5 py-5 border-b border-slate-800/80 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <Logo className="h-7" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden p-1.5 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
          {NAV_ITEMS.map((nav) => {
            const Icon = nav.icon;
            const active = activeTab === nav.id;
            const badgeCount = nav.cmsKey
              ? (cms[nav.cmsKey] || []).length
              : nav.id === 'leads'
                ? contacts.length + subscribers.length
                : null;

            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => {
                  setActiveTab(nav.id);
                  setSearchQuery('');
                  setSidebarOpen(false);
                }}
                className={`w-full px-3.5 py-2.5 rounded-xl text-left text-sm font-medium flex items-center justify-between transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#00A7E1]/20 to-[#00E5FF]/10 text-white border border-[#00A7E1]/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/70 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-[#00E5FF]' : 'text-slate-500'}`} />
                  <span>{nav.label}</span>
                </span>
                {badgeCount !== null && (
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                      active ? 'bg-[#00A7E1]/25 text-[#00E5FF]' : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    {badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800/80 flex flex-col gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white flex items-center justify-center gap-2 transition-colors"
          >
            <span>View Live Website</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#00E5FF]" />
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full px-3.5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-medium text-rose-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out ({adminUser})</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 px-4 sm:px-8 py-4 bg-[#030712]/90 backdrop-blur-md border-b border-slate-800/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white leading-tight">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Admin Portal'}
              </h1>
              <p className="text-[11px] font-mono text-slate-400">
                zavyoratech.com • Live CMS {updatedAt ? `• Last synced ${formatIsoDate(updatedAt)}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {SECTION_META[activeTab] && (
              <button
                type="button"
                onClick={() =>
                  setEditorState({ open: true, section: activeTab, item: null, index: -1 })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-[#00A7E1]/30 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">{SECTION_META[activeTab].addLabel}</span>
                <span className="sm:hidden">Add</span>
              </button>
            )}
          </div>
        </header>

        {/* Main Content Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto">
          {/* ==================== OVERVIEW TAB ==================== */}
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {statCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.label}
                      type="button"
                      onClick={() => setActiveTab(card.tab)}
                      className="p-5 rounded-2xl glassy-card border border-slate-800/80 hover:border-[#00A7E1]/50 text-left transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-900 border border-slate-800"
                          style={{ color: card.color }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-2xl font-bold font-mono text-white group-hover:text-[#00E5FF] transition-colors">
                          {card.count}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-slate-400 group-hover:text-slate-200 transition-colors">
                        {card.label}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Quick Create Shortcuts */}
              <div className="p-6 rounded-3xl glassy-card border border-slate-800/80">
                <h2 className="text-sm font-mono uppercase tracking-wider text-[#00E5FF] mb-4">
                  Quick Actions
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {Object.entries(SECTION_META).map(([key, meta]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setActiveTab(key);
                        setEditorState({ open: true, section: key, item: null, index: -1 });
                      }}
                      className="px-4 py-3 rounded-xl bg-slate-900/70 hover:bg-slate-800/90 border border-slate-800 hover:border-[#00A7E1]/40 text-left flex items-center justify-between transition-all cursor-pointer"
                    >
                      <span className="text-xs font-semibold text-white">{meta.addLabel}</span>
                      <Plus className="w-4 h-4 text-[#00E5FF]" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Inquiries Preview */}
              <div className="p-6 rounded-3xl glassy-card border border-slate-800/80">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-mono uppercase tracking-wider text-[#00E5FF]">
                    Recent Contact Inquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('leads')}
                    className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Open Full Inbox →
                  </button>
                </div>

                {contacts.length === 0 ? (
                  <p className="text-sm text-slate-400 py-6 text-center">
                    No contact form submissions yet. New messages from zavyoratech.com/contact appear here automatically.
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {contacts.slice(0, 4).map((c) => (
                      <div
                        key={c.id || c.timestamp}
                        className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-sm text-white">{c.name}</span>
                            <span className="text-xs text-[#00E5FF] font-mono">{c.email}</span>
                            {c.service && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-mono">
                                {c.service}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 line-clamp-1 mt-1">{c.message}</p>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500 shrink-0">
                          {formatIsoDate(c.timestamp)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== CMS COLLECTION TABS ==================== */}
          {SECTION_META[activeTab] && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">{SECTION_META[activeTab].title}</h2>
                  <p className="text-xs text-slate-400 mt-1">{SECTION_META[activeTab].subtitle}</p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter items..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00A7E1]"
                  />
                </div>
              </div>

              {activeCmsItems.length === 0 ? (
                <div className="p-12 rounded-3xl glassy-card border border-slate-800/80 text-center">
                  <p className="text-sm text-slate-400 mb-4">No items match your current filter.</p>
                  <button
                    type="button"
                    onClick={() =>
                      setEditorState({ open: true, section: activeTab, item: null, index: -1 })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00A7E1]/20 border border-[#00A7E1]/40 text-[#00E5FF] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{SECTION_META[activeTab].addLabel}</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {activeCmsItems.map(({ item, originalIndex }) => {
                    const meta = getItemPreviewMeta(activeTab, item);
                    const totalInSection = (cms[activeTab] || []).length;
                    return (
                      <div
                        key={`${activeTab}-${item.id || originalIndex}`}
                        className="p-4 sm:p-5 rounded-2xl glassy-card border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start sm:items-center gap-4 min-w-0">
                          {meta.image && (
                            <img
                              src={meta.image}
                              alt={meta.title}
                              className={`${
                                activeTab === 'testimonials'
                                  ? 'w-12 h-12 rounded-full'
                                  : 'w-20 h-14 rounded-xl'
                              } object-cover border border-slate-800 shrink-0 bg-slate-950`}
                            />
                          )}
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <h3 className="text-sm sm:text-base font-bold text-white truncate max-w-xl">
                                {meta.title}
                              </h3>
                              {meta.badge && (
                                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#00A7E1]/15 border border-[#00A7E1]/35 text-[#00E5FF]">
                                  {meta.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-400 line-clamp-2">{meta.subtitle}</p>
                            {activeTab === 'testimonials' && (
                              <div className="flex items-center gap-0.5 mt-1.5 text-amber-400">
                                {Array.from({ length: Number(item.rating) || 5 }).map((_, i) => (
                                  <Star key={i} className="w-3 h-3 fill-amber-400 stroke-none" />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                          {meta.liveUrl && (
                            <a
                              href={meta.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Open on live site"
                              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-[#00E5FF] transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            type="button"
                            disabled={saving || originalIndex === 0}
                            onClick={() => handleMoveItem(activeTab, originalIndex, -1)}
                            title="Move up"
                            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer transition-colors"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={saving || originalIndex === totalInSection - 1}
                            onClick={() => handleMoveItem(activeTab, originalIndex, 1)}
                            title="Move down"
                            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer transition-colors"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditorState({
                                open: true,
                                section: activeTab,
                                item,
                                index: originalIndex,
                              })
                            }
                            title="Edit item"
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#00A7E1]/15 hover:bg-[#00A7E1]/25 border border-[#00A7E1]/40 text-[#00E5FF] text-xs font-semibold cursor-pointer transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => handleDeleteItem(activeTab, originalIndex, meta.title)}
                            title="Delete item"
                            className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 hover:text-rose-300 cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==================== INBOX & LEADS TAB ==================== */}
          {activeTab === 'leads' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLeadsTab('contacts')}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      leadsTab === 'contacts'
                        ? 'bg-[#00A7E1] text-slate-950 font-bold'
                        : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    Contact Inquiries ({contacts.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeadsTab('subscribers')}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      leadsTab === 'subscribers'
                        ? 'bg-[#00A7E1] text-slate-950 font-bold'
                        : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    Newsletter Subscribers ({subscribers.length})
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={fetchLeads}
                    disabled={leadsLoading}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${leadsLoading ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportLeadsCsv}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00A7E1]/15 hover:bg-[#00A7E1]/25 border border-[#00A7E1]/40 text-xs text-[#00E5FF] font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {leadsTab === 'contacts' ? (
                contacts.length === 0 ? (
                  <div className="p-12 rounded-3xl glassy-card border border-slate-800/80 text-center text-sm text-slate-400">
                    No contact inquiries recorded yet.
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {contacts.map((c) => (
                      <div
                        key={c.id || c.timestamp}
                        className="p-5 sm:p-6 rounded-2xl glassy-card border border-slate-800/80 flex flex-col gap-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h3 className="text-base font-bold text-white">{c.name}</h3>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1">
                              <a
                                href={`mailto:${c.email}`}
                                className="text-[#00E5FF] hover:underline font-mono"
                              >
                                {c.email}
                              </a>
                              {c.phone && <span>• {c.phone}</span>}
                              {c.company && <span>• {c.company}</span>}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-slate-500">
                              {formatIsoDate(c.timestamp)}
                            </span>
                            <a
                              href={`mailto:${c.email}?subject=${encodeURIComponent(
                                'Re: Your Inquiry to Zavyora Tech'
                              )}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00A7E1]/15 border border-[#00A7E1]/40 text-[#00E5FF] text-xs font-semibold hover:bg-[#00A7E1]/25 transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>Reply</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDeleteContact(c)}
                              aria-label="Delete inquiry"
                              className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {c.service && (
                            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                              Service: {c.service}
                            </span>
                          )}
                          {c.budget && c.budget !== 'Not specified' && (
                            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                              Budget: {c.budget}
                            </span>
                          )}
                        </div>

                        <p className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                          {c.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )
              ) : subscribers.length === 0 ? (
                <div className="p-12 rounded-3xl glassy-card border border-slate-800/80 text-center text-sm text-slate-400">
                  No newsletter subscribers recorded yet.
                </div>
              ) : (
                <div className="rounded-2xl glassy-card border border-slate-800/80 overflow-hidden">
                  <div className="divide-y divide-slate-800/80">
                    {subscribers.map((s) => (
                      <div
                        key={s.email}
                        className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-900/40 transition-colors"
                      >
                        <div>
                          <p className="text-sm font-mono text-white">{s.email}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Subscribed {formatIsoDate(s.timestamp)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSubscriber(s.email)}
                          className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 cursor-pointer"
                          title="Remove subscriber"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== SETTINGS TAB ==================== */}
          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Credentials Card */}
              <form
                onSubmit={handleChangePassword}
                className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glassy-card border border-slate-800/80 flex flex-col gap-4"
              >
                <div className="flex items-center gap-2.5 mb-1">
                  <ShieldCheck className="w-5 h-5 text-[#00E5FF]" />
                  <h2 className="text-lg font-bold text-white">Admin Login Credentials</h2>
                </div>
                <p className="text-xs text-slate-400 mb-2">
                  Passwords are encrypted with bcrypt on Hostinger and stored inside the locked server directory.
                </p>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                    Admin Username
                  </label>
                  <input
                    type="text"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-[#00A7E1]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-[#00A7E1]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                      New Password (min 8 chars)
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      minLength={8}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-[#00A7E1]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      minLength={8}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-[#00A7E1]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={pwdSaving}
                  className="mt-2 self-start inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-[#00A7E1]/30 transition-all cursor-pointer disabled:opacity-60"
                >
                  {pwdSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Updating...</span>
                    </>
                  ) : (
                    <span>Update Credentials</span>
                  )}
                </button>
              </form>

              {/* Backup & Restore Card */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl glassy-card border border-slate-800/80 flex flex-col justify-between gap-6">
                <div>
                  <h2 className="text-lg font-bold text-white mb-2">Backup &amp; Recovery</h2>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Every save automatically keeps a rolling server backup (`cms.backup.json`). You can also download a full local JSON snapshot anytime.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      downloadFile(
                        `zavyora-cms-backup-${new Date().toISOString().slice(0, 10)}.json`,
                        JSON.stringify(cms, null, 2)
                      );
                      showToast('success', 'CMS backup JSON downloaded');
                    }}
                    className="w-full px-4 py-3 rounded-xl bg-[#00A7E1]/15 hover:bg-[#00A7E1]/25 border border-[#00A7E1]/40 text-[#00E5FF] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download CMS JSON Backup</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    disabled={saving}
                    className="w-full px-4 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset CMS to Default Content</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Slide-Over CRUD Editor Modal */}
      <CmsItemModal
        open={editorState.open}
        section={editorState.section}
        item={editorState.item}
        existingCount={(cms[editorState.section] || []).length}
        token={token}
        saving={saving}
        onClose={() => setEditorState((prev) => ({ ...prev, open: false }))}
        onSave={handleSaveItem}
      />

      {/* Confirmation Dialog */}
      {confirmState.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="alertdialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#040917] border border-slate-800 shadow-2xl">
            <h3 className="text-base font-bold text-white mb-2">{confirmState.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-6">{confirmState.message}</p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmState((prev) => ({ ...prev, open: false }))}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => confirmState.onConfirm?.()}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white cursor-pointer"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
