import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  Sliders,
  Sparkles,
  Film,
  ArrowRight,
  Send,
  Check,
  Maximize2,
  Scissors,
  Palette,
  Box,
  Cpu,
  MessageSquare,
  Bot,
  User,
  Copy,
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  Layers,
  Navigation,
  Zap,
  ChevronRight,
  RefreshCw,
  Activity,
  Monitor,
  Smartphone,
} from 'lucide-react';

// ============================================================================
// EXACT CV DATA — SURAFIEL GEJETE GANAMO
// ============================================================================

const PROFILE = {
  name: 'Surafiel Gejete Ganamo',
  title: 'Expert Video Editor, Colorist & Motion Graphics Designer',
  location: 'Addis Ababa, Ethiopia',
  email: 'surafielgejete05@gmail.com',
  phone: '+251926427302',
  education:
    'BSc in Electrical Engineering — Expected 2027, Addis Ababa Science and Technology University',
  summary:
    'With 4 years of immersive, hands-on experience in multimedia production, I transform raw concepts into visually arresting digital media—merging cinematic color grading, 3D motion graphics, and AI-driven workflows with deep hardware & rendering pipeline mastery.',
};

const STORY_CHAPTERS = [
  {
    id: 'ch-1',
    num: '01',
    period: 'Oct 2024 – Present',
    role: 'Senior Video Editor & Motion Designer',
    org: 'Freelance / Consultant',
    title: '3D Motion & AI-Accelerated Production',
    desc: 'Spearhead end-to-end video production and 3D motion graphics for commercial clients and tech startups. On the Ambalay Maps Project, developed complex promotional motion scripts and 3D animation scenes illustrating landmark navigation and logistics tracking.',
    bullets: [
      'Ambalay Maps Project: 3D landmark navigation & real-time logistics visuals',
      'Pioneered AI generative storyboards, mockups & B-roll—cutting pre-production by 40%+',
      'Grade commercial footage in DaVinci Resolve Studio for brand-aligned cinematic looks',
    ],
    badge: 'AMBALAY MAPS • 3D & AI',
  },
  {
    id: 'ch-2',
    num: '02',
    period: 'Core Specialty',
    role: 'Cinematic Colorist & Finishing Artist',
    org: 'DaVinci Resolve Studio (Color & Fusion)',
    title: 'Node-Based Color Science & HDR',
    desc: 'Establish distinct, emotionally resonant visual identities through precision color correction, custom LUT creation, and HDR finishing pipelines—turning flat RAW LOG footage into broadcast-ready cinema.',
    bullets: [
      'Node-based grading & Fusion compositing in DaVinci Resolve Studio',
      'Custom brand LUT creation & calibrated HDR workflows',
      'Hardware/GPU pipeline optimization ensuring zero rendering bottlenecks',
    ],
    badge: 'COLOR SCIENCE • HDR',
  },
  {
    id: 'ch-3',
    num: '03',
    period: 'Jun 2022 – Sep 2024',
    role: 'Multimedia Designer & Editor',
    org: 'Digital Agency / Independent Contractor',
    title: 'High-Retention Social & Brand Campaigns',
    desc: 'Executed rapid-turnaround video and graphic content for digital marketing campaigns using a hybrid workflow of Adobe Creative Cloud, CapCut Pro, and Canva—optimizing aspect ratios, pacing, and hooks for TikTok, Reels, and YouTube.',
    bullets: [
      'Engineered "MAP TODAY WARN EARLIER" conceptual apparel mockups & templates',
      'Edited & graded dozens of short-form & long-form videos for maximum retention',
      'Designed high-CTR thumbnails and visual art boosting creator engagement',
    ],
    badge: 'SOCIAL • APPAREL • NLE',
  },
];

const SHOWCASE_PROJECTS = [
  {
    id: 'ambalay-maps',
    num: '01',
    title: 'Ambalay Maps — 3D Navigation & Logistics Motion Campaign',
    category: '3D & Motion Graphics',
    duration: '01:15',
    gradient: 'from-emerald-950 via-teal-900 to-slate-950',
    accent: 'text-emerald-400',
    tools: ['After Effects', 'DaVinci Resolve', '3D Motion Graphics'],
    challenge:
      'Translate complex landmark navigation and real-time logistics tracking into an immediately understandable, high-converting promotional video for a tech brand.',
    workflow:
      'Scripted promotional motion graphics, built 3D animated map layers with dynamic landmark pins and glowing route vectors, and finished with a sleek tech-clean grade.',
    impact: [
      'Significantly enhanced Ambalay Maps’ visual marketing strategy',
      'Delivered crisp 3D navigation & logistics scenes ready for web and social',
      'Established a repeatable visual language for product launches',
    ],
  },
  {
    id: 'map-today',
    num: '02',
    title: '"MAP TODAY / WARN EARLIER" — Apparel & Campaign Visuals',
    category: 'Graphic & Apparel Design',
    duration: 'Campaign',
    gradient: 'from-amber-950 via-orange-900/80 to-slate-950',
    accent: 'text-amber-400',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
    challenge:
      'Create a bold, high-conversion visual awareness campaign spanning conceptual apparel mockups and structured commercial documentation.',
    workflow:
      'Engineered conceptual apparel mockups, high-contrast campaign typography, and cohesive commercial pitch templates.',
    impact: [
      'High-conversion conceptual apparel graphics with strong brand recall',
      'Unified visual identity across merchandise and commercial docs',
      'Rapid iteration from concept to production-ready assets',
    ],
  },
  {
    id: 'resolve-suite',
    num: '03',
    title: 'DaVinci Resolve Studio — Commercial Color Grading Suite',
    category: 'Color Science & HDR',
    duration: '00:45',
    gradient: 'from-cyan-950 via-slate-900 to-emerald-950',
    accent: 'text-cyan-400',
    tools: ['DaVinci Resolve Studio', 'Custom LUTs', 'HDR Workflows'],
    challenge:
      'Unify multi-camera commercial footage into a cohesive, emotionally compelling cinematic look aligned with client branding.',
    workflow:
      'Built clean node trees for primary balancing, skin-tone isolation, halation, custom LUT creation, and HDR delivery.',
    impact: [
      'Consistent broadcast-grade color across diverse lighting conditions',
      'Reusable brand LUTs accelerating repeat client deliveries',
      'Zero export bottlenecks via GPU-optimized render pipelines',
    ],
  },
  {
    id: 'ai-pipeline',
    num: '04',
    title: 'AI Generative Pre-Production Pipeline (-40% Turnaround)',
    category: 'AI & Emerging Tech',
    duration: 'Workflow',
    gradient: 'from-indigo-950 via-violet-950 to-slate-950',
    accent: 'text-indigo-400',
    tools: ['AI Prompt Engineering', 'Text-to-Video/Image', 'Premiere Pro'],
    challenge:
      'Eliminate slow traditional storyboarding and stock-footage bottlenecks in fast-paced commercial production cycles.',
    workflow:
      'Pioneered AI generative tools to rapidly craft visual storyboards, conceptual mockups, and supplemental B-roll before principal editing.',
    impact: [
      'Cut pre-production turnaround time by over 40%',
      'Faster creative director alignment before heavy 3D rendering',
      'Expanded visual possibilities on lean startup budgets',
    ],
  },
  {
    id: 'social-retention',
    num: '05',
    title: 'High-Retention Social & YouTube Editing (TikTok / Reels / YT)',
    category: 'Short & Long-Form NLE',
    duration: '00:58',
    gradient: 'from-slate-900 via-emerald-900/75 to-cyan-950',
    accent: 'text-emerald-300',
    tools: ['Premiere Pro', 'CapCut Pro', 'Photoshop Thumbnails'],
    challenge:
      'Capture attention in the first 2 seconds and sustain watch time across TikTok, Instagram Reels, and YouTube.',
    workflow:
      'Hybrid Adobe Creative Cloud + CapCut Pro workflow combining rhythmic pacing, sound design, 9:16/16:9 adaptation, and high-CTR thumbnails.',
    impact: [
      'Increased click-through rates and audience engagement for creators',
      'Rapid-turnaround delivery for high-frequency marketing calendars',
      'Cohesive audio mixing and dynamic kinetic captions',
    ],
  },
];

const MARQUEE_ROW_1 = [
  'DaVinci Resolve Studio (Color & Fusion)',
  'Adobe Premiere Pro',
  'Adobe After Effects',
  'CapCut Pro',
  'Adobe Photoshop',
  'Adobe Illustrator',
];

const MARQUEE_ROW_2 = [
  'Canva',
  'Adobe Express',
  'AI Prompt Engineering',
  'GPU & Rendering Pipeline Optimization',
  'HDR Workflows',
  'Sound Design & Mixing',
];

const ROLE_FIT_SKILLS = [
  {
    id: 'resolve',
    label: 'DaVinci Resolve Color Grading & HDR',
    weight: 18,
    proof: 'Node-based commercial grading, custom LUT creation & Fusion compositing.',
  },
  {
    id: 'ae3d',
    label: 'After Effects & 3D Motion Graphics',
    weight: 18,
    proof: 'Spearheaded Ambalay Maps 3D landmark navigation & logistics scenes.',
  },
  {
    id: 'social',
    label: 'Fast Social Turnaround (TikTok / Reels / YT)',
    weight: 16,
    proof: '2+ years agency/contractor rapid delivery with Premiere Pro & CapCut Pro.',
  },
  {
    id: 'ai',
    label: 'AI-Accelerated Pre-Production',
    weight: 16,
    proof: 'Cut pre-production time by 40%+ using AI storyboards, mockups & B-roll.',
  },
  {
    id: 'gpu',
    label: 'Hardware / GPU & Rendering Optimization',
    weight: 16,
    proof: 'BSc Electrical Engineering (AASTU ’27) background—zero pipeline bottlenecks.',
  },
  {
    id: 'design',
    label: 'Graphic, Thumbnail & Apparel Design',
    weight: 16,
    proof: 'Engineered "MAP TODAY WARN EARLIER" apparel mockups & high-CTR thumbnails.',
  },
];

const RECRUITER_CHIPS = [
  'Tell me about Ambalay Maps',
  'How do you cut pre-production by 40%?',
  'Why hire an Electrical Engineering student as a Video Editor?',
  'Walk me through your Resolve & AE workflow',
  'What are your strongest commercial results?',
];

// ============================================================================
// UTILITY FUNCTIONS: CLAMP, LERP, SMPTE TIMECODE, LOCAL CV FALLBACK
// ============================================================================

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

function formatSMPTE(progress) {
  const totalFrames = Math.floor(clamp(progress, 0, 1) * 24 * 120); // 2-minute timeline @ 24fps
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n) => String(n).padStart(2, '0');
  return `00:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

function getLocalCvAnswer(question) {
  const q = question.toLowerCase();
  if (q.includes('ambalay') || q.includes('3d')) {
    return {
      text: 'On the Ambalay Maps Project (Oct 2024 – Present), Surafiel spearheaded the promotional motion graphics scripts and 3D animation concepts. He designed dynamic 3D scenes illustrating landmark navigation and real-time logistics tracking, significantly elevating Ambalay Maps’ visual marketing strategy.',
      followUps: ['Walk me through your Resolve & AE workflow', 'How do you cut pre-production by 40%?'],
    };
  }
  if (q.includes('40%') || q.includes('ai') || q.includes('pre-production')) {
    return {
      text: 'Surafiel pioneers AI generative tools (text-to-image and text-to-video prompt engineering) to build visual storyboards, conceptual mockups, and supplemental B-roll upfront. This aligns creative teams immediately and cuts pre-production time by over 40%.',
      followUps: ['Why hire an Electrical Engineering student as a Video Editor?', 'Tell me about Ambalay Maps'],
    };
  }
  if (q.includes('electrical') || q.includes('engineering') || q.includes('gpu') || q.includes('hardware')) {
    return {
      text: 'Studying BSc in Electrical Engineering at Addis Ababa Science and Technology University (Expected 2027) gives Surafiel deep technical fluency in rendering pipelines, codecs, color science, and hardware/GPU optimization—meaning zero workflow bottlenecks and rock-solid delivery under tight deadlines.',
      followUps: ['What are your strongest commercial results?', 'Walk me through your Resolve & AE workflow'],
    };
  }
  if (q.includes('resolve') || q.includes('ae') || q.includes('workflow') || q.includes('color')) {
    return {
      text: 'Surafiel runs a seamless cinema-to-social pipeline: rapid assembly and retention pacing in Adobe Premiere Pro or CapCut Pro, 3D motion & compositing in After Effects, and node-based cinematic color grading, custom LUTs, and HDR finishing in DaVinci Resolve Studio.',
      followUps: ['Tell me about Ambalay Maps', 'What are your strongest commercial results?'],
    };
  }
  return {
    text: 'Across 4 years of hands-on production, Surafiel’s strongest commercial results include leading 3D promotional motion for Ambalay Maps, cutting pre-production time by 40%+ with AI workflows, engineering the "MAP TODAY WARN EARLIER" apparel campaign, and boosting creator CTR & engagement across TikTok, Reels, and YouTube.',
    followUps: ['Tell me about Ambalay Maps', 'How do you cut pre-production by 40%?'],
  };
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  // Theme & Navigation
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll Choreography State (driven by requestAnimationFrame)
  const [scrollState, setScrollState] = useState({
    scrollY: 0,
    smoothY: 0,
    pageProgress: 0,
    velocity: 0,
    heroProgress: 0,
    storyProgress: 0,
    horizontalProgress: 0,
    ctaProgress: 0,
    activeChapter: '00 // INTRO REEL',
  });
  const [reducedMotion, setReducedMotion] = useState(false);

  // Section Refs
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const horizontalRef = useRef(null);
  const ctaRef = useRef(null);

  // Manual Color Grading Override (Chapter 02)
  const [manualSliderPos, setManualSliderPos] = useState(null);
  const [lutPreset, setLutPreset] = useState('teal');
  const sliderBoxRef = useRef(null);
  const draggingSliderRef = useRef(false);

  // Modals
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Role-Fit Matcher State
  const [checkedSkills, setCheckedSkills] = useState(['resolve', 'ae3d', 'social', 'ai']);

  // Hiring Team Q&A State
  const [qaMessages, setQaMessages] = useState([
    {
      role: 'assistant',
      text: "Hello! I'm Surafiel's AI Interview Twin. Click any recruiter question below or ask your own to inspect his 4 years of video editing, DaVinci Resolve grading, 3D motion, and AI workflows.",
      followUps: ['Tell me about Ambalay Maps', 'How do you cut pre-production by 40%?'],
    },
  ]);
  const [qaInput, setQaInput] = useState('');
  const [qaLoading, setQaLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Contact & Copy State
  const [copiedField, setCopiedField] = useState('');
  const [interviewForm, setInterviewForm] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
  });
  const [interviewSent, setInterviewSent] = useState(false);

  // --------------------------------------------------------------------------
  // CONTINUOUS SCROLL PHYSICS ENGINE (requestAnimationFrame)
  // --------------------------------------------------------------------------

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let rafId = null;
    let currentSmoothY = window.scrollY;
    let lastSmoothY = window.scrollY;

    const getSectionProgress = (el, stickyMode = false) => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (stickyMode) {
        const scrollable = Math.max(1, rect.height - vh);
        return clamp(-rect.top / scrollable, 0, 1);
      }
      return clamp((vh - rect.top) / (vh + rect.height), 0, 1);
    };

    const tick = () => {
      const rawY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      // Smooth lerp toward raw scrollY
      currentSmoothY += (rawY - currentSmoothY) * (reducedMotion ? 1 : 0.12);
      const rawVelocity = currentSmoothY - lastSmoothY;
      lastSmoothY = currentSmoothY;
      const clampedVel = reducedMotion ? 0 : clamp(rawVelocity, -45, 45);

      const pageProgress = clamp(currentSmoothY / maxScroll, 0, 1);
      const heroProgress = getSectionProgress(heroRef.current, false);
      const storyProgress = getSectionProgress(storyRef.current, true);
      const horizontalProgress = getSectionProgress(horizontalRef.current, true);
      const ctaProgress = getSectionProgress(ctaRef.current, false);

      // Determine active chapter label for NLE HUD
      let activeChapter = '00 // KINETIC HERO';
      if (pageProgress > 0.86) activeChapter = '05 // SCHEDULE INTERVIEW';
      else if (pageProgress > 0.68) activeChapter = '04 // HIRING Q&A & FIT';
      else if (pageProgress > 0.56) activeChapter = '03 // TECHNICAL ARSENAL';
      else if (horizontalProgress > 0.02 && horizontalProgress < 0.99)
        activeChapter = '02 // HORIZONTAL SHOWCASE';
      else if (storyProgress > 0.02 && storyProgress < 0.99) {
        if (storyProgress < 0.34) activeChapter = '01A // AMBALAY MAPS 3D & AI';
        else if (storyProgress < 0.67) activeChapter = '01B // DAVINCI COLOR SCIENCE';
        else activeChapter = '01C // SOCIAL & APPAREL NLE';
      }

      setScrollState((prev) => {
        // Avoid unnecessary re-renders when completely idle
        if (
          Math.abs(prev.smoothY - currentSmoothY) < 0.08 &&
          Math.abs(prev.velocity - clampedVel) < 0.05 &&
          prev.activeChapter === activeChapter
        ) {
          return prev;
        }
        return {
          scrollY: rawY,
          smoothY: currentSmoothY,
          pageProgress,
          velocity: clampedVel,
          heroProgress,
          storyProgress,
          horizontalProgress,
          ctaProgress,
          activeChapter,
        };
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // --------------------------------------------------------------------------
  // MANUAL COLOR GRADING SLIDER HANDLERS
  // --------------------------------------------------------------------------

  const updateManualSlider = useCallback((clientX) => {
    if (!sliderBoxRef.current) return;
    const rect = sliderBoxRef.current.getBoundingClientRect();
    const pct = clamp(((clientX - rect.left) / rect.width) * 100, 4, 96);
    setManualSliderPos(pct);
  }, []);

  useEffect(() => {
    const onUp = () => {
      draggingSliderRef.current = false;
    };
    window.addEventListener('mouseup', onUp);
    return () => window.removeEventListener('mouseup', onUp);
  }, []);

  // Auto-scroll Q&A chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [qaMessages, qaLoading]);

  // --------------------------------------------------------------------------
  // GEMINI API HIRING TEAM Q&A (WITH EXPONENTIAL BACKOFF + LOCAL FALLBACK)
  // --------------------------------------------------------------------------

  const askInterviewTwin = async (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed || qaLoading) return;

    setQaMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setQaInput('');
    setQaLoading(true);

    const systemPrompt = `You are the AI Interview Twin for Surafiel Gejete Ganamo, Expert Video Editor, Colorist & Motion Graphics Designer in Addis Ababa, Ethiopia.
Answer the hiring manager's question concisely (2-4 crisp sentences), confidently, and strictly grounded in Surafiel's CV:
- 4 years hands-on multimedia production experience.
- Oct 2024–Present: Senior Video Editor & Motion Designer (Freelance/Consultant). Ambalay Maps Project (3D promotional motion graphics scripts, landmark navigation & logistics tracking). Pioneers AI generative tools for storyboards, mockups, B-roll cutting pre-production time by over 40%. Grades commercial footage in DaVinci Resolve Studio.
- Jun 2022–Sep 2024: Multimedia Designer & Editor (Digital Agency / Independent Contractor). Rapid-turnaround TikTok/Reels/YouTube edits & high-CTR thumbnails using Adobe Creative Cloud, CapCut Pro, Canva. Engineered "MAP TODAY WARN EARLIER" conceptual apparel mockups & commercial documentation templates.
- Technical Arsenal: DaVinci Resolve Studio (Color & Fusion), Adobe Premiere Pro, Adobe After Effects, CapCut Pro, Canva, Adobe Express, Adobe Photoshop, Adobe Illustrator, AI Prompt Engineering, Rendering Pipeline & GPU Optimization, HDR Workflows, Sound Design & Mixing.
- Education: BSc in Electrical Engineering (Expected 2027), Addis Ababa Science and Technology University.
- Contact: surafielgejete05@gmail.com | +251926427302.`;

    const apiKey = '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const fetchWithRetry = async (retries = 2, delay = 800) => {
      for (let i = 0; i <= retries; i++) {
        try {
          const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: trimmed }] }],
              systemInstruction: { parts: [{ text: systemPrompt }] },
            }),
          });
          if (!response.ok) throw new Error('API Error');
          const data = await response.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return text;
          throw new Error('Empty');
        } catch {
          if (i === retries) return null;
          await new Promise((res) => setTimeout(res, delay * Math.pow(2, i)));
        }
      }
      return null;
    };

    const geminiText = await fetchWithRetry();
    const fallback = getLocalCvAnswer(trimmed);

    setQaMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        text: geminiText || fallback.text,
        followUps: fallback.followUps,
      },
    ]);
    setQaLoading(false);
  };

  // --------------------------------------------------------------------------
  // DERIVED CHOREOGRAPHY VALUES
  // --------------------------------------------------------------------------

  const { smoothY, pageProgress, velocity, storyProgress, horizontalProgress, ctaProgress } =
    scrollState;

  // Hero Split Typography & 3D Tilt
  const heroSplitX = reducedMotion ? 0 : clamp(smoothY * 0.32, 0, 260);
  const heroCardScale = reducedMotion ? 1 : clamp(0.92 + (smoothY / 600) * 0.08, 0.92, 1.02);
  const heroCardTilt = reducedMotion ? 0 : clamp(8 - (smoothY / 420) * 8, 0, 8);

  // Story Stage Active Chapter (0, 1, 2)
  const activeStoryIndex = storyProgress < 0.34 ? 0 : storyProgress < 0.67 ? 1 : 2;
  const ch1Local = clamp(storyProgress / 0.34, 0, 1);
  const ch2Local = clamp((storyProgress - 0.34) / 0.33, 0, 1);
  const ch3Local = clamp((storyProgress - 0.67) / 0.33, 0, 1);

  // Color Grading Wipe: auto-scrubs with scroll unless user manually drags it
  const effectiveColorWipe =
    manualSliderPos !== null ? manualSliderPos : clamp(14 + ch2Local * 76, 10, 90);

  // Horizontal Showcase translation & velocity skew
  const horizontalShiftPct = reducedMotion ? 0 : horizontalProgress * 62;
  const velocitySkew = reducedMotion ? 0 : clamp(velocity * 0.14, -4.5, 4.5);

  // Dual Marquee scroll-driven offsets
  const marqueeOffset1 = reducedMotion ? 0 : -((smoothY * 0.25) % 900);
  const marqueeOffset2 = reducedMotion ? 0 : -450 + ((smoothY * 0.22) % 900);

  // Final CTA Scale (0.90 -> 1.0)
  const ctaScale = reducedMotion ? 1 : clamp(0.9 + ctaProgress * 0.12, 0.9, 1);

  // Role Fit Score
  const matchScore = ROLE_FIT_SKILLS.reduce(
    (sum, s) => (checkedSkills.includes(s.id) ? sum + s.weight : sum),
    0
  );

  const toggleSkill = (id) => {
    setCheckedSkills((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const copyText = (val, key) => {
    if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
    setCopiedField(key);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const lutThemes = {
    teal: {
      label: 'Commercial Teal & Amber',
      bg: 'from-amber-500 via-orange-600 to-teal-950',
      glow: 'rgba(251,191,36,0.72)',
    },
    tech: {
      label: 'Ambalay Tech Clean',
      bg: 'from-emerald-500 via-cyan-700 to-slate-950',
      glow: 'rgba(16,185,129,0.68)',
    },
    cinema: {
      label: 'Moody HDR Film',
      bg: 'from-indigo-600 via-slate-800 to-zinc-950',
      glow: 'rgba(129,140,248,0.65)',
    },
  };

  // Theme Tokens
  const bgPage = darkMode ? 'bg-[#06090F] text-slate-100' : 'bg-[#F8FAFC] text-slate-900';
  const cardBg = darkMode
    ? 'bg-slate-900/80 border-slate-800'
    : 'bg-white border-slate-200 shadow-sm';
  const muted = darkMode ? 'text-slate-400' : 'text-slate-600';
  const borderCol = darkMode ? 'border-slate-800/90' : 'border-slate-200';

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${bgPage}`}>
      {/* ====================================================================
          1. STICKY GLASS NAVIGATION
      ==================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-40 border-b backdrop-blur-xl transition-colors ${
          darkMode ? 'bg-[#06090F]/75 border-slate-800/80' : 'bg-white/80 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#reel" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 font-black text-sm flex items-center justify-center shadow-lg shadow-emerald-500/25">
              SG
            </span>
            <span className="font-black tracking-tight text-lg">
              SURAFIEL<span className="text-emerald-400">.</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
            {[
              { label: 'Reel', href: '#reel' },
              { label: 'Journey', href: '#journey' },
              { label: 'Showcase', href: '#showcase' },
              { label: 'Arsenal', href: '#arsenal' },
              { label: 'Ask AI', href: '#ask-ai' },
              { label: 'Hire Me', href: '#hire-me' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`transition-colors hover:text-emerald-400 ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Studio Theme"
              className={`p-2 rounded-xl border transition-colors ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="#hire-me"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/20 transition-transform hover:scale-[1.03]"
            >
              Book Interview
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-xl border ${borderCol}`}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className={`md:hidden border-t px-4 py-4 space-y-2 ${borderCol}`}>
            {['Reel', 'Journey', 'Showcase', 'Arsenal', 'Ask AI', 'Hire Me'].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase().replace(' ', '-')}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-bold hover:text-emerald-400"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ====================================================================
          2. KINETIC PARALLAX HERO (CONTINUOUS SCROLL-SPLIT TYPOGRAPHY & 3D DEPTH)
      ==================================================================== */}
      <section
        id="reel"
        ref={heroRef}
        className="relative pt-28 pb-20 lg:pt-32 lg:pb-28 overflow-hidden"
      >
        {/* Ambient Studio Radial Glow */}
        <div
          className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full blur-[130px] opacity-25 bg-gradient-to-r from-emerald-500 via-cyan-500 to-amber-500"
          style={{ transform: `translate3d(-50%, ${smoothY * 0.15}px, 0)` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Status Pill */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {PROFILE.title} • {PROFILE.location}
            </div>
          </div>

          {/* Oversized Scroll-Split Kinetic Display Typography */}
          <div className="text-center select-none overflow-hidden py-2">
            <h1
              className="text-5xl sm:text-7xl lg:text-[108px] font-black tracking-tighter leading-[0.9] will-change-transform"
              style={{
                transform: `translate3d(${-heroSplitX}px, 0, 0) skewX(${velocitySkew * 0.4}deg)`,
              }}
            >
              SURAFIEL
            </h1>
            <h1
              className="text-5xl sm:text-7xl lg:text-[108px] font-black tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-amber-300 will-change-transform"
              style={{
                transform: `translate3d(${heroSplitX}px, 0, 0) skewX(${-velocitySkew * 0.4}deg)`,
              }}
            >
              GANAMO
            </h1>
          </div>

          <p className={`max-w-2xl mx-auto text-center mt-5 text-sm sm:text-base lg:text-lg ${muted}`}>
            {PROFILE.summary}
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mt-7">
            <a
              href="#ask-ai"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl shadow-emerald-500/25 transition-transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4" />
              Interview My AI Twin
            </a>
            <button
              onClick={() => setShowreelOpen(true)}
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base border transition-transform hover:-translate-y-0.5 ${
                darkMode
                  ? 'bg-slate-900 border-slate-700 hover:bg-slate-800 text-white'
                  : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-900'
              }`}
            >
              <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              Watch Showreel
            </button>
          </div>

          {/* Centerpiece 3D-Tilting Showreel Preview + Multi-Depth Parallax Badges */}
          <div className="relative max-w-4xl mx-auto mt-12">
            <div
              onClick={() => setShowreelOpen(true)}
              className="cursor-pointer rounded-3xl border border-slate-700/80 bg-slate-900/90 p-3 sm:p-4 shadow-2xl will-change-transform"
              style={{
                transform: `perspective(1200px) rotateX(${heroCardTilt}deg) scale(${heroCardScale})`,
              }}
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-slate-950 via-emerald-950/90 to-cyan-950 flex flex-col justify-between p-5 sm:p-7">
                <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300">
                  <span className="px-2.5 py-1 rounded bg-black/60 border border-emerald-500/30">
                    ● LIVE STUDIO REEL • 4K HDR
                  </span>
                  <span className="text-slate-300">24.00 FPS • RESOLVE + AE</span>
                </div>

                <div className="flex flex-col items-center justify-center my-auto text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-slate-950 ml-1" />
                  </div>
                  <p className="mt-3 text-sm sm:text-base font-bold text-white">
                    Click to Launch Interactive Showreel Breakdown
                  </p>
                </div>

                <div className="grid grid-cols-12 gap-1.5 h-2">
                  <div className="col-span-4 rounded bg-emerald-500" />
                  <div className="col-span-3 rounded bg-cyan-400" />
                  <div className="col-span-5 rounded bg-amber-400" />
                </div>
              </div>
            </div>

            {/* 4 Multi-Depth Floating Parallax Stat Badges */}
            <div
              className="hidden lg:flex items-center gap-2.5 absolute -left-12 top-12 px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-2xl will-change-transform"
              style={{ transform: `translate3d(0, ${-smoothY * 0.14}px, 0)` }}
            >
              <Film className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="text-xs font-extrabold text-white">4+ Years Experience</p>
                <p className="text-[10px] text-slate-400">Commercial &amp; Social</p>
              </div>
            </div>

            <div
              className="hidden lg:flex items-center gap-2.5 absolute -right-12 top-16 px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-2xl will-change-transform"
              style={{ transform: `translate3d(0, ${-smoothY * 0.22}px, 0)` }}
            >
              <Zap className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-xs font-extrabold text-white">40%+ Faster AI Pre-Prod</p>
                <p className="text-[10px] text-slate-400">Storyboards &amp; B-Roll</p>
              </div>
            </div>

            <div
              className="hidden lg:flex items-center gap-2.5 absolute -left-8 bottom-10 px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-2xl will-change-transform"
              style={{ transform: `translate3d(0, ${smoothY * 0.08}px, 0)` }}
            >
              <Palette className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-xs font-extrabold text-white">DaVinci Resolve Studio</p>
                <p className="text-[10px] text-slate-400">Color Science &amp; Fusion</p>
              </div>
            </div>

            <div
              className="hidden lg:flex items-center gap-2.5 absolute -right-8 bottom-8 px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-2xl will-change-transform"
              style={{ transform: `translate3d(0, ${smoothY * 0.12}px, 0)` }}
            >
              <GraduationCap className="w-5 h-5 text-indigo-400" />
              <div>
                <p className="text-xs font-extrabold text-white">BSc Electrical Eng. &apos;27</p>
                <p className="text-[10px] text-slate-400">GPU &amp; Pipeline Mastery</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. PINNED STICKY SCROLL-SCRUBBED STORY STAGE ("THE CRAFT IN MOTION")
      ==================================================================== */}
      <section
        id="journey"
        ref={storyRef}
        className={`relative border-y ${borderCol} lg:min-h-[260vh]`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Scroll-Scrubbed Career &amp; Craft
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight">
              The Craft in Motion
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Scrolling Narrative Chapters */}
            <div className="lg:col-span-5 space-y-10 lg:space-y-44 lg:pb-32">
              {STORY_CHAPTERS.map((ch, idx) => {
                const isActive = activeStoryIndex === idx;
                return (
                  <div
                    key={ch.id}
                    className={`rounded-3xl border p-6 sm:p-7 transition-all duration-500 ${
                      isActive
                        ? darkMode
                          ? 'bg-slate-900 border-emerald-500/60 shadow-2xl shadow-emerald-500/10 scale-[1.01]'
                          : 'bg-white border-emerald-500 shadow-xl scale-[1.01]'
                        : darkMode
                        ? 'bg-slate-900/40 border-slate-800/70 opacity-65'
                        : 'bg-white/70 border-slate-200 opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-[11px] font-extrabold">
                        CHAPTER {ch.num} • {ch.period}
                      </span>
                    </div>
                    <h3 className="text-2xl font-extrabold">{ch.title}</h3>
                    <p className="text-xs font-bold text-emerald-400 mt-1">
                      {ch.role} — {ch.org}
                    </p>
                    <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{ch.desc}</p>
                    <ul className="mt-4 space-y-2">
                      {ch.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Right Pinned Interactive Studio Monitor */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 text-white p-4 sm:p-6 shadow-2xl overflow-hidden">
                {/* Monitor Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      {STORY_CHAPTERS[activeStoryIndex].badge}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                    <span>SCROLL PROGRESS:</span>
                    <span className="text-white font-bold">
                      {Math.round(storyProgress * 100)}%
                    </span>
                  </div>
                </div>

                {/* MONITOR VIEW 1: AMBALAY MAPS 3D ROUTE & MOTION KEYFRAME VISUALIZER */}
                {activeStoryIndex === 0 && (
                  <div className="space-y-4">
                    <div className="relative aspect-video rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center">
                      {/* 3D Perspective Grid */}
                      <div
                        className="absolute inset-0 opacity-35"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, rgba(16,185,129,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.45) 1px, transparent 1px)',
                          backgroundSize: '34px 34px',
                          transform: `perspective(480px) rotateX(58deg) translateY(${
                            ch1Local * 35
                          }px) scale(1.45)`,
                        }}
                      />
                      <svg viewBox="0 0 600 320" className="relative z-10 w-full h-full">
                        <path
                          d="M 70 240 Q 200 95, 320 165 T 530 85"
                          fill="none"
                          stroke="#10B981"
                          strokeWidth="4"
                          strokeDasharray="620"
                          strokeDashoffset={Math.max(0, 620 - ch1Local * 620)}
                        />
                        <circle cx="70" cy="240" r="7" fill="#10B981" />
                        <text x="84" y="244" fill="#E2E8F0" fontSize="11" fontWeight="bold">
                          ADDIS ABABA HUB
                        </text>
                        <circle cx="320" cy="165" r="7" fill="#38BDF8" />
                        <text x="334" y="169" fill="#BAE6FD" fontSize="11" fontWeight="bold">
                          3D LANDMARK NODE
                        </text>
                        <circle cx="530" cy="85" r="8" fill="#FBBF24" />
                        <text x="410" y="68" fill="#FDE68A" fontSize="11" fontWeight="bold">
                          LOGISTICS TRACKED
                        </text>
                      </svg>
                      <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-black/75 border border-emerald-500/30 text-[11px] font-mono text-emerald-300 flex items-center gap-1.5">
                        <Navigation className="w-3.5 h-3.5" />
                        AMBALAY_MAPS_3D_CAMERA.AEP • KEYFRAME {Math.round(ch1Local * 100)}%
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono">
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-emerald-400 font-bold block">-40% TIME</span>
                        AI Storyboards
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-cyan-400 font-bold block">3D ROUTE</span>
                        After Effects
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-amber-400 font-bold block">4K GRADE</span>
                        Resolve Studio
                      </div>
                    </div>
                  </div>
                )}

                {/* MONITOR VIEW 2: SCROLL-SCRUBBED + DRAGGABLE COLOR GRADING WIPE */}
                {activeStoryIndex === 1 && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-slate-400">
                        Auto-scrubs with scroll — or drag manually:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(lutThemes).map(([key, val]) => (
                          <button
                            key={key}
                            onClick={() => setLutPreset(key)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                              lutPreset === key
                                ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                            }`}
                          >
                            {val.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div
                      ref={sliderBoxRef}
                      onMouseDown={(e) => {
                        draggingSliderRef.current = true;
                        updateManualSlider(e.clientX);
                      }}
                      onMouseMove={(e) => {
                        if (draggingSliderRef.current) updateManualSlider(e.clientX);
                      }}
                      onTouchStart={(e) => updateManualSlider(e.touches[0].clientX)}
                      onTouchMove={(e) => updateManualSlider(e.touches[0].clientX)}
                      className="relative aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none border border-slate-700"
                    >
                      {/* Graded Side */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${lutThemes[lutPreset].bg}`}>
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `radial-gradient(circle at 28% 35%, ${lutThemes[lutPreset].glow}, transparent 58%)`,
                          }}
                        />
                        <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                          <circle cx="230" cy="145" r="55" fill="#FDE047" opacity="0.9" />
                          <path d="M0 320 L180 205 L360 285 L540 165 L710 265 L800 215 L800 450 L0 450 Z" fill="#0F172A" opacity="0.82" />
                          <path d="M0 365 L240 265 L450 340 L650 245 L800 315 L800 450 L0 450 Z" fill="#020617" />
                        </svg>
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-emerald-500 text-slate-950 text-[11px] font-extrabold">
                          AFTER: {lutThemes[lutPreset].label}
                        </span>
                      </div>

                      {/* Raw LOG Side */}
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ clipPath: `inset(0 ${100 - effectiveColorWipe}% 0 0)` }}
                      >
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${lutThemes[lutPreset].bg} filter grayscale-[82%] contrast-[56%] brightness-[112%] saturate-[35%]`}
                        >
                          <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                            <circle cx="230" cy="145" r="55" fill="#FDE047" opacity="0.9" />
                            <path d="M0 320 L180 205 L360 285 L540 165 L710 265 L800 215 L800 450 L0 450 Z" fill="#0F172A" opacity="0.82" />
                            <path d="M0 365 L240 265 L450 340 L650 245 L800 315 L800 450 L0 450 Z" fill="#020617" />
                          </svg>
                        </div>
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/90 text-slate-200 text-[11px] font-bold">
                          BEFORE: RAW LOG
                        </span>
                      </div>

                      {/* Wipe Handle */}
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-white z-20"
                        style={{ left: `${effectiveColorWipe}%` }}
                      >
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-slate-950 border-2 border-emerald-500 shadow-xl flex items-center justify-center">
                          <Sliders className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* MONITOR VIEW 3: MULTI-TRACK NLE TIMELINE + 9:16 & 16:9 PREVIEW */}
                {activeStoryIndex === 2 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-12 gap-3">
                      <div className="col-span-8 rounded-xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 border border-slate-800 p-4 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
                          <span className="inline-flex items-center gap-1">
                            <Monitor className="w-3 h-3" /> 16:9 YOUTUBE MASTER
                          </span>
                          <span>HIGH-CTR THUMBNAIL</span>
                        </div>
                        <p className="text-sm font-extrabold text-white my-4">
                          &ldquo;MAP TODAY / WARN EARLIER&rdquo; Campaign &amp; Creator Cuts
                        </p>
                        <span className="text-[10px] font-mono text-slate-400">
                          Premiere Pro • Photoshop • Illustrator
                        </span>
                      </div>

                      <div className="col-span-4 rounded-xl bg-gradient-to-b from-amber-950/90 via-slate-900 to-slate-950 border border-amber-500/30 p-3 flex flex-col justify-between text-center">
                        <span className="inline-flex items-center justify-center gap-1 text-[10px] font-mono text-amber-300">
                          <Smartphone className="w-3 h-3" /> 9:16 REELS
                        </span>
                        <span className="text-xs font-black text-white">RETENTION HOOK</span>
                        <span className="text-[10px] text-amber-400 font-bold">CapCut Pro</span>
                      </div>
                    </div>

                    {/* Scroll-Scrubbed Multi-Track NLE */}
                    <div className="relative rounded-xl bg-slate-900 border border-slate-800 p-3.5 overflow-hidden">
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-emerald-400 z-20"
                        style={{ left: `${clamp(8 + ch3Local * 84, 8, 92)}%` }}
                      >
                        <div className="w-2.5 h-2.5 -ml-[4px] bg-emerald-400 rounded-b" />
                      </div>
                      <div className="space-y-2 text-[10px] font-mono">
                        <div className="flex items-center gap-2">
                          <span className="w-6 text-slate-500">V3</span>
                          <div className="flex-1 h-6 rounded bg-amber-600/80 px-2 flex items-center">
                            Apparel Mockups &amp; Kinetic Captions
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-6 text-slate-500">V2</span>
                          <div className="flex-1 h-6 rounded bg-emerald-600/80 px-2 flex items-center">
                            B-Roll + Retention Pattern Interrupts
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-6 text-slate-500">A1</span>
                          <div className="flex-1 h-6 rounded bg-cyan-700/80 px-2 flex items-center">
                            SFX Risers + Broadcast Audio Mix (-14 LUFS)
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. SCROLL-DRIVEN HORIZONTAL GLIDE SHOWCASE (PINNED HORIZONTAL TRACK)
      ==================================================================== */}
      <section id="showcase" ref={horizontalRef} className="relative lg:h-[240vh]">
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-16 lg:py-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                Vertical Scroll → Horizontal Glide
              </span>
              <h2 className="mt-1 text-3xl sm:text-5xl font-black tracking-tight">
                Featured Case Studies
              </h2>
            </div>
            <p className={`text-xs sm:text-sm font-mono ${muted}`}>
              Click any card to open full breakdown
            </p>
          </div>

          {/* Desktop Scroll-Driven Horizontal Track / Mobile Swipe Rail */}
          <div className="w-full overflow-x-auto lg:overflow-visible px-4 sm:px-6 lg:px-12 pb-4">
            <div
              className="flex gap-6 w-max will-change-transform"
              style={{
                transform: `translate3d(-${horizontalShiftPct}%, 0, 0) skewX(${velocitySkew}deg)`,
              }}
            >
              {SHOWCASE_PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  className={`w-[320px] sm:w-[400px] lg:w-[430px] shrink-0 rounded-3xl border overflow-hidden cursor-pointer group transition-transform duration-300 hover:-translate-y-2 ${cardBg}`}
                >
                  <div
                    className={`h-52 bg-gradient-to-br ${proj.gradient} p-6 flex flex-col justify-between relative overflow-hidden`}
                  >
                    <div className="flex items-center justify-between z-10">
                      <span className="px-2.5 py-1 rounded-md bg-black/55 text-white text-[11px] font-bold">
                        {proj.num} • {proj.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-black/55 text-emerald-300 text-[11px] font-mono">
                        {proj.duration}
                      </span>
                    </div>
                    <div className="z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white/90 group-hover:text-emerald-300">
                        Inspect Breakdown <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-extrabold leading-snug group-hover:text-emerald-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className={`mt-2 text-xs sm:text-sm line-clamp-2 ${muted}`}>
                      {proj.challenge}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.tools.map((t) => (
                        <span
                          key={t}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                            darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. DUAL-DIRECTION SCROLL-VELOCITY MARQUEE (TECHNICAL ARSENAL)
      ==================================================================== */}
      <section
        id="arsenal"
        className={`py-16 border-y overflow-hidden space-y-4 ${borderCol} ${
          darkMode ? 'bg-slate-950/70' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Technical Arsenal &amp; Core Competencies
          </span>
          <span className={`text-xs font-mono ${muted}`}>SCROLL-REACTIVE VELOCITY</span>
        </div>

        {/* Row 1: Glides Left */}
        <div
          className="flex gap-4 w-max will-change-transform"
          style={{
            transform: `translate3d(${marqueeOffset1}px, 0, 0) skewX(${velocitySkew * 0.6}deg)`,
          }}
        >
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
            <span
              key={idx}
              className={`px-5 py-2.5 rounded-2xl border text-sm font-extrabold whitespace-nowrap flex items-center gap-2 ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-200'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {item}
            </span>
          ))}
        </div>

        {/* Row 2: Glides Right */}
        <div
          className="flex gap-4 w-max will-change-transform"
          style={{
            transform: `translate3d(${marqueeOffset2}px, 0, 0) skewX(${-velocitySkew * 0.6}deg)`,
          }}
        >
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
            <span
              key={idx}
              className={`px-5 py-2.5 rounded-2xl border text-sm font-extrabold whitespace-nowrap flex items-center gap-2 ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-cyan-300'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ====================================================================
          6. INTERACTIVE HIRING TEAM Q&A + LIVE ROLE-FIT MATCHER
      ==================================================================== */}
      <section id="ask-ai" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Bot className="w-3.5 h-3.5" /> Built for Recruiters &amp; Creative Directors
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight">
              Role-Fit Matcher &amp; AI Interview Twin
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Interactive Role-Fit Checklist */}
            <div className={`lg:col-span-5 rounded-3xl border p-6 sm:p-7 space-y-5 ${cardBg}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-extrabold">Live Role-Fit Matcher</h3>
                  <p className={`text-xs mt-1 ${muted}`}>
                    Check the skills your team is hiring for to see instant CV proof.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-3xl font-black text-emerald-400">{matchScore}%</span>
                  <span className={`block text-[10px] font-bold uppercase ${muted}`}>Match</span>
                </div>
              </div>

              {/* Animated Match Meter */}
              <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-amber-400 transition-all duration-500"
                  style={{ width: `${matchScore}%` }}
                />
              </div>

              <div className="space-y-2.5">
                {ROLE_FIT_SKILLS.map((skill) => {
                  const active = checkedSkills.includes(skill.id);
                  return (
                    <label
                      key={skill.id}
                      className={`block p-3.5 rounded-2xl border cursor-pointer transition-all ${
                        active
                          ? 'border-emerald-500/60 bg-emerald-500/10'
                          : darkMode
                          ? 'border-slate-800 hover:border-slate-700'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleSkill(skill.id)}
                            className="w-4 h-4 accent-emerald-500 rounded"
                          />
                          <span className="text-sm font-bold">{skill.label}</span>
                        </div>
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-emerald-400' : 'text-slate-600'
                          }`}
                        />
                      </div>
                      {active && (
                        <p className={`mt-1.5 pl-6 text-xs ${muted}`}>{skill.proof}</p>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Live Interactive Hiring Q&A Chat */}
            <div className={`lg:col-span-7 rounded-3xl border overflow-hidden shadow-2xl ${cardBg}`}>
              <div className={`p-4 sm:p-5 border-b ${borderCol}`}>
                <p className={`text-[11px] font-bold uppercase tracking-wider mb-2.5 ${muted}`}>
                  One-Click Recruiter Questions:
                </p>
                <div className="flex flex-wrap gap-2">
                  {RECRUITER_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      onClick={() => askInterviewTwin(chip)}
                      disabled={qaLoading}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all hover:-translate-y-0.5 ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-slate-200 hover:border-emerald-500/60 hover:text-emerald-300'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-500'
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 sm:p-6 h-[340px] overflow-y-auto space-y-4">
                {qaMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 ${
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-emerald-500 text-slate-950 font-semibold'
                          : darkMode
                          ? 'bg-slate-950 border border-slate-800 text-slate-200'
                          : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      <p>{msg.text}</p>
                      {msg.followUps && (
                        <div className="mt-2.5 pt-2 border-t border-slate-700/40 flex flex-wrap gap-1.5">
                          {msg.followUps.map((f) => (
                            <button
                              key={f}
                              onClick={() => askInterviewTwin(f)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                            >
                              {f} <ChevronRight className="w-3 h-3" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {msg.role === 'user' && (
                      <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
                {qaLoading && (
                  <div className="text-xs font-mono text-emerald-400 animate-pulse">
                    Surafiel&apos;s AI Twin is answering...
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askInterviewTwin(qaInput);
                }}
                className={`p-4 border-t flex items-center gap-2 ${borderCol}`}
              >
                <input
                  type="text"
                  value={qaInput}
                  onChange={(e) => setQaInput(e.target.value)}
                  placeholder="Ask any interview question about Surafiel..."
                  className={`flex-1 px-4 py-3 rounded-xl text-sm border focus:outline-none focus:border-emerald-500 ${
                    darkMode
                      ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
                      : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                />
                <button
                  type="submit"
                  disabled={qaLoading || !qaInput.trim()}
                  className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-950 font-extrabold text-sm inline-flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Ask</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. SCROLL-EXPANDING FINAL CTA & DIRECT CONTACT CARD
      ==================================================================== */}
      <section id="hire-me" ref={ctaRef} className="pb-28 pt-6 px-4 sm:px-6 lg:px-8">
        <div
          className="max-w-6xl mx-auto rounded-[2rem] bg-slate-900 border border-slate-800 text-white p-7 sm:p-12 shadow-2xl will-change-transform"
          style={{ transform: `scale(${ctaScale})` }}
        >
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                Ready for Immediate Impact
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Let&apos;s Elevate Your Visual Brand Together.
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                {PROFILE.education}
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => copyText(PROFILE.email, 'email')}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-medium truncate">
                    <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                    {PROFILE.email}
                  </span>
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                <button
                  onClick={() => copyText(PROFILE.phone, 'phone')}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                    {PROFILE.phone}
                  </span>
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-sm text-slate-300">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  {PROFILE.location}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {interviewSent ? (
                <div className="p-8 rounded-2xl bg-slate-950 border border-emerald-500/40 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h3 className="text-2xl font-extrabold">Interview Brief Received!</h3>
                  <p className="text-sm text-slate-400">
                    Thanks, {interviewForm.name}. Surafiel will reply to{' '}
                    <span className="text-emerald-400">{interviewForm.email}</span> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setInterviewSent(false);
                      setInterviewForm({ name: '', company: '', email: '', message: '' });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-800 text-xs font-bold hover:bg-slate-700"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Send Another Brief
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!interviewForm.name || !interviewForm.email) return;
                    setInterviewSent(true);
                  }}
                  className="space-y-3.5"
                >
                  <h3 className="text-lg font-extrabold">Schedule an Interview / Send Brief</h3>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={interviewForm.name}
                      onChange={(e) =>
                        setInterviewForm({ ...interviewForm, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-emerald-500"
                    />
                    <input
                      type="text"
                      placeholder="Company / Studio"
                      value={interviewForm.company}
                      onChange={(e) =>
                        setInterviewForm({ ...interviewForm, company: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="Work Email *"
                    value={interviewForm.email}
                    onChange={(e) =>
                      setInterviewForm({ ...interviewForm, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <textarea
                    rows={3}
                    placeholder="Role details, test edit link, or preferred interview slot..."
                    value={interviewForm.message}
                    onChange={(e) =>
                      setInterviewForm({ ...interviewForm, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-colors"
                  >
                    Schedule Interview with Surafiel
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          PERSISTENT CINEMA NLE PLAYHEAD HUD (BOTTOM EDGE)
      ==================================================================== */}
      <div
        className={`fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-xl px-4 py-2 ${
          darkMode ? 'bg-[#06090F]/85 border-slate-800' : 'bg-white/90 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-[11px] font-mono">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-emerald-400">{formatSMPTE(pageProgress)}</span>
            <span className={`hidden sm:inline ${muted}`}>| {scrollState.activeChapter}</span>
          </div>

          {/* Live Scrubbing Playhead Bar */}
          <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden max-w-md">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-400"
              style={{ width: `${Math.round(pageProgress * 100)}%` }}
            />
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-slate-400 shrink-0">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>VEL: {Math.abs(velocity).toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* ====================================================================
          SHOWREEL MODAL
      ==================================================================== */}
      {showreelOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowreelOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-700 text-white overflow-hidden shadow-2xl"
          >
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Film className="w-5 h-5 text-emerald-400" />
                <span className="font-extrabold">Surafiel Ganamo — 2026 Studio Showreel</span>
              </div>
              <button
                onClick={() => setShowreelOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-950 flex flex-col items-center justify-center p-8 text-center">
              <Sparkles className="w-10 h-10 text-emerald-400 mb-3" />
              <h3 className="text-xl sm:text-2xl font-black">
                Ambalay Maps 3D • DaVinci Resolve HDR • Creator Reels
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md mt-2">
                Replace this preview frame with your YouTube, Vimeo, or Google Drive showreel
                embed URL to stream your master 4K cut directly.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          PROJECT BREAKDOWN LIGHTBOX MODAL
      ==================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-slate-900 border border-slate-700 text-white overflow-hidden shadow-2xl"
          >
            <div
              className={`p-6 bg-gradient-to-br ${selectedProject.gradient} flex items-start justify-between gap-4`}
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  {selectedProject.category} • {selectedProject.duration}
                </span>
                <h3 className="text-2xl font-extrabold mt-1">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl bg-black/40 hover:bg-black/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Challenge
                </h4>
                <p className="text-sm text-slate-200 mt-1">{selectedProject.challenge}</p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Workflow
                </h4>
                <p className="text-sm text-slate-200 mt-1">{selectedProject.workflow}</p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Impact &amp; Results
                </h4>
                <ul className="space-y-2">
                  {selectedProject.impact.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-emerald-400 font-semibold"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}