import { FormEvent, useEffect, useState } from 'react';
import {
  Archive,
  BookOpen,
  CalendarDays,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { supabase, supabaseConfigurationMessage } from '../lib/supabase';

interface AdminPortalProps {
  onNavigate: (path: string) => void;
}

type AdminSection = 'overview' | 'programmes' | 'gallery' | 'news' | 'events' | 'enquiries';

const GALLERY_CATEGORIES = [
  'Fine Arts', 'Wood Craft', 'Pottery and Ceramics', 'Fashion and Textile Design',
  'Leather Craft', 'Metal Art', 'Basketry', 'Beadwork', 'Recycling Art',
  'Digital Arts', 'Music and Performing Arts',
];

const PROGRAMME_CATEGORY_GROUPS = [
  'Traditional Arts & Crafts', 'Fashion & Design',
  'Digital & Media Arts', 'Music & Performing Arts',
];

const NEWS_CATEGORIES = [
  'Institutional Announcements', 'Art Exhibitions', 'Craft Markets', 'Workshops',
  'Art Festivals', 'Community Initiatives', 'Partnership Announcements',
];

const sectionFromPath = (pathname: string): AdminSection => {
  const section = pathname.replace('/admin/', '').split('/')[0];
  return ['programmes', 'gallery', 'news', 'events', 'enquiries'].includes(section)
    ? section as AdminSection
    : 'overview';
};

async function checkAdministrator(userId: string) {
  if (!supabase) return false;
  const { data, error } = await supabase
    .from('admin_users')
    .select('role')
    .eq('user_id', userId)
    .eq('role', 'admin')
    .maybeSingle();
  return !error && data?.role === 'admin';
}

export function AdminPortal({ onNavigate }: AdminPortalProps) {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [section, setSection] = useState<AdminSection>(() => sectionFromPath(window.location.pathname));

  useEffect(() => {
    const client = supabase;
    if (!client) {
      setLoading(false);
      return;
    }

    const verify = async () => {
      const { data: { session } } = await client.auth.getSession();
      if (!session) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }
      setUserEmail(session.user.email ?? '');
      setIsAdmin(await checkAdministrator(session.user.id));
      setLoading(false);
    };

    void verify();
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setIsAdmin(false);
        setUserEmail('');
        setLoading(false);
        return;
      }
      setUserEmail(session.user.email ?? '');
      void checkAdministrator(session.user.id).then(setIsAdmin).finally(() => setLoading(false));
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const handlePop = () => setSection(sectionFromPath(window.location.pathname));
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const navigateSection = (next: AdminSection) => {
    const path = next === 'overview' ? '/admin' : `/admin/${next}`;
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setSection(next);
    setMobileOpen(false);
  };

  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setIsAdmin(false);
    onNavigate('/admin/login');
  };

  if (loading) {
    return <AdminStatus message="Verifying administrator access..." />;
  }

  if (!isAdmin) {
    return (
      <AdminLogin
        onAuthenticated={(email) => {
          setUserEmail(email);
          setIsAdmin(true);
        }}
        onNavigate={onNavigate}
      />
    );
  }

  const navItems: Array<{ id: AdminSection; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'programmes', label: 'Programmes', icon: BookOpen },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'events', label: 'Events', icon: CalendarDays },
    { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  ];

  return (
    <div className="min-h-dvh bg-[#F4EFE4] text-[#1F1B18] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className={`${mobileOpen ? 'fixed' : 'hidden'} inset-y-0 left-0 z-50 w-[280px] bg-[#1A2E4C] p-5 text-[#F4EFE4] lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-auto lg:flex-col lg:border-r lg:border-white/10`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E09F3E]">LCAC</p>
            <p className="mt-1 font-serif text-xl font-semibold">Administration</p>
          </div>
          <button type="button" onClick={() => setMobileOpen(false)} className="p-2 lg:hidden" aria-label="Close navigation">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-8 space-y-1" aria-label="Administration navigation">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => navigateSection(id)}
              className={`flex min-h-11 w-full items-center gap-3 rounded-sm px-3 text-left text-sm font-semibold ${section === id ? 'bg-[#FAF7F0] text-[#1A2E4C]' : 'text-[#F4EFE4]/80 hover:bg-white/10 hover:text-white'}`}
            >
              <Icon className="h-4 w-4" />{label}
            </button>
          ))}
        </nav>
        <div className="mt-auto border-t border-white/15 pt-4">
          <p className="truncate text-xs text-[#F4EFE4]/60">{userEmail}</p>
          <button type="button" onClick={logout} className="mt-3 flex min-h-10 items-center gap-2 text-sm font-semibold text-[#F4EFE4]/85 hover:text-white">
            <LogOut className="h-4 w-4" />Log out
          </button>
        </div>
      </aside>

      {mobileOpen && <button type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-[#1F1B18]/40 lg:hidden" />}

      <main className="min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-[#1F1B18]/10 bg-[#FAF7F0] px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMobileOpen(true)} className="p-2 lg:hidden" aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-serif text-xl font-semibold">{navItems.find((item) => item.id === section)?.label}</h1>
          </div>
          <a href="/" className="text-xs font-bold underline underline-offset-4">View website</a>
        </header>
        <div className="p-4 lg:p-8">
          {section === 'overview' && <Overview />}
          {section === 'programmes' && <ProgrammesManager />}
          {section === 'gallery' && <GalleryManager />}
          {section === 'news' && <NewsEventsManager itemType="news" />}
          {section === 'events' && <NewsEventsManager itemType="event" />}
          {section === 'enquiries' && <EnquiriesManager />}
        </div>
      </main>
    </div>
  );
}

function AdminStatus({ message, error }: { message: string; error?: boolean }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-[#F4EFE4] p-4">
      <p role={error ? 'alert' : 'status'} className={`rounded-sm border bg-[#FAF7F0] px-5 py-4 text-sm ${error ? 'border-[#A8432A]/30 text-[#A8432A]' : 'border-[#1F1B18]/10 text-[#1F1B18]/75'}`}>
        {message}
      </p>
    </div>
  );
}

function AdminLogin({ onAuthenticated, onNavigate }: { onAuthenticated: (email: string) => void; onNavigate: (path: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!supabase) return;

    setSubmitting(true);
    setMessage(null);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setMessage(error.message);
      setSubmitting(false);
      return;
    }

    const authorised = data.session
      ? await checkAdministrator(data.session.user.id)
      : false;
    if (!authorised) {
      await supabase.auth.signOut();
      setMessage('Access denied: this account is not an authorised LCAC administrator.');
      setSubmitting(false);
      return;
    }

    onAuthenticated(data.session?.user.email ?? email);
    setSubmitting(false);
  };

  return (
    <div className="grid min-h-dvh place-items-center bg-[#F4EFE4] p-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-sm border border-[#1F1B18]/12 bg-[#FAF7F0] p-6 shadow-[0_16px_40px_rgba(31,27,24,.12)] sm:p-8">
        <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#A8432A]">LCAC</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold">Administrator login</h1>
        <p className="mt-2 text-sm text-[#1F1B18]/65">Enter your credentials to access the administrator portal.</p>
        <label className="mt-6 block text-xs font-bold">Email<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 bg-white px-3 text-sm" /></label>
        <label className="mt-4 block text-xs font-bold">Password<input type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 bg-white px-3 text-sm" /></label>
        {message && <p role="alert" className="mt-4 text-sm text-[#A8432A]">{message}</p>}
        <button type="submit" disabled={submitting || !supabase} className="mt-6 min-h-11 w-full rounded-sm bg-[#1A2E4C] px-4 text-sm font-bold text-white disabled:opacity-50">
          {submitting ? 'Signing in...' : 'Sign in'}
        </button>
        {!supabase && <p className="mt-3 text-xs text-[#A8432A]">{supabaseConfigurationMessage}</p>}
        <button type="button" onClick={() => onNavigate('/')} className="mt-5 text-xs font-semibold underline underline-offset-4">Return to website</button>
      </form>
    </div>
  );

}

function Overview() {
  const [counts, setCounts] = useState<{ programmes: number; gallery: number; news: number; events: number; enquiries: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const client = supabase;
    if (!client) return;
    const load = async () => {
      const [programmes, gallery, news, events, enquiries] = await Promise.all([
        client.from('programmes').select('id', { count: 'exact', head: true }).eq('is_published', true),
        client.from('gallery_items').select('id', { count: 'exact', head: true }).eq('is_published', true),
        client.from('news_events').select('id', { count: 'exact', head: true }).eq('item_type', 'news').eq('status', 'published'),
        client.from('news_events').select('id', { count: 'exact', head: true }).eq('item_type', 'event').eq('status', 'published').gte('event_starts_at', new Date().toISOString()),
        client.from('contact_enquiries').select('id', { count: 'exact', head: true }).eq('status', 'new'),
      ]);
      const failed = [programmes, gallery, news, events, enquiries].find((result) => result.error);
      if (failed?.error) setError(failed.error.message);
      else setCounts({ programmes: programmes.count ?? 0, gallery: gallery.count ?? 0, news: news.count ?? 0, events: events.count ?? 0, enquiries: enquiries.count ?? 0 });
    };
    void load();
  }, []);

  if (error) return <p role="alert" className="text-sm text-[#A8432A]">Could not load dashboard counts: {error}</p>;
  if (!counts) return <p role="status" className="text-sm text-[#1F1B18]/65">Loading overview...</p>;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[
        ['Published programmes', counts.programmes], ['Published gallery items', counts.gallery], ['Published news articles', counts.news],
        ['Upcoming events', counts.events], ['New enquiries', counts.enquiries],
      ].map(([label, count]) => (
        <section key={String(label)} className="rounded-sm border border-[#1F1B18]/10 bg-[#FAF7F0] p-5">
          <p className="text-xs font-bold uppercase tracking-[.08em] text-[#1F1B18]/55">{label}</p>
          <p className="mt-3 font-serif text-4xl font-semibold text-[#1A2E4C]">{count}</p>
        </section>
      ))}
    </div>
  );
}

function ProgrammesManager() {
  const [rows, setRows] = useState<any[]>([]);
  const [editing, setEditing] = useState<any | null>(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('programmes')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('title', { ascending: true });
    if (error) setError(error.message);
    else setRows(data ?? []);
    setLoading(false);
  };

  useEffect(() => { void load(); }, []);

  const filteredRows = rows.filter((row) =>
    `${row.title} ${row.category_group} ${row.slug}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="text-xs font-bold">
          Search
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Title, slug or category"
            className="mt-2 h-10 w-full rounded-sm border border-[#1F1B18]/20 bg-[#FAF7F0] px-3 text-sm sm:w-72"
          />
        </label>
        <p className="text-xs text-[#1F1B18]/55">{rows.length} established programmes</p>
      </div>
      {error && <p role="alert" className="mb-4 text-sm text-[#A8432A]">{error}</p>}
      {loading ? (
        <p role="status" className="text-sm text-[#1F1B18]/65">Loading programmes...</p>
      ) : (
        <div className="overflow-x-auto rounded-sm border border-[#1F1B18]/10 bg-[#FAF7F0]">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[#1F1B18]/10 text-xs uppercase text-[#1F1B18]/55">
              <tr><th className="p-4">Programme</th><th className="p-4">Category</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id} className="border-b border-[#1F1B18]/8 last:border-0">
                  <td className="p-4"><p className="font-bold">{row.title}</p><p className="mt-1 text-xs text-[#1F1B18]/55">/{row.slug}</p></td>
                  <td className="p-4">{row.category_group}</td>
                  <td className="p-4"><span className="rounded-sm bg-[#E9DFCB] px-2 py-1 text-xs font-bold">{row.is_published ? 'Published' : 'Unpublished'}</span></td>
                  <td className="p-4"><button type="button" onClick={() => setEditing(row)} className="font-bold underline underline-offset-4">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {editing && (
        <ProgrammeEditor
          row={editing}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); void load(); }}
        />
      )}
    </div>
  );
}

function ProgrammeEditor({ row, onClose, onSaved }: { row: any; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    title: row.title ?? '',
    category_group: row.category_group ?? PROGRAMME_CATEGORY_GROUPS[0],
    short_description: row.short_description ?? '',
    overview: row.overview ?? '',
    skills_taught: (row.skills_taught ?? []).join('\n'),
    enterprise_pathways: (row.enterprise_pathways ?? []).join('\n'),
    image: row.image ?? '',
    image_alt: row.image_alt ?? '',
    sort_order: row.sort_order ?? 0,
    is_published: row.is_published ?? true,
  });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(() => {
    if (!row.image) return '';
    if (/^https?:\/\//i.test(row.image) || row.image.startsWith('/') || row.image.startsWith('programme-illustrations/')) return row.image;
    return supabase ? supabase.storage.from('programme-images').getPublicUrl(row.image).data.publicUrl : '';
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!supabase) return;
    setSaving(true);
    setError(null);
    let image = form.image;

    try {
      if (file) {
        if (!/^image\/(jpeg|png|webp|avif|gif|svg\+xml)$/.test(file.type)) {
          throw new Error('Choose a JPG, PNG, WebP, AVIF, GIF, or SVG image.');
        }
        if (file.size > 10 * 1024 * 1024) throw new Error('Image files must be 10 MB or smaller.');
        setUploading(true);
        const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
        const { error } = await supabase.storage.from('programme-images').upload(path, file, {
          upsert: false,
          contentType: file.type,
        });
        if (error) throw error;
        image = path;
      }

      const skills = form.skills_taught.split('\n').map((value: string) => value.trim()).filter(Boolean);
      const pathways = form.enterprise_pathways.split('\n').map((value: string) => value.trim()).filter(Boolean);
      if (!form.title.trim() || !form.short_description.trim() || !form.overview.trim() || !form.image_alt.trim() || !image) {
        throw new Error('Title, short description, overview, alt text, and an image are required.');
      }

      const payload = {
        title: form.title.trim(),
        category_group: form.category_group,
        short_description: form.short_description.trim(),
        overview: form.overview.trim(),
        skills_taught: skills,
        enterprise_pathways: pathways,
        image,
        image_alt: form.image_alt.trim(),
        sort_order: Number(form.sort_order),
        is_published: form.is_published,
      };
      const { error } = await supabase.from('programmes').update(payload).eq('id', row.id);
      if (error) throw error;
      onSaved();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not save programme.');
    } finally {
      setUploading(false);
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-[#1F1B18]/35">
      <form onSubmit={submit} className="h-full w-full max-w-xl overflow-y-auto bg-[#FAF7F0] p-5 shadow-xl sm:p-7">
        <div className="flex items-center justify-between">
          <div><p className="text-xs text-[#1F1B18]/55">/{row.slug}</p><h2 className="mt-1 font-serif text-2xl font-semibold">Edit programme</h2></div>
          <button type="button" onClick={onClose} aria-label="Close"><X className="h-5 w-5" /></button>
        </div>
        <div className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-bold">Title<input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label>
            <label className="text-xs font-bold">Category<select value={form.category_group} onChange={(event) => setForm({ ...form, category_group: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm">{PROGRAMME_CATEGORY_GROUPS.map((category) => <option key={category}>{category}</option>)}</select></label>
          </div>
          <label className="block text-xs font-bold">Short description<textarea rows={2} value={form.short_description} onChange={(event) => setForm({ ...form, short_description: event.target.value })} className="mt-2 w-full rounded-sm border border-[#1F1B18]/20 px-3 py-2 text-sm" /></label>
          <label className="block text-xs font-bold">Overview<textarea rows={7} value={form.overview} onChange={(event) => setForm({ ...form, overview: event.target.value })} className="mt-2 w-full rounded-sm border border-[#1F1B18]/20 px-3 py-2 text-sm" /></label>
          <label className="block text-xs font-bold">Skills taught<textarea rows={5} value={form.skills_taught} onChange={(event) => setForm({ ...form, skills_taught: event.target.value })} className="mt-2 w-full rounded-sm border border-[#1F1B18]/20 px-3 py-2 text-sm" /><span className="mt-1 block font-normal text-[#1F1B18]/55">One skill per line.</span></label>
          <label className="block text-xs font-bold">Enterprise pathways<textarea rows={5} value={form.enterprise_pathways} onChange={(event) => setForm({ ...form, enterprise_pathways: event.target.value })} className="mt-2 w-full rounded-sm border border-[#1F1B18]/20 px-3 py-2 text-sm" /><span className="mt-1 block font-normal text-[#1F1B18]/55">One pathway per line.</span></label>
          {preview && <img src={preview} alt="Programme preview" className="h-48 w-full rounded-sm object-cover" />}
          <label className="block text-xs font-bold">Replace image<input type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml" onChange={(event) => { const next = event.target.files?.[0] ?? null; setFile(next); if (next) setPreview(URL.createObjectURL(next)); }} className="mt-2 block w-full text-sm" /></label>
          {uploading && <p role="status" className="text-sm text-[#1A2E4C]">Uploading image...</p>}
          <label className="block text-xs font-bold">Image alt text<input value={form.image_alt} onChange={(event) => setForm({ ...form, image_alt: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label>
          <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold">Sort order<input type="number" min="0" value={form.sort_order} onChange={(event) => setForm({ ...form, sort_order: Number(event.target.value) })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label><label className="flex items-end gap-2 pb-3 text-sm"><input type="checkbox" checked={form.is_published} onChange={(event) => setForm({ ...form, is_published: event.target.checked })} />Published</label></div>
          {error && <p role="alert" className="text-sm text-[#A8432A]">{error}</p>}
          <div className="flex gap-3 border-t border-[#1F1B18]/10 pt-5"><button type="submit" disabled={saving} className="min-h-11 rounded-sm bg-[#1A2E4C] px-5 text-sm font-bold text-white disabled:opacity-50">{saving ? 'Saving...' : 'Save programme'}</button><button type="button" onClick={onClose} className="min-h-11 px-3 text-sm font-bold underline underline-offset-4">Cancel</button></div>
        </div>
      </form>
    </div>
  );
}

function GalleryManager() {
  const [rows, setRows] = useState<any[]>([]);
  const [editing, setEditing] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase.from('gallery_items').select('*').order('sort_order').order('title');
    if (error) setError(error.message); else setRows(data ?? []);
    setLoading(false);
  };
  useEffect(() => { void load(); }, []);

  const remove = async (row: any) => {
    if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`) || !supabase) return;
    const { error } = await supabase.from('gallery_items').delete().eq('id', row.id);
    if (error) setError(error.message); else void load();
  };

  return (
    <div>
      <div className="mb-5 flex justify-end"><button type="button" onClick={() => setEditing({})} className="flex min-h-10 items-center gap-2 rounded-sm bg-[#A8432A] px-4 text-sm font-bold text-white"><Plus className="h-4 w-4" />Add gallery item</button></div>
      {error && <p role="alert" className="mb-4 text-sm text-[#A8432A]">{error}</p>}
      {loading ? <p role="status" className="text-sm text-[#1F1B18]/65">Loading gallery...</p> : (
        <div className="overflow-x-auto rounded-sm border border-[#1F1B18]/10 bg-[#FAF7F0]">
          <table className="w-full min-w-[760px] text-left text-sm"><thead className="border-b border-[#1F1B18]/10 text-xs uppercase text-[#1F1B18]/55"><tr><th className="p-4">Item</th><th className="p-4">Category</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr></thead>
            <tbody>{rows.map((row) => <tr key={row.id} className="border-b border-[#1F1B18]/8 last:border-0"><td className="p-4"><p className="font-bold">{row.title}</p><p className="mt-1 text-xs text-[#1F1B18]/55">{row.medium}</p></td><td className="p-4">{row.category}</td><td className="p-4"><span className="rounded-sm bg-[#E9DFCB] px-2 py-1 text-xs font-bold">{row.is_published ? 'Published' : 'Unpublished'}{row.is_featured ? ' · Featured' : ''}</span></td><td className="p-4"><div className="flex gap-3"><button type="button" onClick={() => setEditing(row)} className="font-bold underline underline-offset-4">Edit</button><button type="button" onClick={() => void remove(row)} className="text-[#A8432A]" aria-label={`Delete ${row.title}`}><Trash2 className="h-4 w-4" /></button></div></td></tr>)}</tbody>
          </table>
        </div>
      )}
      {editing && <GalleryEditor row={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); void load(); }} />}
    </div>
  );
}

function GalleryEditor({ row, onClose, onSaved }: { row: any; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ title: row.title ?? '', category: row.category ?? GALLERY_CATEGORIES[0], medium: row.medium ?? '', caption: row.caption ?? '', image: row.image ?? '', image_alt: row.image_alt ?? '', aspect: row.aspect ?? 'wide', sort_order: row.sort_order ?? 0, is_published: row.is_published ?? true, is_featured: row.is_featured ?? false });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(row.image ? (supabase ? supabase.storage.from('gallery-images').getPublicUrl(row.image).data.publicUrl : '') : '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault(); if (!supabase) return;
    setSaving(true); setError(null); let image = form.image;
    try {
      if (file) {
        if (!/^image\/(jpeg|png|webp|avif|gif|svg\+xml)$/.test(file.type)) throw new Error('Choose a JPG, PNG, WebP, AVIF, GIF, or SVG image.');
        if (file.size > 10 * 1024 * 1024) throw new Error('Image files must be 10 MB or smaller.');
        setUploading(true);
        const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
        const { error } = await supabase.storage.from('gallery-images').upload(path, file, { upsert: false, contentType: file.type });
        if (error) throw error;
        image = path;
      }
      if (!form.title.trim() || !form.medium.trim() || !form.caption.trim() || !form.image_alt.trim() || !image) throw new Error('Title, medium, caption, alt text, and an image are required.');
      const payload = { ...form, title: form.title.trim(), medium: form.medium.trim(), caption: form.caption.trim(), image, image_alt: form.image_alt.trim(), sort_order: Number(form.sort_order) };
      const result = row.id ? await supabase.from('gallery_items').update(payload).eq('id', row.id) : await supabase.from('gallery_items').insert(payload);
      if (result.error) throw result.error;
      onSaved();
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Could not save gallery item.'); }
    finally { setUploading(false); setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-[#1F1B18]/35">
      <form onSubmit={submit} className="h-full w-full max-w-xl overflow-y-auto bg-[#FAF7F0] p-5 shadow-xl sm:p-7">
        <div className="flex items-center justify-between"><h2 className="font-serif text-2xl font-semibold">{row.id ? 'Edit gallery item' : 'New gallery item'}</h2><button type="button" onClick={onClose} aria-label="Close"><X className="h-5 w-5" /></button></div>
        <div className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold">Title<input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label><label className="text-xs font-bold">Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm">{GALLERY_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label></div>
          <label className="block text-xs font-bold">Medium<input value={form.medium} onChange={(event) => setForm({ ...form, medium: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label>
          <label className="block text-xs font-bold">Caption<textarea value={form.caption} onChange={(event) => setForm({ ...form, caption: event.target.value })} rows={3} className="mt-2 w-full rounded-sm border border-[#1F1B18]/20 px-3 py-2 text-sm" /></label>
          <label className="block text-xs font-bold">Image alt text<input value={form.image_alt} onChange={(event) => setForm({ ...form, image_alt: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label>
          {preview && <img src={preview} alt="Gallery preview" className="h-48 w-full rounded-sm object-cover" />}
          <label className="block text-xs font-bold">Replace image<input type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml" onChange={(event) => { const next = event.target.files?.[0] ?? null; setFile(next); if (next) setPreview(URL.createObjectURL(next)); }} className="mt-2 block w-full text-sm" /></label>
          {uploading && <p role="status" className="text-sm text-[#1A2E4C]">Uploading image...</p>}
          <div className="grid gap-4 sm:grid-cols-3"><label className="text-xs font-bold">Aspect<select value={form.aspect} onChange={(event) => setForm({ ...form, aspect: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm"><option value="wide">Wide</option><option value="square">Square</option><option value="tall">Tall</option></select></label><label className="text-xs font-bold">Sort order<input type="number" min="0" value={form.sort_order} onChange={(event) => setForm({ ...form, sort_order: Number(event.target.value) })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label></div>
          <div className="flex flex-wrap gap-5"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_published} onChange={(event) => setForm({ ...form, is_published: event.target.checked })} />Published</label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_featured} onChange={(event) => setForm({ ...form, is_featured: event.target.checked })} />Featured</label></div>
          {error && <p role="alert" className="text-sm text-[#A8432A]">{error}</p>}
          <div className="flex gap-3 border-t border-[#1F1B18]/10 pt-5"><button type="submit" disabled={saving} className="min-h-11 rounded-sm bg-[#1A2E4C] px-5 text-sm font-bold text-white disabled:opacity-50">{saving ? 'Saving...' : 'Save item'}</button><button type="button" onClick={onClose} className="min-h-11 px-3 text-sm font-bold underline underline-offset-4">Cancel</button></div>
        </div>
      </form>
    </div>
  );
}

function NewsEventsManager({ itemType }: { itemType: 'news' | 'event' }) {
  const [rows, setRows] = useState<any[]>([]);
  const [editing, setEditing] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => { if (!supabase) return; setLoading(true); const { data, error } = await supabase.from('news_events').select('*').eq('item_type', itemType).order('updated_at', { ascending: false }); if (error) setError(error.message); else setRows(data ?? []); setLoading(false); };
  useEffect(() => { void load(); }, [itemType]);
  const remove = async (row: any) => { if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`) || !supabase) return; const { error } = await supabase.from('news_events').delete().eq('id', row.id); if (error) setError(error.message); else void load(); };

  return <div><div className="mb-5 flex justify-end"><button type="button" onClick={() => setEditing({ item_type: itemType })} className="flex min-h-10 items-center gap-2 rounded-sm bg-[#A8432A] px-4 text-sm font-bold text-white"><Plus className="h-4 w-4" />Add {itemType}</button></div>{error && <p role="alert" className="mb-4 text-sm text-[#A8432A]">{error}</p>} {loading ? <p role="status" className="text-sm text-[#1F1B18]/65">Loading {itemType} records...</p> : <div className="overflow-x-auto rounded-sm border border-[#1F1B18]/10 bg-[#FAF7F0]"><table className="w-full min-w-[700px] text-left text-sm"><thead className="border-b text-xs uppercase text-[#1F1B18]/55"><tr><th className="p-4">Title</th><th className="p-4">Status</th>{itemType === 'event' && <th className="p-4">Date</th>}<th className="p-4">Actions</th></tr></thead><tbody>{rows.map((row) => <tr key={row.id} className="border-b border-[#1F1B18]/8"><td className="p-4 font-bold">{row.title}</td><td className="p-4"><span className="rounded-sm bg-[#E9DFCB] px-2 py-1 text-xs font-bold">{row.status}</span></td>{itemType === 'event' && <td className="p-4">{row.event_starts_at ? new Date(row.event_starts_at).toLocaleString() : 'No date'}</td>}<td className="p-4"><div className="flex gap-3"><button type="button" onClick={() => setEditing(row)} className="font-bold underline underline-offset-4">Edit</button><button type="button" onClick={() => void remove(row)} className="text-[#A8432A]" aria-label={`Delete ${row.title}`}><Trash2 className="h-4 w-4" /></button></div></td></tr>)}</tbody></table></div>}{editing && <NewsEventEditor row={editing} itemType={itemType} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); void load(); }} />}</div>;
}

function NewsEventEditor({ row, itemType, onClose, onSaved }: { row: any; itemType: 'news' | 'event'; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ slug: row.slug ?? '', title: row.title ?? '', category: row.category ?? NEWS_CATEGORIES[0], summary: row.summary ?? '', body: (row.body ?? []).join('\n\n'), image: row.image ?? '', image_alt: row.image_alt ?? '', status: row.status ?? 'draft', event_starts_at: row.event_starts_at ? row.event_starts_at.slice(0, 16) : '', event_ends_at: row.event_ends_at ? row.event_ends_at.slice(0, 16) : '', event_location: row.event_location ?? '', registration_url: row.registration_url ?? '' });
  const [file, setFile] = useState<File | null>(null); const [preview, setPreview] = useState(row.image && supabase ? supabase.storage.from('event-news-images').getPublicUrl(row.image).data.publicUrl : ''); const [saving, setSaving] = useState(false); const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent) => { event.preventDefault(); if (!supabase) return; setSaving(true); setError(null); try { let image = form.image; if (file) { if (!/^image\/(jpeg|png|webp|avif|gif|svg\+xml)$/.test(file.type)) throw new Error('Choose a valid image file.'); if (file.size > 10 * 1024 * 1024) throw new Error('Image files must be 10 MB or smaller.'); const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`; const { error } = await supabase.storage.from('event-news-images').upload(path, file, { upsert: false, contentType: file.type }); if (error) throw error; image = path; } if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug) || form.title.trim().length < 1 || form.summary.trim().length < 1) throw new Error('Use a valid lowercase slug and add a title and summary.'); if (itemType === 'event' && !form.event_starts_at) throw new Error('Events require a start date and time.'); if (itemType === 'event' && form.event_ends_at && form.event_ends_at < form.event_starts_at) throw new Error('The event end date cannot be before the start date.'); const publishedAt = form.status === 'published' ? (row.published_at ?? new Date().toISOString()) : null; const payload: any = { item_type: itemType, slug: form.slug, title: form.title.trim(), category: form.category, summary: form.summary.trim(), body: form.body.split(/\n\n+/).map((paragraph: string) => paragraph.trim()).filter(Boolean), image: image || null, image_alt: form.image_alt.trim() || null, status: form.status, published_at: publishedAt, event_starts_at: itemType === 'event' ? new Date(form.event_starts_at).toISOString() : null, event_ends_at: itemType === 'event' && form.event_ends_at ? new Date(form.event_ends_at).toISOString() : null, event_location: itemType === 'event' ? form.event_location.trim() || null : null, registration_url: itemType === 'event' ? form.registration_url.trim() || null : null }; const result = row.id ? await supabase.from('news_events').update(payload).eq('id', row.id) : await supabase.from('news_events').insert(payload); if (result.error) throw result.error; onSaved(); } catch (caught) { setError(caught instanceof Error ? caught.message : 'Could not save record.'); } finally { setSaving(false); } };

  return <div className="fixed inset-0 z-[80] flex justify-end bg-[#1F1B18]/35"><form onSubmit={submit} className="h-full w-full max-w-xl overflow-y-auto bg-[#FAF7F0] p-5 shadow-xl sm:p-7"><div className="flex items-center justify-between"><h2 className="font-serif text-2xl font-semibold">{row.id ? `Edit ${itemType}` : `New ${itemType}`}</h2><button type="button" onClick={onClose} aria-label="Close"><X className="h-5 w-5" /></button></div><div className="mt-6 space-y-4"><div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold">Title<input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label><label className="text-xs font-bold">Slug<input value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label></div><label className="block text-xs font-bold">Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm">{NEWS_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label><label className="block text-xs font-bold">Summary<textarea rows={3} value={form.summary} onChange={(event) => setForm({ ...form, summary: event.target.value })} className="mt-2 w-full rounded-sm border border-[#1F1B18]/20 px-3 py-2 text-sm" /></label><label className="block text-xs font-bold">Article content<textarea rows={10} value={form.body} onChange={(event) => setForm({ ...form, body: event.target.value })} className="mt-2 w-full rounded-sm border border-[#1F1B18]/20 px-3 py-2 text-sm" /><span className="mt-1 block font-normal text-[#1F1B18]/55">Separate paragraphs with a blank line.</span></label>{itemType === 'event' && <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold">Starts<input type="datetime-local" value={form.event_starts_at} onChange={(event) => setForm({ ...form, event_starts_at: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label><label className="text-xs font-bold">Ends<input type="datetime-local" value={form.event_ends_at} onChange={(event) => setForm({ ...form, event_ends_at: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label><label className="text-xs font-bold">Venue or location<input value={form.event_location} onChange={(event) => setForm({ ...form, event_location: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label><label className="text-xs font-bold">Registration URL<input type="url" value={form.registration_url} onChange={(event) => setForm({ ...form, registration_url: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label></div>}{preview && <img src={preview} alt="Content preview" className="h-48 w-full rounded-sm object-cover" />}<label className="block text-xs font-bold">Cover image<input type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml" onChange={(event) => { const next = event.target.files?.[0] ?? null; setFile(next); if (next) setPreview(URL.createObjectURL(next)); }} className="mt-2 block w-full text-sm" /></label><label className="block text-xs font-bold">Image alt text<input value={form.image_alt} onChange={(event) => setForm({ ...form, image_alt: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm" /></label><label className="block text-xs font-bold">Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm"><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>{error && <p role="alert" className="text-sm text-[#A8432A]">{error}</p>}<div className="flex gap-3 border-t border-[#1F1B18]/10 pt-5"><button type="submit" disabled={saving} className="min-h-11 rounded-sm bg-[#1A2E4C] px-5 text-sm font-bold text-white disabled:opacity-50">{saving ? 'Saving...' : 'Save record'}</button><button type="button" onClick={onClose} className="min-h-11 px-3 text-sm font-bold underline underline-offset-4">Cancel</button></div></div></form></div>;
}

function EnquiriesManager() {
  const [rows, setRows] = useState<any[]>([]); const [filter, setFilter] = useState('all'); const [selected, setSelected] = useState<any | null>(null); const [error, setError] = useState<string | null>(null); const [loading, setLoading] = useState(true);
  const load = async () => { if (!supabase) return; setLoading(true); let query = supabase.from('contact_enquiries').select('*').order('created_at', { ascending: false }); if (filter !== 'all') query = query.eq('status', filter); const { data, error } = await query; if (error) setError(error.message); else setRows(data ?? []); setLoading(false); };
  useEffect(() => { void load(); }, [filter]);
  const update = async (id: string, patch: Record<string, unknown>) => { if (!supabase) return; const { error } = await supabase.from('contact_enquiries').update(patch).eq('id', id); if (error) setError(error.message); else { void load(); setSelected((current: any) => current ? { ...current, ...patch } : current); } };
  const statusLabels: Record<string, string> = { new: 'New', in_progress: 'In progress', responded: 'Responded', closed: 'Closed' };
  return <div><div className="mb-5 flex items-center gap-2"><label className="text-xs font-bold">Filter<select value={filter} onChange={(event) => setFilter(event.target.value)} className="ml-2 h-10 rounded-sm border border-[#1F1B18]/20 bg-[#FAF7F0] px-3 text-sm"><option value="all">All enquiries</option>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label></div>{error && <p role="alert" className="mb-4 text-sm text-[#A8432A]">{error}</p>}{loading ? <p role="status" className="text-sm text-[#1F1B18]/65">Loading enquiries...</p> : <div className="overflow-x-auto rounded-sm border border-[#1F1B18]/10 bg-[#FAF7F0]"><table className="w-full min-w-[760px] text-left text-sm"><thead className="border-b text-xs uppercase text-[#1F1B18]/55"><tr><th className="p-4">Sender</th><th className="p-4">Type</th><th className="p-4">Submitted</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr></thead><tbody>{rows.map((row) => <tr key={row.id} className="border-b border-[#1F1B18]/8"><td className="p-4"><p className="font-bold">{row.full_name}</p><p className="text-xs text-[#1F1B18]/55">{row.email}</p></td><td className="p-4">{row.category}</td><td className="p-4">{new Date(row.created_at).toLocaleString()}</td><td className="p-4">{statusLabels[row.status] ?? row.status}</td><td className="p-4"><button type="button" onClick={() => setSelected(row)} className="font-bold underline underline-offset-4">View</button></td></tr>)}</tbody></table></div>}{selected && <div className="fixed inset-0 z-[80] flex justify-end bg-[#1F1B18]/35"><article className="h-full w-full max-w-xl overflow-y-auto bg-[#FAF7F0] p-5 sm:p-7"><div className="flex items-center justify-between"><h2 className="font-serif text-2xl font-semibold">Enquiry from {selected.full_name}</h2><button type="button" onClick={() => setSelected(null)} aria-label="Close"><X className="h-5 w-5" /></button></div><dl className="mt-6 grid gap-4 text-sm"><div><dt className="text-xs font-bold text-[#1F1B18]/55">Email</dt><dd className="mt-1">{selected.email}</dd></div>{selected.phone && <div><dt className="text-xs font-bold text-[#1F1B18]/55">Phone</dt><dd className="mt-1">{selected.phone}</dd></div>}<div><dt className="text-xs font-bold text-[#1F1B18]/55">Enquiry type</dt><dd className="mt-1">{selected.category}</dd></div>{selected.programme_slug && <div><dt className="text-xs font-bold text-[#1F1B18]/55">Programme</dt><dd className="mt-1">{selected.programme_slug}</dd></div>}<div><dt className="text-xs font-bold text-[#1F1B18]/55">Submitted</dt><dd className="mt-1">{new Date(selected.created_at).toLocaleString()}</dd></div></dl><div className="mt-6 border-y border-[#1F1B18]/10 py-5"><p className="whitespace-pre-wrap text-sm leading-relaxed">{selected.message}</p></div><div className="mt-6 grid gap-4"><label className="text-xs font-bold">Status<select value={selected.status} onChange={(event) => void update(selected.id, { status: event.target.value })} className="mt-2 h-11 w-full rounded-sm border border-[#1F1B18]/20 px-3 text-sm">{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label className="text-xs font-bold">Admin note<textarea defaultValue={selected.admin_note ?? ''} onBlur={(event) => void update(selected.id, { admin_note: event.target.value || null })} rows={5} className="mt-2 w-full rounded-sm border border-[#1F1B18]/20 px-3 py-2 text-sm" /></label></div></article></div>}</div>;
}
