import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, Cpu, Brain, Sparkles, Plus, Trash2, 
  Video, Mic, PhoneCall, ArrowUpRight, CheckCircle2, ShieldCheck, Target, Layers, TrendingUp,
  BarChart3, Database, Settings, Bell, Search, ArrowRight, Star, Play
} from 'lucide-react';

export default function App() {
  const [skills, setSkills] = useState(['AI Voice Assistant', 'Smart Lead Scoring', 'CRM Auto Sync', 'Deal Velocity Engine']);
  const [newSkill, setNewSkill] = useState('');
  const [matchScore, setMatchScore] = useState(96);
  const [isWidgetActive, setIsWidgetActive] = useState(true);

  const canvasRef = useRef(null);

  const navLinks = [
    { name: 'Dashboard', icon: <Zap size={16} /> },
    { name: 'AI Models', icon: <Brain size={16} /> },
    { name: 'Pipeline', icon: <Database size={16} /> },
    { name: 'Analytics', icon: <BarChart3 size={16} /> },
    { name: 'Integrations', icon: <Layers size={16} /> }
  ];

  // 🌟 OCEAN BLUE 3D HOLOGRAM ENGINE 🌟
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const t = (1.0 + Math.sqrt(5.0)) / 2.0 * 80;
    const vertices = [
      [-80, t, 0], [80, t, 0], [-80, -t, 0], [80, -t, 0],
      [0, -80, t], [0, 80, t], [0, -80, -t], [0, 80, -t],
      [t, 0, -80], [t, 0, 80], [-t, 0, -80], [-t, 0, 80]
    ];

    const edges = [
      [0,11],[0,5],[0,1],[0,7],[0,10],[1,5],[1,9],[1,8],[1,7],
      [2,11],[2,10],[2,6],[2,3],[2,4],[3,8],[3,6],[3,4],[3,9],
      [4,11],[4,5],[4,9],[5,11],[6,10],[6,7],[6,8],[7,10],[8,9],[9,11]
    ];

    const stars = Array.from({ length: 130 }, () => ({
      x: (Math.random() - 0.5) * canvas.width * 2,
      y: (Math.random() - 0.5) * canvas.height * 2,
      z: Math.random() * 1000 + 1,
      size: Math.random() * 1.5 + 1
    }));

    let rotX = 0.003;
    let rotY = 0.004;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      stars.forEach(s => {
        s.z -= 1.2;
        if (s.z <= 0) s.z = 1000;
        const k = 400 / s.z;
        const px = s.x * k + cx;
        const py = s.y * k + cy;

        if (px >= 0 && px <= canvas.width && py >= 0 && py <= canvas.height) {
          ctx.fillStyle = `rgba(37, 99, 235, ${1 - s.z / 1000})`;
          ctx.beginPath();
          ctx.arc(px, py, s.size * k * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      const proj = vertices.map(([x, y, z]) => {
        let x1 = x * Math.cos(rotY) + z * Math.sin(rotY);
        let z1 = -x * Math.sin(rotY) + z * Math.cos(rotY);
        let y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
        let z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);

        const scale = 400 / (400 + z2);
        return [x1 * scale + cx, y2 * scale + cy];
      });

      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 1.8;
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#0284c7';

      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(proj[i][0], proj[i][1]);
        ctx.lineTo(proj[j][0], proj[j][1]);
        ctx.stroke();
      });

      proj.forEach(([px, py]) => {
        ctx.fillStyle = '#06b6d4';
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      rotX += 0.003;
      rotY += 0.004;

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, []);

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
      setMatchScore(prev => Math.min(99, prev + 1));
    }
  };

  const removeSkill = (name) => {
    setSkills(skills.filter(s => s !== name));
    setMatchScore(prev => Math.max(70, prev - 3));
  };

  return (
    <>
      <canvas id="bg-3d-canvas" ref={canvasRef}></canvas>

      <style>{`
        .interactive-3d-nav {
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), background 0.2s, color 0.2s;
        }
        .interactive-3d-nav:hover {
          transform: translateY(-3px) scale(1.05);
          background: rgba(37, 99, 235, 0.08);
          color: #2563eb !important;
        }

        .interactive-3d-card {
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
        }
        .interactive-3d-card:hover {
          transform: translateY(-6px) perspective(1000px) rotateX(2deg) rotateY(-2deg);
          box-shadow: 0 20px 30px -10px rgba(37, 99, 235, 0.15);
        }
      `}</style>

      <div className="app-viewport">
        
        {/* PROFESSIONAL SAAS NAVBAR */}
        <header style={{ 
          background: 'rgba(255, 255, 255, 0.92)', backdropFilter: 'blur(12px)', padding: '0.8rem 3rem', display: 'flex', alignItems: 'center', 
          justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 100 
        }}>
          <div className="interactive-3d-nav" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '800', color: '#0f172a', fontSize: '1.2rem', cursor: 'pointer', padding: '6px 10px', borderRadius: '10px' }}>
            <div style={{ background: '#2563eb', padding: '6px', borderRadius: '8px', display: 'flex' }}>
              <Zap color="#ffffff" size={18} />
            </div>
            Skill Forge <span style={{ color: '#0284c7', fontSize: '0.85rem' }}>AI</span>
          </div>

          <nav style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
            {navLinks.map((item) => (
              <a key={item.name} href="#" className="interactive-3d-nav" style={{ 
                textDecoration: 'none', color: '#334155', fontSize: '0.9rem', fontWeight: '600', 
                display: 'flex', alignItems: 'center', gap: '6px', padding: '0.5rem 0.8rem', borderRadius: '10px'
              }}>
                {item.icon} {item.name}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <div className="status-pill interactive-3d-nav" style={{ gap: '8px', padding: '0.4rem 1rem', cursor: 'default' }}>
              <div className="pulse-dot"></div>
              <span style={{ fontSize: '0.78rem', fontWeight: '700', letterSpacing: '-0.2px' }}>
                Forge Your Skills. Build Your Future
              </span>
            </div>
            <Search size={18} color="#64748b" style={{ cursor: 'pointer' }} />
            <Bell size={18} color="#64748b" style={{ cursor: 'pointer' }} />
          </div>
        </header>

        {/* Dashboard Main Content */}
        <main style={{ padding: '3rem 4rem', flex: 1, overflowY: 'auto', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem' }}>
            <div>
              <div style={{ color: '#2563eb', fontWeight: '800', fontSize: '0.85rem', letterSpacing: '1.2px', marginBottom: '6px', textTransform: 'uppercase' }}>
                Dashboard / Overview
              </div>
              <h1 style={{ fontSize: '2.4rem', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px' }}>
                Skill Forge Control Center
              </h1>
            </div>

            <div className="interactive-3d-card" style={{ color: '#64748b', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', padding: '0.6rem 1.2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', cursor: 'default' }}>
              <ShieldCheck color="#16a34a" size={18} /> Neural Verified
            </div>
          </div>

          {/* KPI Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
            
            {/* Card 1 */}
            <div className="interactive-3d-card" style={{ background: '#ffffff', borderRadius: '20px', padding: '1.6rem', border: '1px solid rgba(226, 232, 240, 0.8)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '-0.8px' }}>MATCH SCORE</span>
                <div style={{ background: '#eff6ff', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                  <Target color="#2563eb" size={18} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#1e40af', lineHeight: '1.1', marginBottom: '0.8rem' }}>
                  {matchScore}%
                </div>
                <div style={{ background: '#f1f5f9', height: '6px', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: `${matchScore}%`, background: '#2563eb', height: '100%', borderRadius: '10px' }}></div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="interactive-3d-card" style={{ background: '#ffffff', borderRadius: '20px', padding: '1.6rem', border: '1px solid rgba(226, 232, 240, 0.8)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '-0.8px' }}>FORGED SKILLS</span>
                <div style={{ background: '#e0f2fe', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                  <Layers color="#0284c7" size={18} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0f172a', lineHeight: '1.1', marginBottom: '0.4rem' }}>
                  {skills.length} <span style={{ fontSize: '1.1rem', fontWeight: '700', color: '#64748b' }}>Active</span>
                </div>
                <div style={{ color: '#16a34a', fontSize: '0.78rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ArrowUpRight size={13} /> Synchronized
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="interactive-3d-card" style={{ background: '#ffffff', borderRadius: '20px', padding: '1.6rem', border: '1px solid rgba(226, 232, 240, 0.8)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '-0.8px' }}>AI COPILOT NODES</span>
                <div style={{ background: '#eef2ff', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                  <Brain color="#4f46e5" size={18} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#4f46e5', lineHeight: '1.1', marginBottom: '0.4rem' }}>
                  12<span style={{ fontSize: '1.4rem', color: '#94a3b8' }}>/12</span>
                </div>
                <div style={{ color: '#64748b', fontSize: '0.78rem', fontWeight: '600' }}>Optimal performance</div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="interactive-3d-card" style={{ background: '#ffffff', borderRadius: '20px', padding: '1.6rem', border: '1px solid rgba(226, 232, 240, 0.8)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '-0.8px' }}>SPEED</span>
                <div style={{ background: '#ecfeff', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                  <Zap color="#06b6d4" size={18} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0891b2', lineHeight: '1.1', marginBottom: '0.4rem' }}>
                  0.04<span style={{ fontSize: '1.2rem' }}>s</span>
                </div>
                <div style={{ color: '#64748b', fontSize: '0.78rem', fontWeight: '600' }}>Real-time stream</div>
              </div>
            </div>

          </div>

          {/* Stacked Layout with Compact Width (Half Size) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
            
            {/* Competency Growth Matrix */}
            <div className="interactive-3d-card" style={{ background: '#ffffff', borderRadius: '20px', padding: '1.8rem', border: '1px solid rgba(226, 232, 240, 0.8)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)', maxWidth: '50%', width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <TrendingUp size={19} color="#2563eb" /> Competency Growth Matrix
                </h2>
                <span className="status-pill" style={{ background: '#eff6ff', color: '#2563eb', borderColor: '#bfdbfe', fontSize: '0.7rem', padding: '2px 8px' }}>
                  LIVE
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: '700', color: '#1e293b', marginBottom: '5px' }}>
                    <span>AI & Automation Intelligence</span>
                    <span style={{ color: '#2563eb' }}>94%</span>
                  </div>
                  <div style={{ background: '#f1f5f9', height: '8px', borderRadius: '8px', overflow: 'hidden' }}>
                    <div style={{ width: '94%', background: '#2563eb', height: '100%', borderRadius: '8px' }}></div>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: '700', color: '#1e293b', marginBottom: '5px' }}>
                    <span>Semantic Matching & Parsing</span>
                    <span style={{ color: '#0284c7' }}>88%</span>
                  </div>
                  <div style={{ background: '#f1f5f9', height: '8px', borderRadius: '8px', overflow: 'hidden' }}>
                    <div style={{ width: '88%', background: '#0284c7', height: '100%', borderRadius: '8px' }}></div>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: '700', color: '#1e293b', marginBottom: '5px' }}>
                    <span>CRM & Pipeline Integration</span>
                    <span style={{ color: '#10b981' }}>96%</span>
                  </div>
                  <div style={{ background: '#f1f5f9', height: '8px', borderRadius: '8px', overflow: 'hidden' }}>
                    <div style={{ width: '96%', background: '#10b981', height: '100%', borderRadius: '8px' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Graph & Growth Trends */}
            <div className="interactive-3d-card" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', borderRadius: '20px', padding: '1.8rem', border: '1px solid #bfdbfe', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)', maxWidth: '50%', width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1e3a8a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Target size={19} color="#2563eb" /> Growth Trends
                </h2>
                <span style={{ fontSize: '0.72rem', background: '#2563eb', color: '#fff', padding: '2px 8px', borderRadius: '20px', fontWeight: '700' }}>
                  +14.2%
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '110px', paddingBottom: '6px', borderBottom: '2px solid rgba(37, 99, 235, 0.2)' }}>
                <div style={{ width: '20%', background: '#93c5fd', height: '40%', borderRadius: '6px 6px 0 0' }}></div>
                <div style={{ width: '20%', background: '#60a5fa', height: '65%', borderRadius: '6px 6px 0 0' }}></div>
                <div style={{ width: '20%', background: '#3b82f6', height: '80%', borderRadius: '6px 6px 0 0' }}></div>
                <div style={{ width: '20%', background: '#2563eb', height: '95%', borderRadius: '6px 6px 0 0', boxShadow: '0 -4px 10px rgba(37, 99, 235, 0.4)' }}></div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#1e40af', fontWeight: '700', marginTop: '0.8rem' }}>
                <span>W1</span>
                <span>W2</span>
                <span>W3</span>
                <span style={{ color: '#1d4ed8' }}>W4 (Live)</span>
              </div>
            </div>

          </div>

          {/* AI Modules Injection Section */}
          <div className="interactive-3d-card" style={{ background: '#ffffff', borderRadius: '20px', padding: '2rem', border: '1px solid rgba(226, 232, 240, 0.8)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e40af', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Cpu size={22} /> Active AI Copilot Modules
            </h2>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '1.8rem' }}>
              <input 
                className="sa-input" 
                placeholder="Inject AI Module (e.g. Objections AI, Auto Scheduling)..." 
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                style={{ padding: '0.8rem 1rem' }}
              />
              <button className="sa-btn-primary" onClick={addSkill} style={{ padding: '0 1.5rem' }}>
                <Plus size={18} /> ADD
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              {skills.map((s, i) => (
                <div key={i} className="interactive-3d-nav" style={{ 
                  background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1e3a8a',
                  padding: '0.65rem 1.1rem', borderRadius: '12px',
                  display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', fontWeight: '700',
                  boxShadow: '0 2px 6px rgba(37, 99, 235, 0.05)', cursor: 'default'
                }}>
                  <CheckCircle2 size={16} color="#2563eb" />
                  <span>{s}</span>
                  <Trash2 size={14} color="#ef4444" style={{ cursor: 'pointer', marginLeft: '4px' }} onClick={() => removeSkill(s)} />
                </div>
              ))}
            </div>
          </div>

          {/* 🌟 TRUSTED BY ORGANIZATIONS SECTION 🌟 */}
          <div className="interactive-3d-card" style={{ 
            background: '#ffffff', borderRadius: '24px', padding: '3.5rem 3rem', 
            border: '1px solid rgba(226, 232, 240, 0.9)', boxShadow: '0 15px 35px -5px rgba(0, 0, 0, 0.05)',
            display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem', alignItems: 'center', marginBottom: '3rem' 
          }}>
            <div>
              <div style={{ color: '#2563eb', fontWeight: '800', fontSize: '0.85rem', letterSpacing: '1.2px', marginBottom: '8px', textTransform: 'uppercase' }}>
                Trusted By
              </div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0f172a', lineHeight: '1.2', marginBottom: '1.2rem', letterSpacing: '-0.5px' }}>
                Trusted by Organizations Across North America
              </h2>
              <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                From innovative startups to enterprise tech companies, thousands of organizations rely on Skill Forge AI to train and upskill their workforce.
              </p>
              <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#2563eb', fontWeight: '700', fontSize: '0.95rem', textDecoration: 'none' }}>
                View Our Clients <ArrowRight size={16} />
              </a>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              {[
                { name: 'CISCO', tag: 'Enterprise Partner' },
                { name: 'HP', tag: 'Tech Infrastructure' },
                { name: 'LIBRARY OF CONGRESS', tag: 'Federal Agency' },
                { name: 'MUTUAL OF OMAHA', tag: 'Financial Tech' },
                { name: 'SAGE', tag: 'Cloud Systems' },
                { name: 'SIEMENS', tag: 'Global Industry' }
              ].map((org, index) => (
                <div key={index} className="interactive-3d-card" style={{ 
                  background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '16px', 
                  padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', 
                  justifyContent: 'center', textAlign: 'center', minHeight: '100px'
                }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1e293b', letterSpacing: '0.5px' }}>{org.name}</span>
                  <span style={{ fontSize: '0.65rem', color: '#64748b', marginTop: '4px', fontWeight: '600' }}>{org.tag}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 🌟 WHAT OUR STUDENTS SAY (TESTIMONIALS SECTION) 🌟 */}
          <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
            <div style={{ color: '#2563eb', fontWeight: '800', fontSize: '0.85rem', letterSpacing: '1.2px', marginBottom: '6px', textTransform: 'uppercase' }}>
              Student Reviews
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.6rem', letterSpacing: '-0.5px' }}>
              What Our Students Say
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '2.5rem', fontSize: '0.9rem', fontWeight: '700', color: '#334155' }}>
              <div style={{ display: 'flex', gap: '3px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <span>5 of 5 stars on Google</span>
            </div>

            {/* Testimonial Cards 3-Column Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', textAlign: 'left' }}>
              
              {/* Card 1 */}
              <div className="interactive-3d-card" style={{ 
                background: '#ffffff', borderRadius: '20px', padding: '2rem', 
                border: '1px solid rgba(226, 232, 240, 0.9)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.8rem' }}>
                    Absolutely Fantastic!
                  </h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    "Jennifer was absolutely fantastic! She delivered several hours of one-on-one training that significantly enhanced my understanding of how to leverage AI voice automation within Skill Forge."
                  </p>
                </div>
                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                  <div style={{ fontWeight: '800', color: '#1e293b', fontSize: '0.9rem' }}>Jim M.</div>
                  <div style={{ color: '#64748b', fontSize: '0.78rem', marginTop: '2px' }}>Bill and Melinda Gates Foundation</div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="interactive-3d-card" style={{ 
                background: '#ffffff', borderRadius: '20px', padding: '2rem', 
                border: '1px solid rgba(226, 232, 240, 0.9)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.8rem' }}>
                    Expectations Exceeded
                  </h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    "My expectations were definitely exceeded for this course. The flexibility of the online classroom meant that this course was really just as good as any conventionally taught course."
                  </p>
                </div>
                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                  <div style={{ fontWeight: '800', color: '#1e293b', fontSize: '0.9rem' }}>Michael B.</div>
                  <div style={{ color: '#64748b', fontSize: '0.78rem', marginTop: '2px' }}>Fitchburg State University</div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="interactive-3d-card" style={{ 
                background: '#ffffff', borderRadius: '20px', padding: '2rem', 
                border: '1px solid rgba(226, 232, 240, 0.9)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.8rem' }}>
                    Excellent Instructor!
                  </h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    "Aletha was an excellent instructor! Very knowledgeable. The training was interactive and I had plenty of opportunity to ask questions. Would recommend Skill Forge AI to anyone."
                  </p>
                </div>
                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                  <div style={{ fontWeight: '800', color: '#1e293b', fontSize: '0.9rem' }}>Scott H.</div>
                  <div style={{ color: '#64748b', fontSize: '0.78rem', marginTop: '2px' }}>Washington County</div>
                </div>
              </div>

            </div>
          </div>

        </main>

        {/* 🌟 FOOTER SECTION (MATCHING REFERENCE IMAGE) 🌟 */}
        <footer style={{ 
          background: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '4rem 5rem', 
          display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', color: '#475569', fontSize: '0.9rem'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '800', color: '#0f172a', fontSize: '1.2rem', marginBottom: '1rem' }}>
              <div style={{ background: '#2563eb', padding: '6px', borderRadius: '8px', display: 'flex' }}>
                <Zap color="#ffffff" size={16} />
              </div>
              Skill Forge <span style={{ fontSize: '0.75rem', color: '#2563eb' }}>®</span>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: '1.6', maxWidth: '320px', marginBottom: '1.5rem' }}>
              Empowering professionals through expert-led training and development programs.
            </p>
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#ef4444', fontWeight: '700', fontSize: '0.85rem', textDecoration: 'none' }}>
              
             
            </a>
          </div>

          <div>
            <div style={{ fontWeight: '800', color: '#0f172a', fontSize: '0.95rem', marginBottom: '1.2rem' }}>Company</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>About</a></li>
              <li><a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Courses</a></li>
              <li><a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Careers</a></li>
              <li><a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Contact</a></li>
            </ul>
          </div>

          <div>
            <div style={{ fontWeight: '800', color: '#0f172a', fontSize: '0.95rem', marginBottom: '1.2rem' }}>Support</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>FAQ</a></li>
              <li><a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <div style={{ fontWeight: '800', color: '#0f172a', fontSize: '0.95rem', marginBottom: '1.2rem' }}>Portals</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Student Portal</a></li>
            </ul>
          </div>
        </footer>

        {/* Floating AI Avatar Box */}
        {isWidgetActive && (
          <div className="sa-floating-widget interactive-3d-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '800', fontSize: '0.85rem', color: '#1e40af' }}>
                <Video size={16} /> Skill Forge AI Avatar
              </div>
              <button 
                onClick={() => setIsWidgetActive(false)} 
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.8rem' }}
              >✕</button>
            </div>

            <div className="video-avatar-box">
              <Zap color="#2563eb" fill="#2563eb" size={36} />
              <div style={{ fontSize: '0.78rem', fontWeight: '700', color: '#1e3a8a', marginTop: '8px' }}>
                AI Voice Agent Online
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="sa-btn-primary" style={{ flex: 1, padding: '0.65rem', justifyContent: 'center', fontSize: '0.8rem' }}>
                <Mic size={15} /> Talk to AI
              </button>
              <button style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#ef4444', borderRadius: '10px', padding: '0.65rem 0.85rem', cursor: 'pointer' }}>
                <PhoneCall size={15} />
              </button>
            </div>
          </div>
        )}

      </div>
    </>
  );
}