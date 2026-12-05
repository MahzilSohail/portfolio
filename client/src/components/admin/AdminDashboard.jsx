'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FolderGit2,
  Cpu,
  Briefcase,
  BookOpen,
  Mail,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  Eye,
  EyeOff,
  Upload,
  Check,
  Activity
} from 'lucide-react';

export default function AdminDashboard({ adminUser }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Data states
  const [overview, setOverview] = useState({ stats: {}, recentActivity: [] });
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [courses, setCourses] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [educationList, setEducationList] = useState([]);
  const [posts, setPosts] = useState([]);
  const [messages, setMessages] = useState([]);

  const notify = (msg) => {
    setErrorMsg('');
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3500);
  };

  const notifyError = (msg) => {
    setStatusMsg('');
    setErrorMsg(msg);
  };

  const loadAll = useCallback(async () => {
    try {
      const [ovRes, prRes, skRes, exRes, edRes, blRes, msRes] = await Promise.all([
        fetch('/api/admin/overview'),
        fetch('/api/projects?all=1'),
        fetch('/api/skills?all=1'),
        fetch('/api/experience?all=1'),
        fetch('/api/education?all=1'),
        fetch('/api/blog?all=1'),
        fetch('/api/messages')
      ]);

      if (ovRes.ok) setOverview(await ovRes.json());
      if (prRes.ok) setProjects((await prRes.json()).projects || []);
      if (skRes.ok) {
        const skData = await skRes.json();
        setSkills(skData.skills || []);
        setCourses(skData.courseItems || []);
      }
      if (exRes.ok) setExperiences((await exRes.json()).experiences || []);
      if (edRes.ok) setEducationList((await edRes.json()).education || []);
      if (blRes.ok) setPosts((await blRes.json()).posts || []);
      if (msRes.ok) setMessages((await msRes.json()).messages || []);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'skills', label: 'Skills & Courses', icon: Cpu },
    { id: 'experience', label: 'Experience & Edu', icon: Briefcase },
    { id: 'blog', label: 'Blog Posts', icon: BookOpen },
    { id: 'messages', label: `Messages (${overview.stats?.unreadMessages || 0})`, icon: Mail }
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold text-white">Portfolio Admin CMS</h1>
            <p className="text-xs text-slate-400">Signed in as {adminUser.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 text-xs text-slate-200 hover:border-cyan-400/50 transition"
            >
              <span>View Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-300 hover:bg-red-500/20 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        <nav className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg'
                    : 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:border-cyan-500/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {statusMsg && (
          <div className="mb-6 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
            {statusMsg}
          </div>
        )}
        {errorMsg && (
          <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            {errorMsg}
          </div>
        )}

        {activeTab === 'overview' && (
          <OverviewPanel overview={overview} notify={notify} notifyError={notifyError} />
        )}
        {activeTab === 'projects' && (
          <ProjectsPanel projects={projects} reload={loadAll} notify={notify} notifyError={notifyError} />
        )}
        {activeTab === 'skills' && (
          <SkillsPanel skills={skills} courses={courses} reload={loadAll} notify={notify} notifyError={notifyError} />
        )}
        {activeTab === 'experience' && (
          <ExperiencePanel
            experiences={experiences}
            educationList={educationList}
            reload={loadAll}
            notify={notify}
            notifyError={notifyError}
          />
        )}
        {activeTab === 'blog' && (
          <BlogPanel posts={posts} reload={loadAll} notify={notify} notifyError={notifyError} />
        )}
        {activeTab === 'messages' && (
          <MessagesPanel messages={messages} reload={loadAll} notify={notify} notifyError={notifyError} />
        )}
      </div>
    </div>
  );
}

function OverviewPanel({ overview, notify, notifyError }) {
  const { stats = {}, recentActivity = [] } = overview;
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setSavingPassword(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update password.');
      setCurrentPassword('');
      setNewPassword('');
      notify('Admin password updated successfully.');
    } catch (err) {
      notifyError(err.message);
    } finally {
      setSavingPassword(false);
    }
  };

  const cards = [
    { label: 'Total Projects', value: stats.totalProjects ?? 0, sub: `${stats.publishedProjects ?? 0} published` },
    { label: 'Skills', value: stats.totalSkills ?? 0, sub: 'Across 4 categories' },
    { label: 'Experience & Edu', value: (stats.totalExperiences ?? 0) + (stats.totalEducation ?? 0), sub: 'Timeline entries' },
    { label: 'Messages', value: stats.totalMessages ?? 0, sub: `${stats.unreadMessages ?? 0} unread` },
    { label: 'Blog Posts', value: stats.totalPosts ?? 0, sub: 'Markdown articles' }
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((c, idx) => (
          <div key={idx} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/70">
            <p className="text-xs text-slate-400 uppercase tracking-wider">{c.label}</p>
            <p className="text-3xl font-bold text-white mt-2">{c.value}</p>
            <p className="text-xs text-cyan-400 mt-1">{c.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl border border-slate-800 bg-slate-900/70">
          <h2 className="text-base font-semibold text-white flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span>Recent Activity</span>
          </h2>
          {recentActivity.length === 0 ? (
            <p className="text-sm text-slate-400">No activity recorded yet.</p>
          ) : (
            <ul className="divide-y divide-slate-800">
              {recentActivity.map((log) => (
                <li key={log.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 text-xs font-mono mr-2">
                      {log.action}
                    </span>
                    <span className="text-slate-200">{log.details}</span>
                  </div>
                  <span className="text-xs text-slate-500">{new Date(log.created_at).toLocaleString()}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form onSubmit={handlePasswordChange} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/70 space-y-3 h-fit">
          <h2 className="text-base font-semibold text-white">Change Admin Password</h2>
          <p className="text-xs text-slate-400">Update your owner CMS login password.</p>
          <input
            type="password"
            required
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
          />
          <input
            type="password"
            required
            minLength={8}
            placeholder="New Password (min 8 chars)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
          />
          <button
            type="submit"
            disabled={savingPassword}
            className="w-full py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-50"
          >
            {savingPassword ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}

function ProjectsPanel({ projects, reload, notify, notifyError }) {
  const emptyForm = {
    id: '',
    title: '',
    category: 'web',
    tag: 'Full-Stack Web',
    github: '',
    liveDemo: '',
    image: '',
    shortDesc: '',
    tech: '',
    description: '',
    role: '',
    outcomes: '',
    challenges: '',
    published: true
  };

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setForm((prev) => ({ ...prev, image: data.url }));
      notify('Image uploaded successfully.');
    } catch (err) {
      notifyError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/projects/${editingId}` : '/api/projects';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      notify(editingId ? 'Project updated.' : 'Project created.');
      setForm(emptyForm);
      setEditingId(null);
      reload();
    } catch (err) {
      notifyError(err.message);
    }
  };

  const togglePublish = async (p) => {
    const res = await fetch(`/api/projects/${p.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !p.published })
    });
    if (res.ok) {
      notify(`Project "${p.title}" ${p.published ? 'unpublished' : 'published'}.`);
      reload();
    }
  };

  const handleDelete = async (p) => {
    if (!confirm(`Delete project "${p.title}"?`)) return;
    const res = await fetch(`/api/projects/${p.id}`, { method: 'DELETE' });
    if (res.ok) {
      notify(`Deleted "${p.title}".`);
      reload();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/70 space-y-3 h-fit">
        <h2 className="text-base font-semibold text-white mb-2">
          {editingId ? 'Edit Project' : 'Add New Project'}
        </h2>
        <input
          type="text"
          required
          placeholder="Project Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
        />
        <div className="grid grid-cols-2 gap-2">
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
          >
            <option value="web">Web</option>
            <option value="mobile">Mobile</option>
            <option value="ai-other">AI / Systems</option>
          </select>
          <input
            type="text"
            placeholder="Tag (e.g. Web Development)"
            value={form.tag}
            onChange={(e) => setForm({ ...form, tag: e.target.value })}
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
          />
        </div>
        <input
          type="text"
          required
          placeholder="Short Description"
          value={form.shortDesc}
          onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
        />
        <input
          type="text"
          placeholder="Tech Stack (comma separated)"
          value={form.tech}
          onChange={(e) => setForm({ ...form, tech: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
        />
        <input
          type="url"
          placeholder="GitHub URL"
          value={form.github}
          onChange={(e) => setForm({ ...form, github: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
        />
        <input
          type="url"
          placeholder="Live Demo URL (optional)"
          value={form.liveDemo}
          onChange={(e) => setForm({ ...form, liveDemo: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
        />
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Cover Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
          />
          <label className="cursor-pointer inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-cyan-300 hover:bg-slate-700">
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? '...' : 'Upload'}</span>
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>
        </div>
        <textarea
          rows={3}
          placeholder="Full Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
        />
        <textarea
          rows={2}
          placeholder="Challenges Solved"
          value={form.challenges}
          onChange={(e) => setForm({ ...form, challenges: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
        />
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })}
          />
          <span>Published on public portfolio</span>
        </label>
        <div className="flex gap-2">
          <button type="submit" className="flex-1 py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400">
            {editingId ? 'Update Project' : 'Create Project'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="px-3 py-2 rounded-lg border border-slate-700 text-xs text-slate-300"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="lg:col-span-2 space-y-3">
        {projects.map((p) => (
          <div key={p.id} className="p-4 rounded-2xl border border-slate-800 bg-slate-900/70 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-white">{p.title}</h3>
                <span className={`px-2 py-0.5 rounded text-xs ${p.published ? 'bg-emerald-500/10 text-emerald-300' : 'bg-amber-500/10 text-amber-300'}`}>
                  {p.published ? 'Published' : 'Draft'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{p.shortDesc}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => togglePublish(p)}
                title={p.published ? 'Unpublish' : 'Publish'}
                className="p-2 rounded-lg border border-slate-700 text-slate-300 hover:text-cyan-300"
              >
                {p.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button
                onClick={() => {
                  setEditingId(p.id);
                  setForm({
                    ...p,
                    tech: p.tech.join(', ')
                  });
                }}
                title="Edit"
                className="p-2 rounded-lg border border-slate-700 text-slate-300 hover:text-cyan-300"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(p)}
                title="Delete"
                className="p-2 rounded-lg border border-red-500/30 text-red-300 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillsPanel({ skills, courses, reload, notify, notifyError }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('languages');
  const [percentage, setPercentage] = useState('80%');
  const [courseName, setCourseName] = useState('');

  const addSkill = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, category, percentage })
    });
    if (res.ok) {
      setName('');
      notify('Skill added.');
      reload();
    } else {
      notifyError('Failed to add skill.');
    }
  };

  const addCourse = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemType: 'course', name: courseName })
    });
    if (res.ok) {
      setCourseName('');
      notify('Course added.');
      reload();
    } else {
      notifyError('Failed to add course.');
    }
  };

  const deleteSkill = async (id) => {
    const res = await fetch(`/api/skills/${id}`, { method: 'DELETE' });
    if (res.ok) {
      notify('Skill deleted.');
      reload();
    }
  };

  const deleteCourse = async (id) => {
    const res = await fetch(`/api/skills/${id}?type=course`, { method: 'DELETE' });
    if (res.ok) {
      notify('Course deleted.');
      reload();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <form onSubmit={addSkill} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/70 flex flex-wrap gap-2">
          <input
            type="text"
            required
            placeholder="Skill name (e.g. TypeScript)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 min-w-[140px] px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
          >
            <option value="languages">Languages</option>
            <option value="frameworks">Frameworks</option>
            <option value="databases">Databases</option>
            <option value="tools">Tools</option>
          </select>
          <input
            type="text"
            placeholder="85%"
            value={percentage}
            onChange={(e) => setPercentage(e.target.value)}
            className="w-20 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
          />
          <button type="submit" className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm">
            <Plus className="w-4 h-4 inline" /> Add
          </button>
        </form>

        <div className="space-y-2">
          {skills.map((s) => (
            <div key={s.id} className="p-3 rounded-xl border border-slate-800 bg-slate-900/70 flex items-center justify-between text-sm">
              <div>
                <span className="font-medium text-white">{s.name}</span>
                <span className="ml-2 text-xs text-cyan-400">({s.category} · {s.percentage})</span>
              </div>
              <button onClick={() => deleteSkill(s.id)} className="text-red-400 hover:text-red-300">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <form onSubmit={addCourse} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/70 flex gap-2">
          <input
            type="text"
            required
            placeholder="Academic course name"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"
          />
          <button type="submit" className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm">
            Add Course
          </button>
        </form>
        <div className="space-y-2">
          {courses.map((c) => (
            <div key={c.id} className="p-3 rounded-xl border border-slate-800 bg-slate-900/70 flex items-center justify-between text-sm">
              <span className="text-white">{c.name}</span>
              <button onClick={() => deleteCourse(c.id)} className="text-red-400 hover:text-red-300">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExperiencePanel({ experiences, educationList, reload, notify, notifyError }) {
  const [expForm, setExpForm] = useState({ role: '', company: '', type: 'Internship', date: '', certificateLink: '', bullets: '' });
  const [eduForm, setEduForm] = useState({ date: '', title: '', institution: '', score: '', details: '' });

  const addExp = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/experience', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expForm)
    });
    if (res.ok) {
      setExpForm({ role: '', company: '', type: 'Internship', date: '', certificateLink: '', bullets: '' });
      notify('Experience added.');
      reload();
    } else {
      notifyError('Failed to add experience.');
    }
  };

  const addEdu = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/education', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(eduForm)
    });
    if (res.ok) {
      setEduForm({ date: '', title: '', institution: '', score: '', details: '' });
      notify('Education entry added.');
      reload();
    } else {
      notifyError('Failed to add education.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <form onSubmit={addExp} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/70 space-y-2.5">
          <h3 className="text-sm font-semibold text-white">Add Experience</h3>
          <input type="text" required placeholder="Role" value={expForm.role} onChange={(e) => setExpForm({ ...expForm, role: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
          <div className="grid grid-cols-2 gap-2">
            <input type="text" required placeholder="Company" value={expForm.company} onChange={(e) => setExpForm({ ...expForm, company: e.target.value })} className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
            <input type="text" required placeholder="Date (e.g. 2026)" value={expForm.date} onChange={(e) => setExpForm({ ...expForm, date: e.target.value })} className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
          </div>
          <textarea rows={2} placeholder="Bullet points (one per line)" value={expForm.bullets} onChange={(e) => setExpForm({ ...expForm, bullets: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
          <button type="submit" className="w-full py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm">Add Experience</button>
        </form>
        {experiences.map((exp) => (
          <div key={exp.id} className="p-4 rounded-xl border border-slate-800 bg-slate-900/70 flex justify-between items-center">
            <div>
              <p className="font-semibold text-white text-sm">{exp.role} · {exp.company}</p>
              <p className="text-xs text-slate-400">{exp.date}</p>
            </div>
            <button
              onClick={async () => {
                await fetch(`/api/experience/${exp.id}`, { method: 'DELETE' });
                notify('Experience deleted.');
                reload();
              }}
              className="text-red-400 hover:text-red-300"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <form onSubmit={addEdu} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/70 space-y-2.5">
          <h3 className="text-sm font-semibold text-white">Add Education</h3>
          <input type="text" required placeholder="Degree / Title" value={eduForm.title} onChange={(e) => setEduForm({ ...eduForm, title: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
          <div className="grid grid-cols-2 gap-2">
            <input type="text" required placeholder="Institution" value={eduForm.institution} onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })} className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
            <input type="text" required placeholder="Date (e.g. 2023 - 2027)" value={eduForm.date} onChange={(e) => setEduForm({ ...eduForm, date: e.target.value })} className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
          </div>
          <input type="text" placeholder="Score / CGPA" value={eduForm.score} onChange={(e) => setEduForm({ ...eduForm, score: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
          <button type="submit" className="w-full py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm">Add Education</button>
        </form>
        {educationList.map((edu) => (
          <div key={edu.id} className="p-4 rounded-xl border border-slate-800 bg-slate-900/70 flex justify-between items-center">
            <div>
              <p className="font-semibold text-white text-sm">{edu.title}</p>
              <p className="text-xs text-slate-400">{edu.institution} ({edu.date})</p>
            </div>
            <button
              onClick={async () => {
                await fetch(`/api/education/${edu.id}`, { method: 'DELETE' });
                notify('Education deleted.');
                reload();
              }}
              className="text-red-400 hover:text-red-300"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlogPanel({ posts, reload, notify, notifyError }) {
  const [form, setForm] = useState({ title: '', excerpt: '', tags: '', content: '', published: true });

  const handleCreate = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/blog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (!res.ok) {
      notifyError(data.error || 'Failed to publish post.');
      return;
    }
    setForm({ title: '', excerpt: '', tags: '', content: '', published: true });
    notify('Blog post saved.');
    reload();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <form onSubmit={handleCreate} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/70 space-y-3 h-fit">
        <h2 className="text-base font-semibold text-white">Write Markdown Blog Post</h2>
        <input type="text" required placeholder="Post Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
        <input type="text" required placeholder="Short Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
        <input type="text" placeholder="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white" />
        <textarea rows={6} required placeholder="# Markdown Content..." value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white font-mono" />
        <button type="submit" className="w-full py-2.5 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm">Publish Post</button>
      </form>

      <div className="space-y-3">
        {posts.map((post) => (
          <div key={post.id} className="p-4 rounded-xl border border-slate-800 bg-slate-900/70 flex justify-between items-start gap-4">
            <div>
              <Link href={`/blog/${post.slug}`} className="font-semibold text-white hover:text-cyan-400">
                {post.title}
              </Link>
              <p className="text-xs text-slate-400 mt-1">{post.excerpt}</p>
            </div>
            <button
              onClick={async () => {
                await fetch(`/api/blog/${post.slug}`, { method: 'DELETE' });
                notify('Blog post deleted.');
                reload();
              }}
              className="text-red-400 hover:text-red-300"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function MessagesPanel({ messages, reload, notify }) {
  const toggleRead = async (m) => {
    const res = await fetch(`/api/messages/${m.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isRead: !m.isRead })
    });
    if (res.ok) reload();
  };

  const deleteMsg = async (m) => {
    const res = await fetch(`/api/messages/${m.id}`, { method: 'DELETE' });
    if (res.ok) {
      notify('Message deleted.');
      reload();
    }
  };

  return (
    <div className="space-y-4">
      {messages.length === 0 ? (
        <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/70 text-center text-slate-400">
          No contact messages received yet.
        </div>
      ) : (
        messages.map((m) => (
          <div
            key={m.id}
            className={`p-5 rounded-2xl border ${
              m.isRead ? 'border-slate-800 bg-slate-900/50' : 'border-cyan-500/40 bg-slate-900/90'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
              <div>
                <h3 className="font-semibold text-white">{m.subject}</h3>
                <p className="text-xs text-cyan-400">
                  {m.name} ({m.email}) · {new Date(m.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleRead(m)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-700 text-xs text-slate-300 hover:text-cyan-300"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{m.isRead ? 'Read' : 'Mark Read'}</span>
                </button>
                <button
                  onClick={() => deleteMsg(m)}
                  className="p-1.5 rounded-lg border border-red-500/30 text-red-300 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-300 whitespace-pre-wrap">{m.message}</p>
          </div>
        ))
      )}
    </div>
  );
}
