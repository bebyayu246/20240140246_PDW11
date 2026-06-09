import React, { useState, useEffect } from 'react';
import './App.css';

// SVG Icons for clean, zero-dependency visual presentation
const HomeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
);
const BookOpenIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
);
const GiftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7" rx="1"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
);
const EditIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
);
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
);
const CheckIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);
const SoundOnIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
);
const SoundOffIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/></svg>
);
const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
);
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
);

function App() {
  // --- Helper to Retrieve LocalStorage Values ---
  const getStoredValue = (key, defaultValue) => {
    const saved = localStorage.getItem(key);
    if (saved !== null) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return saved;
      }
    }
    return defaultValue;
  };

  // --- States ---
  const [profile, setProfile] = useState(() => getStoredValue('study_profile_v2', {
    nama: 'Beby ayu verananda',
    nim: '20240140246',
    kelas: 'Kelas D'
  }));

  const [starPoints, setStarPoints] = useState(() => getStoredValue('study_stars', 40));
  const [soundEnabled, setSoundEnabled] = useState(() => getStoredValue('study_sound', true));
  
  // Custom Themes: 'warm-light' or 'nordic-dark'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('study_theme') || 'warm-light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    return savedTheme;
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  // Tasks (Gamified To-Do List)
  const [tasks, setTasks] = useState(() => getStoredValue('study_tasks', [
    { id: 1, title: 'Menyelesaikan Laporan Praktikum 14 React', priority: 'tinggi', category: 'Kuliah', dueDate: '2026-06-12', completed: false, created: Date.now() },
    { id: 2, title: 'Merancang Layout CSS Minimalis Estetik', priority: 'sedang', category: 'Desain', dueDate: '2026-06-15', completed: false, created: Date.now() },
    { id: 3, title: 'Membaca Dokumentasi State dan Props', priority: 'rendah', category: 'Belajar', dueDate: '2026-06-10', completed: false, created: Date.now() }
  ]));

  // Notes (Quick Campus Notes)
  const [notes, setNotes] = useState(() => getStoredValue('study_notes', [
    { id: 1, title: 'Ide Projek Akhir', body: 'Membuat rancangan UI/UX bertema ramah lingkungan menggunakan CSS Glassmorphism.', date: '09 Jun 2026' },
    { id: 2, title: 'Rumus React State', body: 'const [state, setState] = useState(initialState);\nState bersifat reactive dan memicu re-render ketika diubah.', date: '09 Jun 2026' }
  ]));

  // Self-Rewards List
  const [rewards, setRewards] = useState(() => getStoredValue('study_rewards', [
    { id: 1, title: 'Beli Kopi Susu Gula Aren', cost: 25, icon: '☕' },
    { id: 2, title: 'Scroll Media Sosial (15 Menit)', cost: 30, icon: '📱' },
    { id: 3, title: 'Bermain Game Konsol (30 Menit)', cost: 50, icon: '🎮' },
    { id: 4, title: 'Makan Camilan Manis / Donat', cost: 20, icon: '🍩' },
    { id: 5, title: 'Tidur Siang / Rebahan (45 Menit)', cost: 35, icon: '😴' }
  ]));

  // Stats / Milestones Tracker
  const [completedCount, setCompletedCount] = useState(() => getStoredValue('study_completed_count', 0));

  // Modals & Floating UI States
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showMilestoneModal, setShowMilestoneModal] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [floatingTexts, setFloatingTexts] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Task Form Inputs
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCategory, setTaskCategory] = useState('Kuliah');
  const [taskPriority, setTaskPriority] = useState('sedang');
  const [taskDueDate, setTaskDueDate] = useState('');

  // Note Form Inputs
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');

  // Reward Form Inputs
  const [newRewardTitle, setNewRewardTitle] = useState('');
  const [newRewardCost, setNewRewardCost] = useState(25);
  const [newRewardIcon, setNewRewardIcon] = useState('☕');

  // Profile Form Inputs
  const [editNama, setEditNama] = useState(profile.nama);
  const [editNim, setEditNim] = useState(profile.nim);
  const [editKelas, setEditKelas] = useState(profile.kelas);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // --- Effects to sync with LocalStorage ---
  useEffect(() => { localStorage.setItem('study_profile_v2', JSON.stringify(profile)); }, [profile]);
  useEffect(() => { localStorage.setItem('study_stars', JSON.stringify(starPoints)); }, [starPoints]);
  useEffect(() => { localStorage.setItem('study_sound', JSON.stringify(soundEnabled)); }, [soundEnabled]);
  useEffect(() => { localStorage.setItem('study_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('study_notes', JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem('study_rewards', JSON.stringify(rewards)); }, [rewards]);
  useEffect(() => { localStorage.setItem('study_completed_count', JSON.stringify(completedCount)); }, [completedCount]);

  // Clock Timer
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Theme Toggler
  const handleThemeChange = (newTheme) => {
    playSound('click');
    setTheme(newTheme);
    localStorage.setItem('study_theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // --- Web Audio API Chime Synthesizer ---
  const playSound = (type) => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      const now = ctx.currentTime;
      
      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.exponentialRampToValueAtTime(261.63, now + 0.1); // C4
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'chime') {
        // Soft positive acoustic chime (double sine note)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now); // A5
        osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === 'milestone') {
        // Calm pleasant chime cascade
        osc.type = 'sine';
        const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
        notes.forEach((freq, idx) => {
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        });
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.7);
        osc.start(now);
        osc.stop(now + 0.7);
      } else if (type === 'buy') {
        // Double sweet ding
        osc.type = 'sine';
        osc.frequency.setValueAtTime(987.77, now); // B5
        osc.frequency.setValueAtTime(1174.66, now + 0.06); // D6
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      }
    } catch (e) {
      console.warn('Audio synthesis warning:', e);
    }
  };

  // --- Dynamic Greeting ---
  const getGreeting = () => {
    const hrs = currentTime.getHours();
    if (hrs < 12) return 'Selamat Pagi 🌅';
    if (hrs < 15) return 'Selamat Siang ☀️';
    if (hrs < 18) return 'Selamat Sore 🌤️';
    return 'Selamat Malam 🌌';
  };

  // --- Floating Points trigger ---
  const triggerFloatingText = (text, e) => {
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    if (e && e.clientX && e.clientY) {
      x = e.clientX;
      y = e.clientY;
    }
    const id = Date.now() + Math.random();
    setFloatingTexts((prev) => [...prev, { id, text, x, y }]);
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((t) => t.id !== id));
    }, 1200);
  };

  // --- Show Banner Toast ---
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // --- Tasks Logic ---
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    playSound('click');
    const newTask = {
      id: Date.now(),
      title: taskTitle.trim(),
      priority: taskPriority,
      category: taskCategory,
      dueDate: taskDueDate || new Date().toISOString().split('T')[0],
      completed: false,
      created: Date.now()
    };

    setTasks([newTask, ...tasks]);
    setTaskTitle('');
    setTaskDueDate('');
    showToast('Tugas Baru Berhasil Ditambahkan!');
  };

  const handleCompleteTask = (id, e) => {
    const task = tasks.find(t => t.id === id);
    if (!task || task.completed) return;

    playSound('chime');

    // Calculate Points
    let earnedStars = 10;
    if (task.priority === 'sedang') earnedStars = 20;
    else if (task.priority === 'tinggi') earnedStars = 30;

    triggerFloatingText(`+${earnedStars} ⭐`, e);

    // Update Tasks & Counters
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: true } : t));
    setStarPoints(prev => prev + earnedStars);
    
    const nextCompletedCount = completedCount + 1;
    setCompletedCount(nextCompletedCount);

    // Trigger Milestone every 5 completed tasks
    if (nextCompletedCount > 0 && nextCompletedCount % 5 === 0) {
      setTimeout(() => {
        playSound('milestone');
        setShowMilestoneModal(true);
      }, 400);
    }

    showToast('Hebat! Satu tugas berhasil diselesaikan.');
  };

  const handleDeleteTask = (id) => {
    playSound('click');
    setTasks(tasks.filter(t => t.id !== id));
    showToast('Tugas dihapus.');
  };

  // --- Notes Logic ---
  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteBody.trim()) return;

    playSound('click');
    const formattedDate = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const newNote = {
      id: Date.now(),
      title: noteTitle.trim(),
      body: noteBody.trim(),
      date: formattedDate
    };

    setNotes([newNote, ...notes]);
    setNoteTitle('');
    setNoteBody('');
    showToast('Catatan Baru Disimpan!');
  };

  const handleDeleteNote = (id) => {
    playSound('click');
    setNotes(notes.filter(n => n.id !== id));
    showToast('Catatan dihapus.');
  };

  // --- Reward Shop Logic ---
  const handleBuyReward = (reward, e) => {
    if (starPoints < reward.cost) return;

    playSound('buy');
    triggerFloatingText(`-${reward.cost} ⭐`, e);
    setStarPoints(prev => prev - reward.cost);
    showToast(`Reward Aktif: Menikmati ${reward.icon} ${reward.title}!`);
  };

  const handleAddReward = (e) => {
    e.preventDefault();
    if (!newRewardTitle.trim()) return;

    playSound('click');
    const newReward = {
      id: Date.now(),
      title: newRewardTitle.trim(),
      cost: Number(newRewardCost),
      icon: newRewardIcon
    };

    setRewards([...rewards, newReward]);
    setNewRewardTitle('');
    setNewRewardCost(25);
    showToast('Hadiah Kustom Ditambahkan ke Toko!');
  };

  // --- Profile Customizer Logic ---
  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!editNama.trim() || !editNim.trim() || !editKelas.trim()) return;

    playSound('click');
    setProfile({
      nama: editNama.trim(),
      nim: editNim.trim(),
      kelas: editKelas.trim()
    });
    setShowProfileModal(false);
    showToast('Profil Workspace Diperbarui!');
  };

  const openProfileModal = () => {
    playSound('click');
    setEditNama(profile.nama);
    setEditNim(profile.nim);
    setEditKelas(profile.kelas);
    setShowProfileModal(true);
  };

  // --- Search & Filtering computations ---
  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterStatus === 'active') return matchesSearch && !t.completed;
    if (filterStatus === 'completed') return matchesSearch && t.completed;
    return matchesSearch;
  });

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.body.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeTasksCount = tasks.filter(t => !t.completed).length;
  const completedTasksCount = tasks.filter(t => t.completed).length;
  const totalTasksCount = tasks.length;
  const completionRate = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  // --- Tab Renders ---

  const renderDashboardTab = () => (
    <div>
      {/* Welcome Banner / Overview Card */}
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '6px', height: '100%', background: 'var(--color-primary)' }}></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Ruang Kerja {profile.nama}</h2>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge priority-rendah" style={{ background: 'var(--color-primary-glow)', color: 'var(--color-primary)' }}>NIM: {profile.nim}</span>
              <span className="badge priority-sedang" style={{ background: 'var(--color-secondary-glow)', color: 'var(--color-secondary)' }}>Kelas: {profile.kelas}</span>
            </div>
            <button className="text-link" onClick={openProfileModal} style={{ marginTop: '0.75rem', background: 'none', border: 'none', color: 'var(--color-primary)', fontWeight: '600', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <EditIcon /> Sunting Profil Mahasiswa
            </button>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>TOTAL POIN BINTANG</span>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--color-secondary)' }}>⭐ {starPoints}</div>
          </div>
        </div>

        {/* Productivity Indicator Progress */}
        <div style={{ marginTop: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>
            <span>Bilah Produktivitas Tugas</span>
            <span>{completionRate}% Selesai</span>
          </div>
          <div style={{ height: '8px', background: 'rgba(0,0,0,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'var(--color-primary)', width: `${completionRate}%`, transition: 'width 0.5s ease' }}></div>
          </div>
        </div>
      </div>

      <div className="workspace-layout">
        {/* Left Side: Dynamic Task Preview */}
        <div className="glass-panel section-card">
          <div className="panel-title-row">
            <h3 style={{ fontSize: '1.05rem', fontWeight: '800' }}>Tugas Mendesak</h3>
            <button className="text-link" onClick={() => { playSound('click'); setActiveTab('workspace'); }} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '700' }}>Buka Workspace</button>
          </div>
          <div className="task-list">
            {tasks.filter(t => !t.completed).slice(0, 3).length === 0 ? (
              <div className="empty-state">
                <p>☕ Tidak ada tugas mendesak. Hari yang tenang!</p>
              </div>
            ) : (
              tasks.filter(t => !t.completed).slice(0, 3).map(task => (
                <div key={task.id} className="task-item">
                  <div className="task-left">
                    <button className="task-checkbox" onClick={(e) => handleCompleteTask(task.id, e)}>
                      <CheckIcon />
                    </button>
                    <div>
                      <h4 style={{ fontSize: '0.9rem' }}>{task.title}</h4>
                      <div className="task-meta">
                        <span className={`badge priority-${task.priority}`}>{task.priority}</span>
                        <span className="badge due-date">⏳ {task.dueDate}</span>
                      </div>
                    </div>
                  </div>
                  <div className="task-points-preview">
                    +{task.priority === 'rendah' ? 10 : task.priority === 'sedang' ? 20 : 30} ⭐
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Quick Notes Preview */}
        <div className="glass-panel section-card">
          <div className="panel-title-row">
            <h3 style={{ fontSize: '1.05rem', fontWeight: '800' }}>Catatan Memo Terakhir</h3>
            <button className="text-link" onClick={() => { playSound('click'); setActiveTab('workspace'); }} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '700' }}>Lihat Catatan</button>
          </div>
          <div className="notes-container">
            {notes.slice(0, 2).length === 0 ? (
              <div className="empty-state" style={{ padding: '1.5rem 0' }}>
                <p>📖 Belum ada catatan kuliah.</p>
              </div>
            ) : (
              notes.slice(0, 2).map(note => (
                <div key={note.id} className="note-item">
                  <div className="note-header">
                    <h5>{note.title}</h5>
                  </div>
                  <div className="note-body" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {note.body}
                  </div>
                  <div className="note-date">{note.date}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderWorkspaceTab = () => (
    <div className="workspace-layout">
      {/* Left Column: Tasks Board */}
      <div className="glass-panel section-card">
        <h3 style={{ fontSize: '1.15rem', fontWeight: '800' }}>Tugas & Agenda Belajar</h3>
        
        {/* Task Form */}
        <form onSubmit={handleAddTask} className="input-form">
          <input 
            type="text" 
            placeholder="Tulis tugas kuliah baru..." 
            className="form-input" 
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            required
          />
          <div className="form-row-three">
            <select 
              className="form-select"
              value={taskCategory}
              onChange={(e) => setTaskCategory(e.target.value)}
            >
              <option value="Kuliah">Kuliah</option>
              <option value="Tugas">Tugas</option>
              <option value="Belajar">Belajar</option>
              <option value="Projek">Projek</option>
              <option value="Lainnya">Lainnya</option>
            </select>
            <select 
              className="form-select"
              value={taskPriority}
              onChange={(e) => setTaskPriority(e.target.value)}
            >
              <option value="rendah">Rendah (+10 ⭐)</option>
              <option value="sedang">Sedang (+20 ⭐)</option>
              <option value="tinggi">Tinggi (+30 ⭐)</option>
            </select>
            <input 
              type="date" 
              className="form-input" 
              value={taskDueDate} 
              onChange={(e) => setTaskDueDate(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary">
            <PlusIcon /> Tambah Tugas
          </button>
        </form>

        {/* Task Filters & Search */}
        <div className="controls-row">
          <div className="search-wrapper">
            <span className="search-icon-svg"><SearchIcon /></span>
            <input 
              type="text" 
              placeholder="Cari tugas..." 
              className="form-input search-input" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="filters-btn-group">
            <button className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`} onClick={() => { playSound('click'); setFilterStatus('all'); }}>Semua</button>
            <button className={`filter-btn ${filterStatus === 'active' ? 'active' : ''}`} onClick={() => { playSound('click'); setFilterStatus('active'); }}>Aktif</button>
            <button className={`filter-btn ${filterStatus === 'completed' ? 'active' : ''}`} onClick={() => { playSound('click'); setFilterStatus('completed'); }}>Selesai</button>
          </div>
        </div>

        {/* Tasks List */}
        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <p>Tidak ada tugas yang cocok.</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className="task-left">
                  <button 
                    className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                    onClick={(e) => !task.completed && handleCompleteTask(task.id, e)}
                    disabled={task.completed}
                  >
                    {task.completed ? <CheckIcon /> : null}
                  </button>
                  <div className="task-details">
                    <h4>{task.title}</h4>
                    <div className="task-meta">
                      <span className="badge due-date">{task.category}</span>
                      <span className={`badge priority-${task.priority}`}>{task.priority}</span>
                      <span className="badge due-date">⏳ {task.dueDate}</span>
                    </div>
                  </div>
                </div>
                <div className="task-right">
                  <div className="task-points-preview">
                    +{task.priority === 'rendah' ? 10 : task.priority === 'sedang' ? 20 : 30} ⭐
                  </div>
                  <button className="btn-icon" onClick={() => handleDeleteTask(task.id)}>
                    <TrashIcon />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Column: Notes Board */}
      <div className="glass-panel section-card">
        <h3 style={{ fontSize: '1.15rem', fontWeight: '800' }}>Buku Catatan Kuliah</h3>

        {/* Note Form */}
        <form onSubmit={handleAddNote} className="input-form">
          <input 
            type="text" 
            placeholder="Judul Catatan..." 
            className="form-input" 
            value={noteTitle}
            onChange={(e) => setNoteTitle(e.target.value)}
            required
          />
          <textarea 
            placeholder="Tulis memo kuliah, ringkasan rumus, atau ide..." 
            className="form-textarea"
            value={noteBody}
            onChange={(e) => setNoteBody(e.target.value)}
            required
          ></textarea>
          <button type="submit" className="btn-primary">
            <PlusIcon /> Simpan Catatan
          </button>
        </form>

        {/* Notes List */}
        <div className="notes-container">
          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              <p>Belum ada catatan kuliah.</p>
            </div>
          ) : (
            filteredNotes.map(note => (
              <div key={note.id} className="note-item">
                <div className="note-header">
                  <h5>{note.title}</h5>
                  <button className="btn-icon" onClick={() => handleDeleteNote(note.id)} style={{ width: '20px', height: '20px' }}>
                    <TrashIcon />
                  </button>
                </div>
                <div className="note-body">{note.body}</div>
                <div className="note-date">{note.date}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const renderRewardsTab = () => (
    <div className="glass-panel section-card">
      <div className="panel-title-row">
        <h2>Toko Self-Reward Mahasiswa</h2>
        <span className="char-class-badge" style={{ color: 'var(--color-secondary)', borderColor: 'var(--border-color)' }}>
          Poin Tersedia: ⭐ {starPoints} Bintang
        </span>
      </div>

      <div style={{ padding: '0.85rem 1rem', background: 'rgba(0,0,0,0.01)', border: '1px solid var(--border-color)', borderRadius: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        💡 Gunakan poin **Star** hasil belajar Anda untuk membeli reward produktif. Ini adalah bentuk *self-reinforcement* yang sangat baik untuk belajar!
      </div>

      {/* Rewards Grid */}
      <div className="shop-grid">
        {rewards.map(reward => (
          <div key={reward.id} className="glass-panel shop-card">
            <div>
              <span className="shop-card-icon">{reward.icon}</span>
              <h4>{reward.title}</h4>
              <p>Mulai memanjakan diri Anda sejenak setelah fokus belajar.</p>
            </div>
            <div style={{ marginTop: 'auto' }}>
              <div className="shop-cost">⭐ {reward.cost} Bintang</div>
              <button 
                className="btn-buy" 
                onClick={(e) => handleBuyReward(reward, e)}
                disabled={starPoints < reward.cost}
              >
                {starPoints >= reward.cost ? 'Tukarkan' : 'Poin Kurang'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Reward Creator */}
      <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: '800' }}>Tambah Hadiah Kustom Anda</h3>
        <form onSubmit={handleAddReward} className="input-form">
          <input 
            type="text" 
            placeholder="Tulis hadiah Anda (misal: Nonton Anime, Beli Boba)..." 
            className="form-input" 
            value={newRewardTitle}
            onChange={(e) => setNewRewardTitle(e.target.value)}
            required
          />
          <div className="form-row-three" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
            <select 
              className="form-select"
              value={newRewardIcon}
              onChange={(e) => setNewRewardIcon(e.target.value)}
            >
              <option value="☕">☕ Minuman Hangat</option>
              <option value="🍩">🍩 Camilan / Makanan</option>
              <option value="📱">📱 Media Sosial</option>
              <option value="🎮">🎮 Game / Konsol</option>
              <option value="🍿">🍿 Film / Youtube</option>
              <option value="😴">😴 Rebahan / Istirahat</option>
              <option value="🛍️">🛍️ Belanja</option>
            </select>
            <input 
              type="number" 
              placeholder="Biaya Bintang" 
              className="form-input" 
              min="5" 
              value={newRewardCost}
              onChange={(e) => setNewRewardCost(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary">
            <PlusIcon /> Tambah Hadiah
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="app-container">
      {/* Sidebar Panel */}
      <aside className="sidebar">
        <div>
          {/* Logo brand */}
          <div className="brand-section">
            <span className="brand-logo">🌱</span>
            <div>
              <span className="brand-name">STUDYFLOW</span>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.5px' }}>MINIMALIST PLANNER</div>
            </div>
          </div>

          {/* Student Profile Card */}
          <div className="hero-profile-badge">
            <div className="hero-avatar-wrapper">
              <div className="hero-avatar">🎓</div>
              <div className="hero-info">
                <h4>{profile.nama}</h4>
                <p>NIM: {profile.nim}</p>
                <p className="hero-class">{profile.kelas}</p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav>
            <ul className="nav-menu">
              <li className="nav-item">
                <button 
                  className={`nav-button ${activeTab === 'dashboard' ? 'active' : ''}`}
                  onClick={() => { playSound('click'); setActiveTab('dashboard'); }}
                >
                  <HomeIcon /> Dashboard
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-button ${activeTab === 'workspace' ? 'active' : ''}`}
                  onClick={() => { playSound('click'); setActiveTab('workspace'); }}
                >
                  <BookOpenIcon /> Tugas & Catatan
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-button ${activeTab === 'rewards' ? 'active' : ''}`}
                  onClick={() => { playSound('click'); setActiveTab('rewards'); }}
                >
                  <GiftIcon /> Toko Reward
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Sidebar Footer Settings */}
        <div className="sidebar-footer">
          {/* Sound settings */}
          <button 
            className="audio-toggle-btn" 
            onClick={() => setSoundEnabled(prev => !prev)}
            title="Aktifkan/Matikan Suara Chime"
          >
            {soundEnabled ? (
              <>
                <SoundOnIcon /> Sound: On (Chime)
              </>
            ) : (
              <>
                <SoundOffIcon /> Sound: Muted
              </>
            )}
          </button>

          {/* Theme selection */}
          <div className="theme-selector">
            <button 
              className={`theme-dot ${theme === 'warm-light' ? 'active' : ''}`} 
              onClick={() => handleThemeChange('warm-light')}
              title="Warm Light Theme"
            >
              Warm
            </button>
            <button 
              className={`theme-dot ${theme === 'nordic-dark' ? 'active' : ''}`} 
              onClick={() => handleThemeChange('nordic-dark')}
              title="Nordic Dark Theme"
            >
              Nordic
            </button>
          </div>

          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textAlign: 'center', fontWeight: '500' }}>
            NIM_PDW11 Submission
          </div>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <main className="main-content">
        
        {/* Dynamic header greeting & clock */}
        <header className="dashboard-header">
          <div className="welcome-box">
            <h1>{getGreeting()}, {profile.nama}!</h1>
            <p>Rasio Tugas Selesai: {completionRate}% • Total {completedCount} Tugas Diselesaikan</p>
          </div>

          <div className="glass-panel clock-widget">
            <span className="clock-icon">🕒</span>
            <div>
              <div className="clock-time">{currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div>
              <div className="clock-date">
                {currentTime.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' })}
              </div>
            </div>
          </div>
        </header>

        {/* Stats Summary Cards */}
        <section className="stats-grid">
          <div className="glass-panel stat-card">
            <div className="stat-icon-container primary">📝</div>
            <div className="stat-details">
              <h3>{activeTasksCount}</h3>
              <p>Tugas Aktif</p>
            </div>
          </div>

          <div className="glass-panel stat-card">
            <div className="stat-icon-container secondary">⭐</div>
            <div className="stat-details">
              <h3>{starPoints}</h3>
              <p>Poin Bintang</p>
            </div>
          </div>

          <div className="glass-panel stat-card">
            <div className="stat-icon-container success">📓</div>
            <div className="stat-details">
              <h3>{notes.length}</h3>
              <p>Catatan Disimpan</p>
            </div>
          </div>
        </section>

        {/* Active tab routing */}
        <section>
          {activeTab === 'dashboard' && renderDashboardTab()}
          {activeTab === 'workspace' && renderWorkspaceTab()}
          {activeTab === 'rewards' && renderRewardsTab()}
        </section>

      </main>

      {/* Floating stars point visual effect */}
      {floatingTexts.map(t => (
        <span 
          key={t.id} 
          className="floating-text" 
          style={{ left: `${t.x}px`, top: `${t.y}px` }}
        >
          {t.text}
        </span>
      ))}

      {/* Edit Profile Modal */}
      {showProfileModal && (
        <div className="modal-overlay">
          <div className="glass-panel modal-content">
            <button className="modal-close-btn" onClick={() => { playSound('click'); setShowProfileModal(false); }}>×</button>
            <h3 className="modal-title">Sunting Profil Mahasiswa</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.25rem' }}>
              Masukkan identitas asli Anda agar tersinkronisasi di portal pengerjaan Modul 14 ini.
            </p>
            <form onSubmit={handleSaveProfile}>
              <div className="form-group">
                <label>Nama Lengkap</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={editNama} 
                  onChange={(e) => setEditNama(e.target.value)} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Nomor Induk Mahasiswa (NIM)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={editNim} 
                  onChange={(e) => setEditNim(e.target.value)} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Kelas Praktikum</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={editKelas} 
                  onChange={(e) => setEditKelas(e.target.value)} 
                  required 
                />
              </div>
              <div className="btn-group-right">
                <button type="button" className="btn-secondary" onClick={() => { playSound('click'); setShowProfileModal(false); }}>Batal</button>
                <button type="submit" className="btn-primary">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Milestone Modal */}
      {showMilestoneModal && (
        <div className="modal-overlay">
          <div className="glass-panel modal-content" style={{ border: '2px solid var(--color-primary)' }}>
            <div className="milestone-banner">
              <div style={{ fontSize: '3rem' }}>🎉</div>
              <h2 className="milestone-title">Pencapaian Baru!</h2>
              <p className="milestone-subtitle">Selamat! Anda telah menyelesaikan **{completedCount} tugas**.</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Teruskan fokus belajar Anda untuk meraih target produktivitas lainnya!
              </p>
              <button 
                className="btn-primary" 
                onClick={() => { playSound('click'); setShowMilestoneModal(false); }}
                style={{ width: '100%', marginTop: '0.75rem' }}
              >
                Lanjutkan Belajar ☕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Alert */}
      {toastMessage && (
        <div className="toast-notification">
          <span>✨</span> {toastMessage}
        </div>
      )}

    </div>
  );
}

export default App;
