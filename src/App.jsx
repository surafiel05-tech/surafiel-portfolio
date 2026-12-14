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
  Palette,
  Bot,
  User,
  Copy,
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  Zap,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  Clock,
  Wand2,
  Calendar,
  ExternalLink,
} from 'lucide-react';

// ============================================================================
// CORE PORTFOLIO DATA & VERIFIED LINKS
// ============================================================================

const PROFILE = {
  name: 'Surafiel Gejete Ganamo',
  role: 'Video Editor, Colorist & 3D Motion Designer',
  location: 'Addis Ababa, Ethiopia (UTC+3)',
  email: 'surafielgejete05@gmail.com',
  phone: '+251926427302',
  education: "BSc Electrical Engineering, AASTU (Expected '27)",
  summary:
    'a Video Editor, Colorist & 3D Motion Designer with 4+ years of experience crafting commercial spots, DaVinci Resolve color grades, 3D motion promos, and AI-accelerated visual stories.',
};

const SHOWREEL_VIDEO_URL = 'https://www.youtube.com/embed/5de-l__Nbmo';
const SHOWREEL_WATCH_URL = 'https://youtu.be/5de-l__Nbmo';

const TIMELINE_SECTIONS = [
  { id: 'hero', code: '01', label: 'Showreel' },
  { id: 'clients', code: '02', label: 'Clients' },
  { id: 'journey', code: '03', label: 'Journey' },
  { id: 'color-lab', code: '04', label: 'Color Lab' },
  { id: 'showcase', code: '05', label: 'Showcase' },
  { id: 'role-fit', code: '06', label: 'Role Fit' },
  { id: 'hire', code: '07', label: 'Hire' },
];

const COLLABORATORS = [
  {
    id: 'yonas-moh',
    name: 'Yonas Moh',
    role: 'High-Retention YouTube & Shorts Editing',
    summary: 'Long-form storytelling, 9:16 Reels/Shorts hooks & kinetic captions for 579K+ subscribers',
    badge: 'Creator & Educator',
    badgeStyle: 'bg-amber-100 text-amber-800',
    imageUrl: 'https://i.ytimg.com/vi/Z-octK4qABs/hqdefault.jpg',
    fallbackUrl: 'https://www.google.com/s2/favicons?domain=khilx.academy&sz=128',
    initials: 'YM',
    accentBg: 'from-amber-500 to-orange-600',
    profileUrl: 'https://www.youtube.com/@yonasmoh',
    aiPrompt: 'What kind of videos did you edit for Yonas Moh?',
  },
  {
    id: 'arif-studios',
    name: 'Arif Studios Production',
    role: 'Commercial Post-Production & Color Grading',
    summary: 'DaVinci Resolve Studio color grading, broadcast audio mixing & campaign delivery',
    badge: 'Production House',
    badgeStyle: 'bg-emerald-100 text-emerald-800',
    customLogo: 'arif-studios',
    initials: 'AS',
    accentBg: 'from-indigo-700 to-violet-900',
    profileUrl: 'https://arifstudios.cloud',
    aiPrompt: 'Tell me about your work with Arif Studios Production.',
  },
  {
    id: 'ambalay-maps',
    name: 'AmbaLay Maps',
    role: '3D Motion Graphics & Promo Direction',
    summary: '3D landmark navigation animations & real-time logistics tracking promos',
    badge: 'Mapping & Tech Platform',
    badgeStyle: 'bg-violet-100 text-violet-800',
    imageUrl: 'https://i.ytimg.com/vi/5de-l__Nbmo/hqdefault.jpg',
    fallbackUrl: 'https://i.ytimg.com/vi/1XGS6LSpyno/hqdefault.jpg',
    initials: 'AM',
    accentBg: 'from-violet-600 to-indigo-700',
    profileUrl: 'https://launch.et/product/ambalay-maps',
    aiPrompt: 'Tell me about the 3D motion graphics promo you built for AmbaLay Maps.',
  },
  {
    id: 'janderebaw-media',
    name: 'Janderebaw Media',
    role: 'Visual Storytelling & Media Post-Production',
    summary: 'Broadcast-ready pacing, motion packages & social cutdowns for 380K+ subscribers',
    badge: 'Digital Media Network',
    badgeStyle: 'bg-fuchsia-100 text-fuchsia-800',
    imageUrl: 'https://i.ytimg.com/vi/cuUCqkAbByY/hqdefault.jpg',
    fallbackUrl: 'https://i.ytimg.com/vi/MAhmkNu2X0g/hqdefault.jpg',
    initials: 'JM',
    accentBg: 'from-fuchsia-600 to-purple-700',
    profileUrl: 'https://www.youtube.com/@janderebaw_media',
    aiPrompt: 'What did you create for Janderebaw Media?',
  },
];

const JOURNEY_MILESTONES = [
  {
    id: 'm1',
    year: '2022',
    title: 'Foundations in Editing & Visual Storytelling',
    subtitle: 'Freelance Social & Commercial Cuts',
    summary:
      'Launched hands-on multimedia production delivering crisp narrative edits, sound design, and social cutdowns.',
    workflow:
      'Built repeatable Premiere Pro & CapCut Pro templates with rhythmic cuts, kinetic typography, and -14 LUFS loudness mastering.',
    tools: ['Premiere Pro', 'CapCut Pro', 'Photoshop', 'Sound Design'],
    impact: 'Delivered 50+ rapid-turnaround social and promo edits with consistent visual polish.',
  },
  {
    id: 'm2',
    year: '2023',
    title: 'DaVinci Resolve Studio & Color Science Mastery',
    subtitle: 'Arif Studios Production & Commercial Grading',
    summary:
      'Transitioned into node-based color grading, skin-tone isolation, and custom brand LUT creation for studio campaigns.',
    workflow:
      'Engineered clean DaVinci Wide Gamut node trees combining CST transforms, halation/film grain, and Fusion compositing.',
    tools: ['DaVinci Resolve Studio', 'Fusion VFX', 'Custom LUTs', 'HDR Finishing'],
    impact: 'Elevated flat RAW LOG camera footage into repeatable, broadcast-ready cinema looks.',
  },
  {
    id: 'm3',
    year: '2024 – 2025',
    title: '3D Motion Graphics & High-Retention Creator Growth',
    subtitle: 'AmbaLay Maps · Yonas Moh · Janderebaw Media',
    summary:
      'Spearheaded 3D promotional motion graphics for tech startups and high-retention YouTube/Shorts ecosystems.',
    workflow:
      'Combined After Effects 3D camera tracking and map animations with 2-second visual hooks and punchy SFX risers.',
    tools: ['After Effects 3D', 'Premiere Pro', 'Motion Packages', 'Retention Pacing'],
    impact: 'Supported channels and platforms reaching 950K+ combined subscribers and tech users.',
  },
  {
    id: 'm4',
    year: '2026 – Present',
    title: 'AI-Accelerated Post-Production & Engineering Pipeline',
    subtitle: "AASTU Electrical Engineering ('27) · AI Workflow Lead",
    summary:
      'Merged generative AI storyboarding with GPU-optimized rendering pipelines for remote global agencies and studios.',
    workflow:
      'Integrated text-to-image/video pre-visualization to align creative directors before locking timelines, eliminating rework.',
    tools: ['AI Storyboarding', 'GPU Pipeline Optimization', 'DaVinci Resolve', 'After Effects'],
    impact: 'Cut pre-production alignment time by 40%+ with zero render bottlenecks under tight deadlines.',
  },
];

const LUT_PRESETS = {
  crisp: {
    label: 'Commercial Crisp',
    desc: 'Clean, neutral commercial contrast with lifted highlights, balanced terracotta rock warmth, and broadcast-safe saturation.',
    filter: 'contrast(1.18) saturate(1.22) brightness(1.04)',
    scopes: {
      r: [68, 76, 82, 74, 70, 64],
      g: [60, 66, 72, 68, 62, 58],
      b: [54, 60, 64, 58, 56, 52],
    },
  },
  teal: {
    label: 'Cinema Teal & Amber',
    desc: 'Golden-hour blockbuster color separation—rich amber highlights across Lalibela stonework paired with deep shadow contrast.',
    filter: 'contrast(1.28) saturate(1.38) sepia(0.14) hue-rotate(-6deg) brightness(1.02)',
    scopes: {
      r: [78, 86, 92, 84, 76, 72],
      g: [58, 64, 70, 62, 58, 54],
      b: [64, 72, 78, 70, 66, 60],
    },
  },
  violet: {
    label: 'Editorial Violet',
    desc: 'Stylized luxury & tech-brand grade with cool twilight shadows, velvety midtones, and luminous sunset rim light.',
    filter: 'contrast(1.24) saturate(1.3) hue-rotate(12deg) brightness(0.98)',
    scopes: {
      r: [72, 78, 84, 76, 72, 68],
      g: [48, 54, 58, 52, 50, 46],
      b: [80, 86, 90, 84, 78, 74],
    },
  },
};

const PORTFOLIO_CATEGORIES = ['All', 'Motion Graphics', 'Color Grading', 'Commercial & Social', 'AI Production'];

const PORTFOLIO_PROJECTS = [
  {
    id: 'ambalay-3d',
    title: 'AmbaLay Maps 3D Promo',
    category: 'Motion Graphics',
    duration: '01:15',
    gradient: 'from-violet-600 via-indigo-700 to-purple-900',
    brief:
      'Spearheaded promotional motion graphics scripts and 3D animation scenes illustrating landmark navigation and real-time logistics tracking for AmbaLay Maps.',
    tools: ['After Effects', '3D Motion Graphics', 'DaVinci Resolve'],
    results: [
      'Designed 3D map camera flythroughs and landmark callouts tailored for Ethiopian urban routing.',
      'Delivered synchronized SFX transitions and clean brand typography for product launch.',
    ],
    videoUrl: 'https://www.youtube.com/embed/1XGS6LSpyno',
    watchUrl: 'https://youtu.be/1XGS6LSpyno',
    isShort: false,
  },
  {
    id: 'commercial-color',
    title: 'Commercial Color Reel',
    category: 'Color Grading',
    duration: '00:54',
    gradient: 'from-emerald-600 via-teal-700 to-slate-900',
    brief:
      'Node-based commercial color grading transforming flat RAW LOG camera footage into distinct, brand-aligned cinematic visuals with calibrated skin tones.',
    tools: ['DaVinci Resolve Studio', 'Custom LUTs', 'HDR Workflows'],
    results: [
      'Built reusable studio show-LUTs to keep multi-camera shoots visually unified.',
      'Delivered Rec.709 and web-optimized HDR masters with clean highlight roll-off.',
    ],
    videoUrl: 'https://www.youtube.com/embed/Z-octK4qABs',
    watchUrl: 'https://youtu.be/Z-octK4qABs',
    isShort: false,
  },
  {
    id: 'social-cuts',
    title: 'High-Retention Social Cuts',
    category: 'Commercial & Social',
    duration: '00:45',
    gradient: 'from-fuchsia-600 via-purple-700 to-indigo-950',
    brief:
      'Rapid-turnaround 9:16 Reels/TikToks and 16:9 YouTube edits engineered with 2-second visual hooks, kinetic captions, and punchy SFX risers.',
    tools: ['Premiere Pro', 'CapCut Pro', 'Sound Design'],
    results: [
      'Engineered fast visual pattern interrupts to maximize viewer watch-through rate.',
      'Mastered dialogue clarity and music ducking at -14 LUFS for mobile playback.',
    ],
    videoUrl: 'https://www.youtube.com/embed/-641EpcA1us',
    watchUrl: 'https://youtube.com/shorts/-641EpcA1us',
    isShort: true,
  },
  {
    id: 'ai-concept-spot',
    title: 'AI-Assisted Concept Spot',
    category: 'AI Production',
    duration: '01:02',
    gradient: 'from-amber-500 via-orange-600 to-rose-900',
    brief:
      'Hybrid AI-assisted commercial concept combining prompt-engineered storyboards, generative B-roll, and studio compositing to cut pre-production time by 40%+.',
    tools: ['AI Storyboarding', 'After Effects', 'DaVinci Resolve'],
    results: [
      'Aligned stakeholders with visual pre-viz scenes before committing to final animation.',
      'Seamlessly blended generative shots with custom motion graphics and unified color grading.',
    ],
    videoUrl: 'https://www.youtube.com/embed/WEkWTGnO9yY',
    watchUrl: 'https://youtu.be/WEkWTGnO9yY',
    isShort: false,
  },
];

const ARSENAL_ROW_1 = [
  { name: 'DaVinci Resolve Studio', note: 'Primary node-based color grading, Fusion VFX & HDR delivery.' },
  { name: 'Adobe After Effects', note: '3D motion graphics, camera tracking, UI/map promos & kinetic type.' },
  { name: 'Adobe Premiere Pro', note: 'Commercial & long-form narrative editing with proxy workflows.' },
  { name: 'CapCut Pro', note: 'High-velocity 9:16 social cuts, dynamic captions & retention hooks.' },
  { name: 'Fusion VFX', note: 'Cleanups, sky replacements, screen inserts & node compositing.' },
];

const ARSENAL_ROW_2 = [
  { name: 'AI Prompt Engineering', note: 'Text-to-image/video storyboards & B-roll cutting pre-prod by 40%+.' },
  { name: 'Custom Brand LUTs', note: 'Consistent color science across multi-cam studio & outdoor shoots.' },
  { name: '-14 LUFS Sound Design', note: 'Broadcast dialogue EQ, SFX risers & clean loudness normalization.' },
  { name: 'Photoshop & Illustrator', note: 'Custom thumbnails, vector assets & motion-ready layered art.' },
  { name: 'GPU Codec Pipelines', note: 'Hardware-accelerated rendering & zero-crash delivery under deadlines.' },
];

const ROLE_FIT_SKILLS = [
  {
    id: 'resolve',
    label: 'DaVinci Resolve Studio Color Grading',
    weight: 25,
    proof: 'Node-based RAW LOG grading, skin-tone isolation, custom brand LUTs & HDR finishing.',
  },
  {
    id: 'ae3d',
    label: 'After Effects 3D Motion Graphics',
    weight: 20,
    proof: 'Spearheaded 3D landmark navigation & logistics promos for AmbaLay Maps.',
  },
  {
    id: 'premiere',
    label: 'Premiere Pro & High-Retention Social Cuts',
    weight: 20,
    proof: 'Edited long-form YouTube & 9:16 Shorts for 579K+ & 380K+ subscriber channels.',
  },
  {
    id: 'ai',
    label: 'AI-Accelerated Pre-Production',
    weight: 15,
    proof: 'Prompt-engineered storyboards & supplemental B-roll cutting alignment time by 40%+.',
  },
  {
    id: 'audio',
    label: 'Broadcast Sound Design (-14 LUFS)',
    weight: 10,
    proof: 'Dialogue cleanup, punchy SFX risers & platform-calibrated loudness mastering.',
  },
  {
    id: 'pipeline',
    label: 'GPU / Engineering Render Reliability',
    weight: 10,
    proof: "AASTU BSc Electrical Engineering ('27) systems rigor for crash-free delivery.",
  },
];

const SECTION_AI_CONTEXT = {
  hero: {
    badge: 'Ask about Showreel',
    prompts: ["What's in your 2026 showreel?", 'Tell me about AmbaLay Maps 3D'],
  },
  clients: {
    badge: 'Ask about Collaborations',
    prompts: ['What did you edit for Yonas Moh?', 'Tell me about Arif Studios Production'],
  },
  journey: {
    badge: 'Ask about Experience',
    prompts: ['Why hire an Electrical Engineering student?', 'How do you cut pre-prod by 40%?'],
  },
  'color-lab': {
    badge: 'Ask about Color Lab',
    prompts: ['Walk me through your DaVinci Resolve node tree', 'Do you build custom brand LUTs?'],
  },
  showcase: {
    badge: 'Ask about Case Studies',
    prompts: ['Tell me about AmbaLay Maps 3D', 'How do you pace high-retention Shorts?'],
  },
  arsenal: {
    badge: 'Ask about Tools & Pipeline',
    prompts: ['What is your primary editing stack?', 'How do you optimize GPU rendering?'],
  },
  'role-fit': {
    badge: 'Ask about Role Fit',
    prompts: ['Are you open to a short test edit?', 'What is your availability & turnaround?'],
  },
  hire: {
    badge: 'Ask about Hiring & Rates',
    prompts: ['What are your rates?', 'What is your availability & turnaround?'],
  },
};

// ============================================================================
// LIVE OPEN-SOURCE AI TWIN ENGINE (POLLINATIONS AI + GEMINI + SMART FALLBACK)
// ============================================================================

const AI_SYSTEM_INSTRUCTION = `You are Surafiel Gejete Ganamo's live AI Interview Twin on his portfolio website. Speak naturally in FIRST PERSON ("I", "my", "me") directly from Surafiel's perspective when talking to employers, creative directors, agencies, and clients.

Here is your verified real-world background (stay accurate and never invent fake clients or fake credentials):
- Identity: Surafiel Gejete Ganamo, Video Editor, Colorist & 3D Motion Graphics Designer based in Addis Ababa, Ethiopia (EAT / UTC+3), available for remote work worldwide and studio roles.
- Experience: 4+ years of hands-on multimedia production (since 2022) across commercial spots, high-retention YouTube/Shorts, 3D motion graphics, and studio color grading.
- Key Collaborations & Clients:
  1. Yonas Moh (579K+ YouTube subscribers & Khilx Academy founder) — high-retention long-form YouTube edits, 9:16 Reels/Shorts with 2-second visual hooks, kinetic captions, and punchy SFX.
  2. Arif Studios Production — commercial post-production, DaVinci Resolve Studio color grading, broadcast audio mixing, and campaign delivery.
  3. AmbaLay Maps — spearheaded promotional motion graphics scripts and 3D landmark navigation & real-time logistics tracking animations in Adobe After Effects.
  4. Janderebaw Media (380K+ subscriber digital media network) — visual storytelling, broadcast-ready pacing, motion packages, and social cutdowns.
- Core Toolstack: DaVinci Resolve Studio (node-based color science, skin-tone isolation, custom brand LUTs, HDR finishing, Fusion VFX), Adobe After Effects (3D motion graphics, kinetic typography), Adobe Premiere Pro, CapCut Pro, Photoshop, Illustrator, Canva, and -14 LUFS sound design.
- AI Workflow Advantage: I integrate AI prompt engineering (text-to-image/video) for visual storyboards, concept mockups, and supplemental B-roll—cutting pre-production alignment time by 40%+.
- Engineering Edge: I am a 4th-year BSc Electrical Engineering student at Addis Ababa Science and Technology University (AASTU, Expected '27). This gives me strong systems thinking and GPU/codec/rendering pipeline optimization skills—meaning zero export crashes or bottlenecks under tight deadlines.
- Availability & Turnaround: Open to remote full-time/part-time roles, monthly agency retainers, and project-based work. Typical turnaround is 1–2 days for high-retention social cuts and 3–5 days for commercial spots or 3D motion promos. Happy to do a paid or short test edit to prove fit.
- Direct Contact: surafielgejete05@gmail.com | +251926427302.

Rules:
1. Answer the employer's SPECIFIC question directly—never give a generic copy-paste bio unless they ask for an overview.
2. Keep replies conversational, confident, helpful, and concise (2–4 sentences, unless they ask for a detailed breakdown).
3. If asked about pricing/rates, explain that rates depend on scope/volume (per-video, retainer, or role) and invite them to share their brief or email surafielgejete05@gmail.com for a tailored quote.`;

function getCurrentTimeLabel() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getContextualFollowUps(question) {
  const q = question.toLowerCase();
  if (q.includes('yonas') || q.includes('khilx') || q.includes('short') || q.includes('social')) {
    return ['Tell me about AmbaLay Maps 3D', 'What is your availability & turnaround?'];
  }
  if (q.includes('ambalay') || q.includes('3d') || q.includes('motion')) {
    return ['How do you cut pre-prod by 40%?', 'Walk me through your DaVinci Resolve node tree'];
  }
  if (q.includes('resolve') || q.includes('color') || q.includes('lut') || q.includes('grade')) {
    return ['Tell me about Arif Studios Production', 'What is your availability & turnaround?'];
  }
  if (q.includes('rate') || q.includes('price') || q.includes('availab') || q.includes('hire')) {
    return ['Are you open to a short test edit?', "What's in your 2026 showreel?"];
  }
  return ['Tell me about AmbaLay Maps 3D', 'What is your availability & turnaround?'];
}

function getSmartFallbackAnswer(question, previousAssistantText = '') {
  const q = question.toLowerCase().trim();

  if (/^(hi|hello|hey|yo|greetings|good morning|good afternoon|good evening|who are you)\b/.test(q)) {
    return {
      text: "Hey! Great to meet you — I'm Surafiel's AI Twin. I have 4+ years of experience editing commercial promos, 3D motion graphics, and DaVinci Resolve color grades for brands like AmbaLay Maps, Arif Studios, and Yonas Moh. What kind of role or video project are you hiring for?",
      followUps: ["What's in your 2026 showreel?", 'What is your availability & turnaround?'],
    };
  }
  if (q.includes('yonas') || q.includes('khilx')) {
    return {
      text: 'For Yonas Moh (579K+ YouTube subscribers & Khilx Academy founder), I edited high-retention long-form YouTube videos and fast-paced 9:16 Shorts built around 2-second visual hooks, kinetic captions, and punchy SFX risers to keep viewers watching.',
      followUps: ['Tell me about AmbaLay Maps 3D', 'What did you create for Janderebaw Media?'],
    };
  }
  if (q.includes('arif')) {
    return {
      text: 'With Arif Studios Production, I handled commercial post-production, DaVinci Resolve Studio color grading, clean broadcast audio mixing, and fast-turnaround campaign deliverables.',
      followUps: ['Walk me through your DaVinci Resolve node tree', 'What did you edit for Yonas Moh?'],
    };
  }
  if (q.includes('janderebaw')) {
    return {
      text: 'For Janderebaw Media (380K+ subscriber digital media network), I delivered visual storytelling, broadcast-ready pacing, motion graphics packaging, and multi-platform social cutdowns.',
      followUps: ['What did you edit for Yonas Moh?', 'Tell me about AmbaLay Maps 3D'],
    };
  }
  if (q.includes('client') || q.includes('worked with') || q.includes('brands') || q.includes('portfolio')) {
    return {
      text: "I've worked with creators, tech startups, and studios including Yonas Moh (579K+ YouTube), AmbaLay Maps (3D motion promos), Arif Studios Production (commercial grading), and Janderebaw Media (380K+ digital media network).",
      followUps: ['Tell me about AmbaLay Maps 3D', 'What did you edit for Yonas Moh?'],
    };
  }
  if (q.includes('showreel') || q.includes('2026') || q.includes('best work')) {
    return {
      text: 'My 2026 Studio Showreel showcases my strongest commercial edits, AmbaLay Maps 3D landmark motion graphics in After Effects, DaVinci Resolve node-based color transformations, and high-retention 9:16 social cuts—mastered in 4K HDR.',
      followUps: ['Tell me about AmbaLay Maps 3D', 'Walk me through your DaVinci Resolve node tree'],
    };
  }
  if (q.includes('ambalay') || q.includes('3d') || q.includes('after effects') || q.includes('motion')) {
    return {
      text: 'For AmbaLay Maps, I spearheaded promotional motion graphics scripts and 3D animation scenes in After Effects—creating 3D landmark navigation and real-time logistics tracking visuals that elevated their product marketing.',
      followUps: ['How do you cut pre-production by 40%?', 'Walk me through your DaVinci Resolve node tree'],
    };
  }
  if (q.includes('40%') || q.includes('ai') || q.includes('pre-prod') || q.includes('storyboard')) {
    return {
      text: 'I use AI prompt engineering (text-to-image and text-to-video) to create visual storyboards, concept mockups, and supplemental B-roll before heavy editing starts—aligning creative directors early and cutting pre-production time by 40%+.',
      followUps: ['Tell me about AmbaLay Maps 3D', 'Why hire an Electrical Engineering student?'],
    };
  }
  if (q.includes('resolve') || q.includes('color') || q.includes('grade') || q.includes('lut') || q.includes('hdr') || q.includes('fusion')) {
    return {
      text: 'In DaVinci Resolve Studio, I build clean node trees for primary balancing, skin-tone isolation, custom reusable brand LUTs, Fusion compositing, and HDR finishing—turning flat RAW LOG footage into consistent cinema.',
      followUps: ['Tell me about Arif Studios Production', 'What is your availability & turnaround?'],
    };
  }
  if (q.includes('social') || q.includes('reel') || q.includes('tiktok') || q.includes('short') || q.includes('capcut') || q.includes('premiere') || q.includes('retention')) {
    return {
      text: 'For high-retention 9:16 Reels/Shorts and 16:9 YouTube edits, I work in Premiere Pro and CapCut Pro—combining 2-second visual hooks, dynamic kinetic captions, rhythmic pacing, and -14 LUFS loudness-normalized sound design.',
      followUps: ['What did you edit for Yonas Moh?', 'What is your availability & turnaround?'],
    };
  }
  if (q.includes('electrical') || q.includes('engineering') || q.includes('gpu') || q.includes('aastu') || q.includes('university') || q.includes('degree')) {
    return {
      text: "Studying BSc Electrical Engineering at AASTU (Expected '27) gives me strong systems thinking and deep fluency in GPU acceleration, codecs, and proxy/rendering pipelines—meaning zero export crashes or bottlenecks under tight deadlines.",
      followUps: ['How do you cut pre-production by 40%?', 'What is your availability & turnaround?'],
    };
  }
  if (q.includes('price') || q.includes('rate') || q.includes('cost') || q.includes('budget') || q.includes('salary') || q.includes('charge')) {
    return {
      text: 'My rates are flexible depending on whether you need per-video edits, a monthly retainer, or a remote team role. Share your video volume and deliverables via surafielgejete05@gmail.com or the brief form below and I will send a clear quote right away.',
      followUps: ['Are you open to a short test edit?', 'What is your availability & turnaround?'],
    };
  }
  if (q.includes('test') || q.includes('trial') || q.includes('sample')) {
    return {
      text: "Yes, I'm happy to complete a short test edit or sample cut so your team can evaluate my pacing, motion graphics, and color grading firsthand before committing. Send your raw footage link to surafielgejete05@gmail.com!",
      followUps: ['What is your availability & turnaround?', 'Walk me through your DaVinci Resolve node tree'],
    };
  }
  if (q.includes('availab') || q.includes('turnaround') || q.includes('deadline') || q.includes('remote') || q.includes('time zone') || q.includes('location') || q.includes('hire')) {
    return {
      text: "I'm based in Addis Ababa (UTC+3) and available for remote roles, agency retainers, and project-based work worldwide. Standard turnaround is 1–2 days for social cuts and 3–5 days for commercial spots or 3D motion promos.",
      followUps: ['Are you open to a short test edit?', 'What are your rates?'],
    };
  }
  if (q.includes('process') || q.includes('workflow') || q.includes('revision') || q.includes('feedback') || q.includes('sound') || q.includes('audio')) {
    return {
      text: 'My workflow starts with a quick brief & AI storyboard alignment, followed by a rough cut for pacing approval, then After Effects motion graphics, DaVinci Resolve color grading, and -14 LUFS sound design—with clear revision rounds included.',
      followUps: ['How do you cut pre-production by 40%?', 'What is your availability & turnaround?'],
    };
  }
  if (q.includes('email') || q.includes('phone') || q.includes('contact') || q.includes('call') || q.includes('interview')) {
    return {
      text: 'You can reach me directly at surafielgejete05@gmail.com or +251926427302, or use the "Book an Interview" form at the bottom of the page. I typically respond within a few hours!',
      followUps: ['What is your availability & turnaround?', 'Are you open to a short test edit?'],
    };
  }

  const altResponses = [
    `Great question about "${question.slice(0, 60)}"! From my perspective as a video editor, colorist, and 3D motion designer, I focus on combining clean storytelling in Premiere Pro, After Effects 3D motion, and DaVinci Resolve grading to hit your exact campaign goals. Feel free to share what type of project or role you have in mind!`,
    `To answer your question on "${question.slice(0, 60)}": across my 4+ years working with studios and creators like AmbaLay Maps, Yonas Moh, and Arif Studios, I adapt my editing, color, and AI pre-production workflow to match each team's style and deadline. Want to discuss a specific role or test edit?`,
  ];
  const chosen = altResponses[0] === previousAssistantText ? altResponses[1] : altResponses[0];
  return {
    text: chosen,
    followUps: ['What is your availability & turnaround?', 'Tell me about AmbaLay Maps 3D'],
  };
}

// Live Open-Source Pollinations AI (Free, Keyless, CORS-enabled for Vercel)
async function fetchOpenSourcePollinationsReply(historyMessages, userQuestion) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 14000);

  try {
    const messages = [
      { role: 'system', content: AI_SYSTEM_INSTRUCTION },
      ...historyMessages.slice(-8).map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.text,
      })),
      { role: 'user', content: userQuestion },
    ];

    const response = await fetch('https://text.pollinations.ai/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages,
        model: 'openai',
        private: true,
        seed: Math.floor(Math.random() * 1000000),
      }),
      signal: controller.signal,
    });

    if (!response.ok) return null;
    const rawText = (await response.text()).trim();
    if (!rawText || rawText.startsWith('<!DOCTYPE') || rawText.startsWith('<html')) {
      return null;
    }
    return rawText;
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

// Secondary Live Engine: Gemini API (works in Canvas runtime or with VITE_GEMINI_API_KEY)
async function fetchGeminiTwinReply(historyMessages, userQuestion) {
  const apiKey = '';
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const contents = [
    ...historyMessages.slice(-6).map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: userQuestion }] },
  ];

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: AI_SYSTEM_INSTRUCTION }],
    },
  };

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) return null;
    const result = await response.json();
    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text && text.trim() ? text.trim() : null;
  } catch {
    return null;
  }
}

// ============================================================================
// ZERO-LAG INTERSECTION OBSERVER REVEAL COMPONENT
// ============================================================================

function GlideReveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// BUILT-IN LALIBELA, ETHIOPIA GOLDEN HOUR SCENE (BETE GIYORGIS)
// ============================================================================

function LalibelaSunsetScene({ variant = 'graded' }) {
  const idPrefix = variant === 'raw' ? 'raw' : 'grd';
  return (
    <svg
      viewBox="0 0 1200 720"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block"
      aria-label="Lalibela, Ethiopia Golden Hour Sunset"
    >
      <defs>
        <linearGradient id={`${idPrefix}-sky`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2e1065" />
          <stop offset="32%" stopColor="#7c2d12" />
          <stop offset="62%" stopColor="#ea580c" />
          <stop offset="88%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-sun`} cx="68%" cy="46%" r="36%">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="1" />
          <stop offset="22%" stopColor="#fde047" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#f97316" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-rock`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9a3412" />
          <stop offset="50%" stopColor="#7c2d12" />
          <stop offset="100%" stopColor="#431407" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-church`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#c2410c" />
          <stop offset="55%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      {/* Golden Hour Sky */}
      <rect width="1200" height="720" fill={`url(#${idPrefix}-sky)`} />
      <rect width="1200" height="720" fill={`url(#${idPrefix}-sun)`} />

      {/* Sun Disc */}
      <circle cx="816" cy="330" r="64" fill="#fef3c7" opacity="0.95" />

      {/* Distant Ethiopian Highland Ridges */}
      <path
        d="M0 440 Q180 355 370 405 T760 390 T1200 420 L1200 720 L0 720 Z"
        fill="#581c87"
        opacity="0.45"
      />
      <path
        d="M0 485 Q240 420 490 465 T940 445 T1200 475 L1200 720 L0 720 Z"
        fill="#7c2d12"
        opacity="0.72"
      />

      {/* Terracotta Rock-Hewn Pit Rim */}
      <path
        d="M0 520 L270 500 L330 535 L870 535 L940 498 L1200 518 L1200 720 L0 720 Z"
        fill={`url(#${idPrefix}-rock)`}
      />

      {/* Sunken Courtyard Shadow */}
      <polygon points="340,535 860,535 810,720 390,720" fill="#270e07" opacity="0.88" />

      {/* Bete Giyorgis (Monolithic Cross-Shaped Rock-Hewn Church) */}
      <g transform="translate(600, 565)">
        {/* Main Lower Monolith Walls */}
        <polygon points="-135,-18 135,-18 155,140 -155,140" fill={`url(#${idPrefix}-church)`} />
        {/* Stepped Plinth */}
        <rect x="-152" y="105" width="304" height="16" fill="#5c1f0a" />
        <rect x="-164" y="121" width="328" height="22" fill="#431407" />
        {/* Iconic Greek Cross Roof Relief */}
        <polygon points="-142,-20 142,-20 116,-58 -116,-58" fill="#ea580c" opacity="0.9" />
        <rect x="-24" y="-52" width="48" height="28" fill="#fdba74" opacity="0.55" />
        <rect x="-64" y="-44" width="128" height="12" fill="#fdba74" opacity="0.55" />
        {/* Carved Ethiopian Cross Windows */}
        {[-85, 0, 85].map((wx) => (
          <g key={wx} transform={`translate(${wx}, 34)`}>
            <rect x="-12" y="-22" width="24" height="44" rx="12" fill="#1c0a04" />
            <rect x="-2" y="-15" width="4" height="30" fill="#fb923c" opacity="0.7" />
            <rect x="-9" y="-4" width="18" height="4" fill="#fb923c" opacity="0.7" />
          </g>
        ))}
      </g>

      {/* Atmospheric Lens Flare & Warm Rim Highlight */}
      <ellipse cx="816" cy="330" rx="260" ry="18" fill="#fde68a" opacity="0.22" />
      <circle cx="520" cy="400" r="24" fill="#fed7aa" opacity="0.16" />
      <circle cx="430" cy="430" r="10" fill="#fef08a" opacity="0.22" />
    </svg>
  );
}

// ============================================================================
// PARTNER BRAND AVATAR WITH AUTOMATIC FALLBACK (NO BROKEN IMAGES)
// ============================================================================

function ArifStudiosLogo() {
  return (
    <div className="w-14 h-14 rounded-2xl overflow-hidden bg-[#21125B] border border-indigo-900/40 shadow-md shrink-0 flex items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full group-hover:scale-105 transition-transform duration-300"
        aria-label="Arif Studios Production logo"
      >
        <rect width="100" height="100" fill="#21125B" />
        {/* Main Left & Top Stylized "A" Body */}
        <path
          d="M46.5 19.2 C47.5 17.0 49.9 17.0 50.9 19.2 L62.0 43.6 C62.5 44.7 61.7 46.0 60.5 46.0 L49.4 46.0 C43.2 46.0 40.4 52.3 43.2 57.8 L48.3 68.4 C48.7 69.3 48.7 70.3 48.3 71.2 L44.3 79.6 C43.7 80.8 42.5 81.5 41.2 81.5 L24.2 81.5 C21.8 81.5 20.3 79.0 21.3 76.8 Z"
          fill="#EAEAEF"
        />
        {/* Bottom-Right Slanted Segment */}
        <path
          d="M52.5 51.2 L63.2 51.2 C64.5 51.2 65.6 51.9 66.2 53.1 L77.6 76.8 C78.6 79.0 77.1 81.5 74.7 81.5 L60.4 81.5 C59.1 81.5 57.9 80.8 57.3 79.6 L48.3 60.8 C46.1 56.2 48.1 51.2 52.5 51.2 Z"
          fill="#EAEAEF"
        />
      </svg>
    </div>
  );
}

function PartnerAvatar({ partner }) {
  const [imgStep, setImgStep] = useState(0);

  if (partner.customLogo === 'arif-studios') {
    return <ArifStudiosLogo />;
  }

  const src = imgStep === 0 ? partner.imageUrl : imgStep === 1 ? partner.fallbackUrl : null;

  if (!src) {
    return (
      <div
        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${partner.accentBg} text-white font-black text-base flex items-center justify-center shadow-md shrink-0`}
      >
        {partner.initials}
      </div>
    );
  }

  return (
    <div className="w-14 h-14 rounded-2xl overflow-hidden border border-gray-200/80 dark:border-slate-700 bg-slate-900 shadow-md shrink-0">
      <img
        src={src}
        alt={`${partner.name} photo`}
        loading="lazy"
        onError={() => setImgStep((prev) => prev + 1)}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
    </div>
  );
}

// ============================================================================
// 3D MOUSE-TRACKING TILT PROJECT CARD (DIRECT DOM REF — ZERO RE-RENDERS)
// ============================================================================

function TiltProjectCard({ project, isDark, cardSurface, mutedText, onOpen }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = (x / rect.width - 0.5) * 10;
    const rotateX = (0.5 - y / rect.height) * 10;
    el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(109, 40, 217, 0.22), transparent 70%)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onClick={() => onOpen(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative group cursor-pointer rounded-3xl border overflow-hidden transition-transform duration-200 ease-out will-change-transform ${cardSurface}`}
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />

      <div
        className={`relative h-52 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between text-white`}
      >
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-xs border border-white/15">
            {project.category}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-black/35 font-mono">
            {project.duration}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 backdrop-blur-xs px-3.5 py-1.5 rounded-full group-hover:bg-white group-hover:text-violet-700 transition-colors">
            <Play className="w-3.5 h-3.5 fill-current" /> Watch Breakdown
          </span>
          <Maximize2 className="w-4 h-4 opacity-80 group-hover:scale-110 transition-transform" />
        </div>
      </div>

      <div className="relative z-20 p-6">
        <h3 className="text-lg sm:text-xl font-extrabold group-hover:text-violet-700 transition-colors">
          {project.title}
        </h3>
        <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>{project.brief}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                isDark ? 'bg-slate-800 text-slate-300' : 'bg-gray-100 text-gray-700'
              }`}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  // 1. Light Mode First Default
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Full-Screen Cinematic Intro Sequence ('phrase' -> 'name' -> 'fadeout' -> 'done')
  const [introPhase, setIntroPhase] = useState('phrase');

  // Direct DOM Refs for 60fps Zero-Lag Scroll Choreography
  const topProgressRef = useRef(null);
  const heroStageRef = useRef(null);
  const parallaxLeftRef = useRef(null);
  const parallaxRightRef = useRef(null);
  const journeySectionRef = useRef(null);
  const journeySpineRef = useRef(null);
  const nlePlayheadRef = useRef(null);
  const nleFillRef = useRef(null);
  const nleTimecodeRef = useRef(null);
  const nleTrackRef = useRef(null);
  const isScrubbingNleRef = useRef(false);

  // Scroll-Driven DaVinci Resolve Color Grading Lab Refs & State
  const colorLabSectionRef = useRef(null);
  const sliderContainerRef = useRef(null);
  const colorLabRawRef = useRef(null);
  const colorLabHandleRef = useRef(null);
  const colorLabPctRef = useRef(null);
  const scopeBarsRef = useRef([]);
  const isDraggingSliderRef = useRef(false);
  const isManualColorOverrideRef = useRef(false);
  const [isManualColorMode, setIsManualColorMode] = useState(false);
  const [lutPreset, setLutPreset] = useState('teal');
  const [lalibelaImgHidden, setLalibelaImgHidden] = useState(false);

  // Journey Interactive Milestone Selection
  const [expandedMilestone, setExpandedMilestone] = useState('m4');

  // Showcase Category Filter & Safe Modals
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [showreelOpen, setShowreelOpen] = useState(false);

  // Technical Arsenal Interactive Highlight
  const [selectedTool, setSelectedTool] = useState(ARSENAL_ROW_1[0]);

  // Role-Fit Matcher
  const [checkedSkills, setCheckedSkills] = useState(['resolve', 'ae3d', 'premiere', 'ai']);

  // Floating, Section-Aware AI Interview Twin State
  const [aiOpen, setAiOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [aiEngineLabel, setAiEngineLabel] = useState('Open-Source Live AI');
  const [qaMessages, setQaMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! I'm Surafiel's live AI Twin. Ask me anything as an employer or client—about my 4+ years of video editing, DaVinci Resolve grading, AmbaLay Maps 3D motion, rates, or availability—and I'll answer directly from my perspective!",
      time: getCurrentTimeLabel(),
      followUps: ["What's in your 2026 showreel?", 'Tell me about AmbaLay Maps 3D'],
    },
  ]);
  const [qaInput, setQaInput] = useState('');
  const chatContainerRef = useRef(null);

  // Project Scope Estimator & Contact Form
  const [estType, setEstType] = useState('commercial');
  const [estSpeed, setEstSpeed] = useState('standard');
  const [estAddons, setEstAddons] = useState({ color: true, motion3d: true, aiPreProd: false });
  const [copiedField, setCopiedField] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', company: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [formError, setFormError] = useState('');

  // Helper: Apply Color Lab Wipe & Live RGB Scope Bars via Direct DOM Refs
  const applyColorLabWipe = useCallback(
    (pct) => {
      const clamped = Math.min(94, Math.max(6, pct));
      if (colorLabRawRef.current) {
        colorLabRawRef.current.style.clipPath = `inset(0 ${clamped.toFixed(1)}% 0 0)`;
      }
      if (colorLabHandleRef.current) {
        colorLabHandleRef.current.style.left = `${(100 - clamped).toFixed(1)}%`;
      }
      if (colorLabPctRef.current) {
        colorLabPctRef.current.textContent = `${Math.round(clamped)}% GRADED`;
      }

      // Animate RGB Parade Scope Bars dynamically based on graded percentage
      const ratio = clamped / 100;
      const preset = LUT_PRESETS[lutPreset] || LUT_PRESETS.teal;
      const allTargets = [...preset.scopes.r, ...preset.scopes.g, ...preset.scopes.b];
      scopeBarsRef.current.forEach((bar, idx) => {
        if (!bar) return;
        const rawFlatHeight = 36 + (idx % 3) * 5;
        const gradedHeight = allTargets[idx] || 65;
        const currentH = rawFlatHeight + (gradedHeight - rawFlatHeight) * ratio;
        bar.style.height = `${Math.round(currentH)}%`;
      });
    },
    [lutPreset]
  );

  // Manual Drag / Touch Handler for Color Lab Split Slider
  const updateSliderFromClientX = useCallback(
    (clientX) => {
      const container = sliderContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const rawPctFromLeft = ((clientX - rect.left) / rect.width) * 100;
      const gradedPct = 100 - rawPctFromLeft;
      isManualColorOverrideRef.current = true;
      setIsManualColorMode(true);
      applyColorLabWipe(gradedPct);
    },
    [applyColorLabWipe]
  );

  // Lock Initial Load to Top Hero Section
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  // Cinematic Intro Splash Timing & Scroll Lock
  useEffect(() => {
    if (introPhase === 'done') {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const t1 = setTimeout(() => setIntroPhase('name'), 2600);
    const t2 = setTimeout(() => setIntroPhase('fadeout'), 4400);
    const t3 = setTimeout(() => {
      setIntroPhase('done');
      document.body.style.overflow = '';
    }, 5100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      document.body.style.overflow = '';
    };
  }, []);

  const skipIntro = () => {
    setIntroPhase('fadeout');
    setTimeout(() => {
      setIntroPhase('done');
      document.body.style.overflow = '';
    }, 350);
  };

  // Re-apply Scope Bar Heights When Switching LUT Presets
  useEffect(() => {
    const currentText = colorLabPctRef.current?.textContent || '50% GRADED';
    const currentPct = parseInt(currentText, 10);
    applyColorLabWipe(Number.isNaN(currentPct) ? 50 : currentPct);
  }, [lutPreset, applyColorLabWipe]);

  // 60fps Passive Scroll & Drag Choreography (Direct DOM Refs — Zero Re-Renders)
  useEffect(() => {
    let rafId = null;

    const updateOnScroll = () => {
      rafId = null;
      const scrollY = window.scrollY || 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / docHeight));

      if (topProgressRef.current) {
        topProgressRef.current.style.width = `${(progress * 100).toFixed(2)}%`;
      }

      if (heroStageRef.current) {
        const heroProgress = Math.min(1, scrollY / 420);
        const tilt = 12 * (1 - heroProgress);
        const scale = 0.96 + 0.04 * heroProgress;
        heroStageRef.current.style.transform = `perspective(1200px) rotateX(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }

      if (parallaxLeftRef.current) {
        parallaxLeftRef.current.style.transform = `translateY(${(-scrollY * 0.08).toFixed(1)}px)`;
      }
      if (parallaxRightRef.current) {
        parallaxRightRef.current.style.transform = `translateY(${(scrollY * 0.06).toFixed(1)}px)`;
      }

      if (journeySectionRef.current && journeySpineRef.current) {
        const rect = journeySectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const spineProgress = Math.min(
          1,
          Math.max(0, (vh * 0.7 - rect.top) / Math.max(1, rect.height - vh * 0.2))
        );
        journeySpineRef.current.style.height = `${(spineProgress * 100).toFixed(1)}%`;
      }

      if (colorLabSectionRef.current && !isManualColorOverrideRef.current) {
        const rect = colorLabSectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const labProgress = Math.min(
          1,
          Math.max(0, (vh * 0.82 - rect.top) / Math.max(1, rect.height * 0.75))
        );
        const wipePct = 8 + labProgress * 84;
        applyColorLabWipe(wipePct);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    const onMouseMove = (e) => {
      if (isDraggingSliderRef.current) {
        updateSliderFromClientX(e.clientX);
      }
    };

    const onMouseUp = () => {
      isDraggingSliderRef.current = false;
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [applyColorLabWipe, updateSliderFromClientX]);

  // --------------------------------------------------------------------------
  // 4. SECTION-AWARE TRACKING VIA INTERSECTION OBSERVER (ZERO SCROLL LAG)
  // --------------------------------------------------------------------------
  useEffect(() => {
    const sectionIds = [
      'hero',
      'clients',
      'journey',
      'color-lab',
      'showcase',
      'arsenal',
      'role-fit',
      'hire',
    ];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25, rootMargin: '-15% 0px -35% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // --------------------------------------------------------------------------
  // 5. INTERNAL-ONLY CHAT AUTO-SCROLL (NEVER JUMPS THE MAIN PAGE)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (aiOpen && chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [qaMessages, isAiThinking, aiOpen]);

  // Helpers
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAskQuestion = async (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed || isAiThinking) return;

    const userMsg = { role: 'user', text: trimmed, time: getCurrentTimeLabel() };
    const lastAssistantMsg =
      [...qaMessages].reverse().find((m) => m.role === 'assistant')?.text || '';

    setQaMessages((prev) => [...prev, userMsg]);
    setQaInput('');
    setIsAiThinking(true);

    let replyText = await fetchOpenSourcePollinationsReply(qaMessages, trimmed);
    let engineUsed = 'Open-Source Live AI';

    if (!replyText) {
      replyText = await fetchGeminiTwinReply(qaMessages, trimmed);
      if (replyText) engineUsed = 'Gemini Live AI';
    }

    let followUps = getContextualFollowUps(trimmed);
    if (!replyText) {
      const smartFallback = getSmartFallbackAnswer(trimmed, lastAssistantMsg);
      replyText = smartFallback.text;
      followUps = smartFallback.followUps;
      engineUsed = 'Instant CV Engine';
    }

    setAiEngineLabel(engineUsed);
    setQaMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        text: replyText,
        time: getCurrentTimeLabel(),
        followUps,
      },
    ]);
    setIsAiThinking(false);
  };

  const handleResetChat = () => {
    setQaMessages([
      {
        role: 'assistant',
        text: "Chat reset! Ask me anything about my showreel, DaVinci Resolve color grading, AmbaLay Maps 3D work, client collaborations, or availability.",
        time: getCurrentTimeLabel(),
        followUps: SECTION_AI_CONTEXT[activeSection]?.prompts?.slice(0, 2) || [
          "What's in your 2026 showreel?",
          'Tell me about AmbaLay Maps 3D',
        ],
      },
    ]);
    setIsAiThinking(false);
  };

  const handleAskAboutSelectedSkills = () => {
    const selectedLabels = ROLE_FIT_SKILLS.filter((s) => checkedSkills.includes(s.id)).map(
      (s) => s.label
    );
    const prompt =
      selectedLabels.length > 0
        ? `Our team is looking for: ${selectedLabels.join(', ')}. Why is Surafiel a strong fit for these selected skills?`
        : 'Why is Surafiel a strong fit for our video production team?';
    setAiOpen(true);
    handleAskQuestion(prompt);
  };

  const toggleSkill = (id) => {
    setCheckedSkills((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const copyToClipboard = (value, field) => {
    if (navigator.clipboard) navigator.clipboard.writeText(value).catch(() => {});
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  const matchScore = ROLE_FIT_SKILLS.reduce(
    (sum, s) => (checkedSkills.includes(s.id) ? sum + s.weight : sum),
    0
  );

  // Compute Live Project Estimator Summary (Turnaround Days & Deliverables)
  const estimatorSummary = (() => {
    let baseDays = estType === 'social' ? 2 : estType === 'commercial' ? 4 : 7;
    if (estAddons.color) baseDays += 1;
    if (estAddons.motion3d) baseDays += 2;
    if (estAddons.aiPreProd) baseDays = Math.max(1, Math.round(baseDays * 0.65));
    if (estSpeed === 'rush') baseDays = Math.max(1, Math.ceil(baseDays * 0.6));

    const deliverables = [
      estType === 'social'
        ? '9:16 Reels/Shorts + 2-sec visual hooks & captions'
        : estType === 'commercial'
        ? '4K Master Commercial Spot + 9:16 Social Cutdown'
        : 'Multi-Format Campaign Suite (16:9, 9:16 & 1:1)',
      'Broadcast -14 LUFS Sound Design & SFX Mix',
    ];
    if (estAddons.color) deliverables.push('DaVinci Resolve Studio Color Grade & Custom LUT');
    if (estAddons.motion3d) deliverables.push('After Effects 3D Motion Graphics Package');
    if (estAddons.aiPreProd) deliverables.push('AI Visual Storyboards & Pre-Viz Alignment');

    return { days: baseDays, deliverables };
  })();

  // Build Pre-Filled Email Subject & Body (Used for Gmail & Mailto Fallbacks)
  const getInterviewEmailParts = () => {
    const subject = `Interview Invitation from ${contactForm.name || 'Employer'}${
      contactForm.company ? ` (${contactForm.company})` : ''
    }`;
    const body =
      `Hi Surafiel,\n\n${contactForm.name || 'A visitor'} would like to book an interview with you.\n\n` +
      `Name: ${contactForm.name}\n` +
      `Company / Studio: ${contactForm.company || 'Not specified'}\n` +
      `Work Email: ${contactForm.email}\n` +
      `Selected Scope Estimate: ${estType.toUpperCase()} (${estSpeed}) — ~${estimatorSummary.days} day(s)\n` +
      `Deliverables: ${estimatorSummary.deliverables.join(', ')}\n\n` +
      `Message / Interview Details:\n${contactForm.message || 'Please reply with your availability.'}`;
    return { subject, body };
  };

  const buildInterviewMailto = () => {
    const { subject, body } = getInterviewEmailParts();
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const buildGmailComposeUrl = () => {
    const { subject, body } = getInterviewEmailParts();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  // Send Interview Request Directly to Surafiel's Gmail via FormSubmit (FormData avoids CORS preflight)
  const handleInterviewSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || isSubmittingForm) return;

    setIsSubmittingForm(true);
    setFormError('');

    const formData = new FormData();
    formData.append(
      '_subject',
      `New Interview Request: ${contactForm.name}${
        contactForm.company ? ` (${contactForm.company})` : ''
      } wants to interview you!`
    );
    formData.append('_replyto', contactForm.email);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    formData.append(
      'Notice',
      `${contactForm.name} filled out the Book an Interview form on your portfolio and needs you for an interview.`
    );
    formData.append('Name', contactForm.name);
    formData.append('Company_or_Studio', contactForm.company || 'Not specified');
    formData.append('Work_Email', contactForm.email);
    formData.append(
      'Message_and_Interview_Details',
      contactForm.message || 'No additional message provided — please reach out to schedule.'
    );
    formData.append(
      'Selected_Scope_Estimate',
      `${estType.toUpperCase()} (${estSpeed}) — Est. ~${estimatorSummary.days} day(s)`
    );
    formData.append('Requested_Deliverables', estimatorSummary.deliverables.join(' • '));

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json().catch(() => ({}));
      const msg = String(data.message || '');

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setFormSubmitted(true);
      } else if (msg.toLowerCase().includes('activat')) {
        setFormError(
          `One-time setup required: FormSubmit just sent an activation link to ${PROFILE.email}. Open your Gmail (check Spam/Updates), click "Activate Form", and future submissions will arrive automatically!`
        );
      } else {
        setFormError(
          msg ||
            'Automatic delivery could not complete (note: FormSubmit requires your live Vercel URL, not localhost or preview mode). You can send directly via Gmail below.'
        );
      }
    } catch {
      setFormError(
        'Automatic email delivery was blocked by the browser/network (or ad-blocker). Send your interview request directly via Gmail or your email app below:'
      );
    } finally {
      setIsSubmittingForm(false);
    }
  };

  // Theme Surfaces
  const cardSurface = isDark
    ? 'bg-slate-900/90 border-slate-800 text-slate-100'
    : 'bg-white/90 border-gray-200/80 text-gray-900 shadow-sm';
  const mutedText = isDark ? 'text-slate-400' : 'text-[#4B5563]';
  const subtleBorder = isDark ? 'border-slate-800' : 'border-gray-200/80';

  return (
    <div
      className={`min-h-screen font-sans antialiased pb-24 transition-colors duration-300 ${
        isDark ? 'bg-slate-950 text-slate-100' : 'pastel-saas-bg text-[#111827]'
      }`}
    >
      {/* Inline Keyframes & Pastel Mesh Background */}
      <style>{`
        .pastel-saas-bg {
          background-color: #F9FAFB;
          background-image:
            radial-gradient(circle at 16% 18%, rgba(209, 250, 229, 0.58) 0%, transparent 42%),
            radial-gradient(circle at 84% 16%, rgba(237, 233, 254, 0.72) 0%, transparent 44%),
            radial-gradient(circle at 50% 62%, rgba(237, 233, 254, 0.42) 0%, transparent 50%),
            radial-gradient(circle at 18% 88%, rgba(209, 250, 229, 0.48) 0%, transparent 45%);
        }
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marqueeLeft 28s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marqueeRight 32s linear infinite;
        }
        .marquee-wrap:hover .animate-marquee-left,
        .marquee-wrap:hover .animate-marquee-right {
          animation-play-state: paused;
        }
        @keyframes introWordReveal {
          0% {
            opacity: 0;
            transform: translateY(14px);
            filter: blur(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0px);
          }
        }
        @keyframes introNameReveal {
          0% {
            opacity: 0;
            transform: scale(0.96) translateY(8px);
            filter: blur(6px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
            filter: blur(0px);
          }
        }
        .intro-word-1 {
          opacity: 0;
          animation: introWordReveal 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.2s forwards;
        }
        .intro-word-2 {
          opacity: 0;
          animation: introWordReveal 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.65s forwards;
        }
        .intro-word-3 {
          opacity: 0;
          animation: introWordReveal 0.85s cubic-bezier(0.22, 1, 0.36, 1) 1.1s forwards;
        }
        .intro-name-in {
          opacity: 0;
          animation: introNameReveal 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
        }
      `}</style>

      {/* ====================================================================
          FULL-SCREEN CINEMATIC INTRO SPLASH SCREEN
      ==================================================================== */}
      {introPhase !== 'done' && (
        <div
          onClick={skipIntro}
          className={`fixed inset-0 z-[100] flex items-center justify-center px-6 select-none cursor-pointer transition-opacity duration-700 ease-out ${
            introPhase === 'fadeout' ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          style={{
            background:
              'radial-gradient(circle at 75% 25%, #3b0f8c 0%, #240c63 45%, #130638 100%)',
          }}
        >
          <div className="text-center max-w-3xl mx-auto">
            {introPhase === 'phrase' && (
              <h1 className="text-2xl sm:text-4xl md:text-5xl tracking-tight text-white/95 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                <span className="intro-word-1 font-light text-white/80">Crafting</span>
                <span className="intro-word-2 font-bold text-white">Cinematic</span>
                <span className="intro-word-3 font-light text-white/80">Excellence</span>
              </h1>
            )}

            {introPhase === 'name' && (
              <div className="intro-name-in space-y-2.5">
                <p className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
                  Surafiel Ganamo
                </p>
                <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.28em] text-violet-200/75">
                  Video Editor · Colorist · 3D Motion
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              skipIntro();
            }}
            className="absolute bottom-8 right-8 text-xs font-medium tracking-wider uppercase text-white/50 hover:text-white/90 transition-colors"
          >
            Skip Intro →
          </button>
        </div>
      )}

      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 pointer-events-none">
        <div
          ref={topProgressRef}
          className="h-full bg-gradient-to-r from-violet-700 via-purple-500 to-emerald-400"
          style={{ width: '0%' }}
        />
      </div>

      {/* ====================================================================
          FLOATING GLASSMORPHIC PILL NAVBAR
      ==================================================================== */}
      <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6">
        <div
          className={`max-w-5xl mx-auto rounded-full border backdrop-blur-md px-4 sm:px-6 h-14 flex items-center justify-between transition-colors ${
            isDark
              ? 'bg-slate-900/90 border-slate-800 shadow-lg'
              : 'bg-white/90 border-gray-200/80 shadow-sm'
          }`}
        >
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 font-extrabold tracking-tight"
          >
            <span className="w-7 h-7 rounded-full bg-violet-700 text-white text-xs font-black flex items-center justify-center">
              SG
            </span>
            <span className="text-sm sm:text-base">
              Surafiel<span className="text-violet-700">.</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {TIMELINE_SECTIONS.slice(1).map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors hover:text-violet-700 ${
                  isDark ? 'text-slate-300' : 'text-gray-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => setAiOpen(true)}
              className="inline-flex items-center gap-1.5 text-violet-700 dark:text-violet-400 font-semibold hover:opacity-80 transition-opacity"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Ask AI
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle Light or Dark Studio Mode"
              className={`p-2 rounded-full border transition-colors ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                  : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => scrollToSection('hire')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-violet-700 hover:bg-violet-800 text-white font-semibold text-xs sm:text-sm shadow-sm transition-colors"
            >
              Book Interview
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-full border ${subtleBorder}`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className={`md:hidden max-w-5xl mx-auto mt-2 rounded-2xl border p-3 space-y-1 backdrop-blur-md ${
              isDark
                ? 'bg-slate-900/95 border-slate-800'
                : 'bg-white/95 border-gray-200 shadow-lg'
            }`}
          >
            {TIMELINE_SECTIONS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  scrollToSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left py-2 px-3 rounded-xl text-sm font-semibold hover:bg-violet-50 hover:text-violet-700"
              >
                {item.code} · {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setAiOpen(true);
              }}
              className="w-full text-left py-2 px-3 rounded-xl text-sm font-semibold text-violet-700 hover:bg-violet-50 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Ask AI Twin
            </button>
          </div>
        )}
      </header>

      {/* ====================================================================
          01. HERO SECTION WITH SCROLL-REACTIVE 3D STAGE & OFFSET PARALLAX CHIPS
      ==================================================================== */}
      <section id="hero" className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-x-clip">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border bg-white/90 border-gray-200/80 shadow-xs mb-6">
            <span className="px-2 py-0.5 rounded-full bg-violet-700 text-white text-[11px] font-bold">
              Available
            </span>
            <span className="text-xs font-medium text-gray-700">
              Remote &amp; Studio Roles • {PROFILE.location}
            </span>
          </div>

          <h1
            className={`text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.06] ${
              isDark ? 'text-white' : 'text-[#111827]'
            }`}
          >
            Turn Raw Footage Into{' '}
            <span className="text-violet-700">Unforgettable</span> Visual Stories.
          </h1>

          <p className={`mt-5 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed ${mutedText}`}>
            I&apos;m <strong className={isDark ? 'text-white' : 'text-gray-900'}>{PROFILE.name}</strong> —{' '}
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={() => setShowreelOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white font-semibold text-sm sm:text-base shadow-md shadow-violet-700/20 transition-all hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-white" />
              Watch Showreel
            </button>
            <button
              onClick={() => setAiOpen(true)}
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base border transition-all hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-white hover:bg-slate-800'
                  : 'bg-white border-gray-200 text-gray-900 hover:bg-gray-50 shadow-xs'
              }`}
            >
              <Sparkles className="w-4 h-4 text-violet-700" />
              Interview My AI Twin
            </button>
          </div>

          {/* 3D Scroll-Reactive Showreel Stage + Offset Parallax Metric Chips */}
          <div className="relative mt-14 sm:mt-16 xl:px-14">
            {/* Left Parallax Chips (Positioned cleanly outside/offset on xl screens) */}
            <div
              ref={parallaxLeftRef}
              className="hidden xl:flex flex-col gap-3 absolute -left-16 top-16 z-20 will-change-transform"
            >
              <div className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border shadow-md backdrop-blur-md ${cardSurface}`}>
                <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
                  <Film className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-extrabold">4+ Years Exp</p>
                  <p className={`text-[10px] ${mutedText}`}>Commercial &amp; Social</p>
                </div>
              </div>
              <div className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border shadow-md backdrop-blur-md ${cardSurface}`}>
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-extrabold">40%+ Faster AI Pre-Prod</p>
                  <p className={`text-[10px] ${mutedText}`}>Storyboards &amp; B-Roll</p>
                </div>
              </div>
            </div>

            {/* Right Parallax Chips (Positioned cleanly outside/offset on xl screens) */}
            <div
              ref={parallaxRightRef}
              className="hidden xl:flex flex-col gap-3 absolute -right-16 bottom-12 z-20 will-change-transform"
            >
              <div className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border shadow-md backdrop-blur-md ${cardSurface}`}>
                <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
                  <Palette className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-extrabold">DaVinci Resolve Studio</p>
                  <p className={`text-[10px] ${mutedText}`}>Color Science &amp; Fusion</p>
                </div>
              </div>
              <div className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border shadow-md backdrop-blur-md ${cardSurface}`}>
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-extrabold">BSc Electrical Eng. &apos;27</p>
                  <p className={`text-[10px] ${mutedText}`}>AASTU • GPU Mastery</p>
                </div>
              </div>
            </div>

            {/* Centerpiece 3D-Tilting Showreel Card */}
            <div
              ref={heroStageRef}
              onClick={() => setShowreelOpen(true)}
              className={`cursor-pointer group rounded-3xl border p-2.5 sm:p-4 shadow-2xl will-change-transform transition-colors ${
                isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200/90'
              }`}
              style={{ transform: 'perspective(1200px) rotateX(12deg) scale(0.96)' }}
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-violet-950 to-indigo-950 flex flex-col justify-between p-5 sm:p-8 text-white">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/15">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    2026 STUDIO SHOWREEL • 4K HDR
                  </span>
                  <span className="text-violet-200 hidden sm:inline">
                    24.00 FPS • RESOLVE + AFTER EFFECTS
                  </span>
                </div>

                <div className="my-auto flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-violet-600 group-hover:bg-violet-500 text-white flex items-center justify-center shadow-2xl shadow-violet-600/40 transition-transform group-hover:scale-110">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-1" />
                  </div>
                  <p className="mt-4 text-sm sm:text-base font-bold">
                    Click to Launch Commercial, 3D Motion &amp; Color Reel
                  </p>
                  <p className="text-xs text-violet-200/80 mt-1">
                    Scroll down to watch the stage straighten into focus
                  </p>
                </div>

                <div className="grid grid-cols-12 gap-1.5 h-1.5 opacity-85">
                  <div className="col-span-5 rounded-full bg-violet-400" />
                  <div className="col-span-3 rounded-full bg-emerald-400" />
                  <div className="col-span-4 rounded-full bg-amber-400" />
                </div>
              </div>
            </div>

            {/* Responsive Metric Chips (Below Stage on < xl screens) */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 xl:hidden">
              {[
                { label: '4+ Years Exp', sub: 'Commercial & Social' },
                { label: '40%+ Faster AI', sub: 'Pre-Production' },
                { label: 'DaVinci Resolve', sub: 'Color & Fusion' },
                { label: "AASTU Eng. '27", sub: 'GPU Pipeline' },
              ].map((m) => (
                <div key={m.label} className={`p-3 rounded-2xl border text-left ${cardSurface}`}>
                  <p className="text-xs font-extrabold">{m.label}</p>
                  <p className={`text-[11px] ${mutedText}`}>{m.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          TRUSTED COLLABORATIONS — BRANDS, STUDIOS & CREATORS WITH REAL PHOTOS
      ==================================================================== */}
      <section id="clients" className="py-16 sm:py-22 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <GlideReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
              Trusted Collaborations
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
              Brands, Studios &amp; Creators I&apos;ve Worked With
            </h2>
            <p className={`mt-2 text-sm sm:text-base ${mutedText}`}>
              Click any partner card to ask my AI Interview Twin about the deliverables and
              workflow.
            </p>
          </GlideReveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {COLLABORATORS.map((partner, idx) => (
              <GlideReveal key={partner.id} delay={idx * 70}>
                <div
                  onClick={() => {
                    setAiOpen(true);
                    handleAskQuestion(partner.aiPrompt);
                  }}
                  className={`group cursor-pointer rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/80 hover:shadow-lg ${cardSurface}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <PartnerAvatar partner={partner} />

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold ${partner.badgeStyle}`}
                      >
                        {partner.badge}
                      </span>
                      <a
                        href={partner.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        title={`Visit ${partner.name}`}
                        aria-label={`Visit ${partner.name}`}
                        className={`p-1.5 rounded-full border transition-colors ${
                          isDark
                            ? 'border-slate-700 text-slate-400 hover:text-white hover:border-violet-500'
                            : 'border-gray-200 text-gray-500 hover:text-violet-700 hover:border-violet-300'
                        }`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-xl font-extrabold group-hover:text-violet-700 transition-colors">
                      {partner.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-violet-700">
                      {partner.role}
                    </p>
                    <p className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                      {partner.summary}
                    </p>
                  </div>

                  <div
                    className={`mt-5 pt-4 border-t flex items-center justify-between text-xs font-bold text-violet-700 ${subtleBorder}`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Ask AI Twin
                    </span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </GlideReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          02. SCROLL-DRAWN CAREER TIMELINE ("THE JOURNEY")
      ==================================================================== */}
      <section id="journey" ref={journeySectionRef} className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <GlideReveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
              02 · The Journey
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
              Scroll-Drawn Career &amp; Production Timeline
            </h2>
            <p className={`mt-2 text-sm sm:text-base ${mutedText}`}>
              Watch the timeline spine draw as you scroll. Click any milestone to inspect the
              behind-the-scenes workflow and measurable impact.
            </p>
          </GlideReveal>

          <div className="relative">
            <div
              className={`absolute left-5 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-1 rounded-full ${
                isDark ? 'bg-slate-800' : 'bg-gray-200'
              }`}
            />
            <div
              ref={journeySpineRef}
              className="absolute left-5 sm:left-1/2 sm:-translate-x-1/2 top-0 w-1 rounded-full bg-gradient-to-b from-violet-700 via-purple-500 to-emerald-400 shadow-[0_0_16px_rgba(109,40,217,0.5)] will-change-[height]"
              style={{ height: '0%' }}
            />

            <div className="space-y-10">
              {JOURNEY_MILESTONES.map((item, idx) => {
                const isExpanded = expandedMilestone === item.id;
                const isLeft = idx % 2 === 0;
                return (
                  <GlideReveal key={item.id} delay={idx * 80}>
                    <div
                      className={`relative flex flex-col sm:flex-row items-start ${
                        isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                      }`}
                    >
                      <button
                        onClick={() => setExpandedMilestone(isExpanded ? '' : item.id)}
                        aria-label={`Inspect ${item.title}`}
                        className={`absolute left-5 sm:left-1/2 -translate-x-1/2 mt-6 w-5 h-5 rounded-full border-4 z-10 transition-transform duration-300 ${
                          isExpanded
                            ? 'bg-emerald-400 border-violet-700 scale-125 shadow-lg shadow-violet-600/40'
                            : 'bg-white border-violet-700 hover:scale-110'
                        }`}
                      />

                      <div
                        className={`w-full sm:w-[46%] pl-14 sm:pl-0 ${
                          isLeft ? 'sm:pr-10' : 'sm:pl-10'
                        }`}
                      >
                        <div
                          onClick={() => setExpandedMilestone(isExpanded ? '' : item.id)}
                          className={`cursor-pointer rounded-3xl border p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 ${
                            isExpanded
                              ? isDark
                                ? 'bg-slate-900 border-violet-500/70 shadow-xl shadow-violet-900/20'
                                : 'bg-white border-violet-400 shadow-lg shadow-violet-200/50'
                              : cardSurface
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold">
                              {item.year}
                            </span>
                            <span className={`text-xs font-semibold flex items-center gap-1 ${mutedText}`}>
                              {isExpanded ? 'Hide Breakdown' : 'Inspect Workflow'}
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                                  isExpanded ? 'rotate-180 text-violet-700' : ''
                                }`}
                              />
                            </span>
                          </div>

                          <h3 className="text-lg sm:text-xl font-extrabold">{item.title}</h3>
                          <p className="text-xs font-semibold text-violet-700 mt-0.5">
                            {item.subtitle}
                          </p>
                          <p className={`mt-2.5 text-sm leading-relaxed ${mutedText}`}>
                            {item.summary}
                          </p>

                          {isExpanded && (
                            <div
                              className={`mt-4 pt-4 border-t space-y-3 text-xs sm:text-sm ${subtleBorder}`}
                            >
                              <div>
                                <span className="font-bold uppercase tracking-wider text-[11px] text-violet-700">
                                  Behind-the-Scenes Workflow
                                </span>
                                <p className={`mt-1 leading-relaxed ${mutedText}`}>
                                  {item.workflow}
                                </p>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {item.tools.map((t) => (
                                  <span
                                    key={t}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                                      isDark
                                        ? 'bg-slate-800 text-slate-200'
                                        : 'bg-violet-50 text-violet-800'
                                    }`}
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                              <div className="flex items-start gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-semibold text-xs">
                                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                                <span>{item.impact}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </GlideReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          03. SCROLL-DRIVEN DAVINCI RESOLVE COLOR GRADING LAB & LIVE RGB SCOPES
      ==================================================================== */}
      <section id="color-lab" ref={colorLabSectionRef} className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <GlideReveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
              03 · Interactive Color Lab
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
              Scroll-Driven DaVinci Resolve Grading Suite
            </h2>
            <p className={`mt-2 text-sm sm:text-base ${mutedText}`}>
              Scroll down to watch the RAW LOG → DaVinci Graded wipe sweep across the frame and
              animate the RGB Parade scopes, or grab the handle to inspect manually.
            </p>
          </GlideReveal>

          <GlideReveal>
            <div className={`rounded-3xl border p-5 sm:p-8 ${cardSurface}`}>
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                {/* Left Controls + Live RGB Scopes */}
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold">
                        <Palette className="w-3.5 h-3.5" /> Node-Based Color Science
                      </span>
                      <span
                        ref={colorLabPctRef}
                        className="text-[11px] font-mono font-bold text-violet-700"
                      >
                        50% GRADED
                      </span>
                    </div>
                    <p className="mt-2.5 text-[11px] font-mono font-semibold text-violet-700/90">
                      Lalibela, Ethiopia — Golden Hour (RAW LOG → DaVinci Wide Gamut)
                    </p>
                    <h3 className="mt-1.5 text-2xl font-extrabold">
                      {LUT_PRESETS[lutPreset].label}
                    </h3>
                    <p className={`mt-1.5 text-sm leading-relaxed ${mutedText}`}>
                      {LUT_PRESETS[lutPreset].desc}
                    </p>
                  </div>

                  {/* LUT Preset Buttons */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
                        Select DaVinci LUT Preset
                      </p>
                      {isManualColorMode && (
                        <button
                          onClick={() => {
                            isManualColorOverrideRef.current = false;
                            setIsManualColorMode(false);
                          }}
                          className="text-[11px] font-semibold text-violet-700 hover:underline flex items-center gap-1"
                        >
                          <RefreshCw className="w-3 h-3" /> Sync to Scroll
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(LUT_PRESETS).map(([key, preset]) => (
                        <button
                          key={key}
                          onClick={() => setLutPreset(key)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                            lutPreset === key
                              ? 'bg-violet-700 text-white border-violet-700 shadow-sm'
                              : isDark
                              ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                              : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Animated RGB Waveform / Parade Scope Bars */}
                  <div
                    className={`rounded-2xl border p-4 ${
                      isDark ? 'bg-slate-950 border-slate-800' : 'bg-gray-950 border-gray-800 text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-3">
                      <span>RGB PARADE SCOPE (SCROLL-REACTIVE)</span>
                      <span className="text-emerald-400">REC.709 / HDR</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 h-24 items-end">
                      {[
                        { channel: 'R', color: 'bg-rose-500', offset: 0 },
                        { channel: 'G', color: 'bg-emerald-400', offset: 6 },
                        { channel: 'B', color: 'bg-sky-400', offset: 12 },
                      ].map((ch) => (
                        <div key={ch.channel} className="flex items-end gap-1 h-full">
                          {[0, 1, 2, 3, 4, 5].map((i) => (
                            <div
                              key={i}
                              ref={(el) => {
                                scopeBarsRef.current[ch.offset + i] = el;
                              }}
                              className={`flex-1 rounded-t ${ch.color} opacity-90 transition-[height] duration-150`}
                              style={{ height: '55%' }}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Scroll-Driven Split Slider: Lalibela, Ethiopia Golden Hour */}
                <div className="lg:col-span-7">
                  <div
                    ref={sliderContainerRef}
                    onMouseDown={(e) => {
                      isDraggingSliderRef.current = true;
                      updateSliderFromClientX(e.clientX);
                    }}
                    onTouchStart={(e) => updateSliderFromClientX(e.touches[0].clientX)}
                    onTouchMove={(e) => updateSliderFromClientX(e.touches[0].clientX)}
                    className="relative h-[460px] sm:h-[540px] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none border border-gray-200/80 shadow-xl bg-slate-900"
                  >
                    {/* Graded Layer (Full Frame) */}
                    <div className="absolute inset-0">
                      <div
                        className="w-full h-full transition-[filter] duration-300"
                        style={{ filter: LUT_PRESETS[lutPreset].filter }}
                      >
                        <LalibelaSunsetScene variant="graded" />
                      </div>
                      {!lalibelaImgHidden && (
                        <img
                          src="/images/lalibela-sunset.jpg"
                          alt="Lalibela, Ethiopia Sunset — DaVinci Resolve Graded"
                          onError={() => setLalibelaImgHidden(true)}
                          className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-300"
                          style={{ filter: LUT_PRESETS[lutPreset].filter }}
                          draggable={false}
                        />
                      )}
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-violet-700/95 text-white text-[11px] font-bold shadow-xs z-10">
                        GRADED: {LUT_PRESETS[lutPreset].label}
                      </span>
                    </div>

                    {/* RAW LOG Flat Layer (Clipped from Right by Scroll/Drag) */}
                    <div
                      ref={colorLabRawRef}
                      className="absolute inset-0 overflow-hidden will-change-[clip-path]"
                      style={{ clipPath: 'inset(0 50% 0 0)' }}
                    >
                      <div className="w-full h-full filter saturate-[0.38] contrast-[0.78] brightness-[1.06] sepia-[0.08]">
                        <LalibelaSunsetScene variant="raw" />
                      </div>
                      {!lalibelaImgHidden && (
                        <img
                          src="/images/lalibela-sunset.jpg"
                          alt="Lalibela, Ethiopia Sunset — RAW LOG Flat"
                          onError={() => setLalibelaImgHidden(true)}
                          className="absolute inset-0 w-full h-full object-cover filter saturate-[0.38] contrast-[0.78] brightness-[1.06] sepia-[0.08]"
                          draggable={false}
                        />
                      )}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-gray-900/90 text-gray-200 text-[11px] font-bold z-10">
                        BEFORE: RAW LOG FLAT
                      </span>
                    </div>

                    {/* Bottom Footage Metadata Bar */}
                    <div className="pointer-events-none absolute bottom-3 inset-x-3 z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-white/90 bg-black/45 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/10">
                      <span>Lalibela, Ethiopia — Golden Hour (RAW LOG → DaVinci Wide Gamut)</span>
                      <span className="hidden sm:inline text-amber-300">24 FPS • 12-BIT</span>
                    </div>

                    {/* Vertical Wipe Handle */}
                    <div
                      ref={colorLabHandleRef}
                      className="absolute top-0 bottom-0 w-0.5 bg-white z-20 will-change-[left]"
                      style={{ left: '50%' }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-violet-700 border-2 border-violet-700 shadow-xl flex items-center justify-center">
                        <Sliders className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlideReveal>
        </div>
      </section>

      {/* ====================================================================
          04. INTERACTIVE 3D-TILT PROJECT SHOWCASE + CATEGORY FILTERS
      ==================================================================== */}
      <section id="showcase" className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <GlideReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
                04 · Selected Showcase
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-black tracking-tight">
                Interactive 3D Case Studies
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    activeCategory === cat
                      ? 'bg-violet-700 text-white border-violet-700 shadow-xs'
                      : isDark
                      ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </GlideReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => (
              <GlideReveal key={project.id} delay={idx * 75}>
                <TiltProjectCard
                  project={project}
                  isDark={isDark}
                  cardSurface={cardSurface}
                  mutedText={mutedText}
                  onOpen={setActiveProject}
                />
              </GlideReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          DUAL-ROW INFINITE TOOL MARQUEE ("TECHNICAL ARSENAL")
      ==================================================================== */}
      <section id="arsenal" className="py-12 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
              Technical Arsenal
            </span>
            <p className={`text-xs sm:text-sm ${mutedText}`}>
              Hover to pause • Click any tool to inspect how I use it in production
            </p>
          </div>
          {selectedTool && (
            <div className={`px-3.5 py-2 rounded-xl border text-xs font-medium ${cardSurface}`}>
              <strong className="text-violet-700">{selectedTool.name}:</strong>{' '}
              <span className={mutedText}>{selectedTool.note}</span>
            </div>
          )}
        </div>

        <div className="marquee-wrap space-y-3">
          <div className="animate-marquee-left gap-3">
            {[...ARSENAL_ROW_1, ...ARSENAL_ROW_1, ...ARSENAL_ROW_1].map((tool, i) => {
              const active = selectedTool?.name === tool.name;
              return (
                <button
                  key={`r1-${i}`}
                  onClick={() => setSelectedTool(tool)}
                  className={`mx-1.5 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-violet-700 text-white border-violet-700 shadow-sm'
                      : isDark
                      ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-violet-500'
                      : 'bg-white border-gray-200 text-gray-800 hover:border-violet-400 shadow-xs'
                  }`}
                >
                  ● {tool.name}
                </button>
              );
            })}
          </div>

          <div className="animate-marquee-right gap-3">
            {[...ARSENAL_ROW_2, ...ARSENAL_ROW_2, ...ARSENAL_ROW_2].map((tool, i) => {
              const active = selectedTool?.name === tool.name;
              return (
                <button
                  key={`r2-${i}`}
                  onClick={() => setSelectedTool(tool)}
                  className={`mx-1.5 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-violet-700 text-white border-violet-700 shadow-sm'
                      : isDark
                      ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-emerald-500'
                      : 'bg-white border-gray-200 text-gray-800 hover:border-violet-400 shadow-xs'
                  }`}
                >
                  ◆ {tool.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          05. STANDALONE INTERACTIVE ROLE-FIT MATCHER SECTION
      ==================================================================== */}
      <section id="role-fit" className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <GlideReveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" /> 05 · Built for Hiring Teams
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">
              Interactive Role-Fit Matcher
            </h2>
            <p className={`mt-2 text-sm sm:text-base ${mutedText}`}>
              Check the skills your studio or agency needs to calculate an instant CV match score
              and send your tailored checklist straight to my floating AI Interview Twin.
            </p>
          </GlideReveal>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Left/Main Interactive Skill Checklist Grid */}
            <GlideReveal className={`lg:col-span-8 rounded-3xl border p-6 sm:p-8 ${cardSurface}`}>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-lg font-extrabold">Select Required Production Skills</h3>
                  <p className={`text-xs mt-0.5 ${mutedText}`}>
                    Click any card to toggle and reveal verified CV proof.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold">
                  {checkedSkills.length} / {ROLE_FIT_SKILLS.length} Selected
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {ROLE_FIT_SKILLS.map((skill) => {
                  const active = checkedSkills.includes(skill.id);
                  return (
                    <label
                      key={skill.id}
                      className={`block p-4 rounded-2xl border cursor-pointer transition-all ${
                        active
                          ? isDark
                            ? 'border-violet-500/70 bg-violet-950/40 shadow-sm'
                            : 'border-violet-300 bg-violet-50/75 shadow-xs'
                          : isDark
                          ? 'border-slate-800 hover:border-slate-700'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleSkill(skill.id)}
                            className="w-4 h-4 mt-0.5 accent-violet-700 rounded shrink-0"
                          />
                          <span className="text-xs sm:text-sm font-bold leading-snug">
                            {skill.label}
                          </span>
                        </div>
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            active ? 'text-violet-700' : 'text-gray-300'
                          }`}
                        />
                      </div>
                      <p className={`mt-2 pl-6 text-xs leading-relaxed ${mutedText}`}>
                        {skill.proof}
                      </p>
                    </label>
                  );
                })}
              </div>
            </GlideReveal>

            {/* Right Live Match Score Gauge & AI Twin Bridge */}
            <GlideReveal
              delay={100}
              className={`lg:col-span-4 rounded-3xl border p-6 sm:p-8 flex flex-col justify-between space-y-6 ${cardSurface}`}
            >
              <div className="text-center space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
                  Live Role-Fit Gauge
                </span>

                {/* Circular Match Gauge */}
                <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                      className={isDark ? 'text-slate-800' : 'text-gray-100'}
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="url(#roleFitGrad)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={326.7}
                      strokeDashoffset={326.7 - (326.7 * matchScore) / 100}
                      className="transition-all duration-500 ease-out"
                    />
                    <defs>
                      <linearGradient id="roleFitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6D28D9" />
                        <stop offset="100%" stopColor="#10B981" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-violet-700">{matchScore}%</span>
                    <span className={`text-[10px] font-bold uppercase ${mutedText}`}>CV Match</span>
                  </div>
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                  {matchScore >= 75
                    ? 'Strong end-to-end match! Surafiel covers your editing, color, motion, and pipeline needs.'
                    : matchScore > 0
                    ? 'Solid alignment on selected skills—click below to ask his AI Twin for tailored project examples.'
                    : 'Select skills on the left to evaluate role alignment.'}
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={handleAskAboutSelectedSkills}
                  className="w-full py-3.5 px-4 rounded-xl bg-violet-700 hover:bg-violet-800 text-white font-semibold text-xs sm:text-sm shadow-md shadow-violet-700/20 flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
                >
                  <Sparkles className="w-4 h-4" />
                  Ask AI Twin about selected skills
                </button>
                <button
                  onClick={() => scrollToSection('hire')}
                  className={`w-full py-3 px-4 rounded-xl border font-semibold text-xs sm:text-sm transition-colors ${
                    isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-200 hover:bg-slate-800'
                      : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  Book Interview Directly
                </button>
              </div>
            </GlideReveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          06. INTERACTIVE PROJECT ESTIMATOR & INTERVIEW BOOKING
      ==================================================================== */}
      <section id="hire" className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <GlideReveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
              06 · Scope &amp; Hire
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
              Interactive Project Estimator &amp; Interview Booking
            </h2>
          </GlideReveal>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Project Scope Estimator */}
            <GlideReveal className={`lg:col-span-6 rounded-3xl border p-6 sm:p-8 space-y-6 ${cardSurface}`}>
              <div>
                <h3 className="text-lg font-extrabold flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-violet-700" />
                  Instant Turnaround &amp; Deliverables Estimator
                </h3>
                <p className={`text-xs mt-1 ${mutedText}`}>
                  Configure your project scope to preview estimated turnaround and deliverables.
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-violet-700 mb-2">
                  1. Project Type
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'social', label: 'Social Reels' },
                    { id: 'commercial', label: 'Commercial' },
                    { id: 'campaign', label: 'Full Campaign' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setEstType(opt.id)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                        estType === opt.id
                          ? 'bg-violet-700 text-white border-violet-700'
                          : isDark
                          ? 'bg-slate-800 border-slate-700 text-slate-300'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-violet-700 mb-2">
                  2. Turnaround Speed
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'standard', label: 'Standard Studio Pace' },
                    { id: 'rush', label: 'Priority Rush Delivery' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setEstSpeed(opt.id)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                        estSpeed === opt.id
                          ? 'bg-violet-700 text-white border-violet-700'
                          : isDark
                          ? 'bg-slate-800 border-slate-700 text-slate-300'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-violet-700 mb-2">
                  3. Post-Production Add-Ons
                </p>
                <div className="space-y-2">
                  {[
                    { key: 'color', label: 'DaVinci Resolve Studio Color Grade & LUT' },
                    { key: 'motion3d', label: 'After Effects 3D Motion Graphics' },
                    { key: 'aiPreProd', label: 'AI-Accelerated Pre-Prod (-40% Time)' },
                  ].map((addon) => (
                    <label
                      key={addon.key}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer text-xs sm:text-sm font-semibold ${
                        estAddons[addon.key]
                          ? isDark
                            ? 'border-violet-500/60 bg-violet-950/30'
                            : 'border-violet-300 bg-violet-50/70'
                          : isDark
                          ? 'border-slate-800 bg-slate-950/60'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <span>{addon.label}</span>
                      <input
                        type="checkbox"
                        checked={estAddons[addon.key]}
                        onChange={() =>
                          setEstAddons((prev) => ({ ...prev, [addon.key]: !prev[addon.key] }))
                        }
                        className="w-4 h-4 accent-violet-700 rounded"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-2xl p-4 border ${
                  isDark
                    ? 'bg-slate-950 border-violet-500/40'
                    : 'bg-violet-50/80 border-violet-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-violet-700 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Estimated Turnaround
                  </span>
                  <span className="text-xl font-black text-violet-700">
                    ~{estimatorSummary.days} {estimatorSummary.days === 1 ? 'Day' : 'Days'}
                  </span>
                </div>
                <ul className="space-y-1">
                  {estimatorSummary.deliverables.map((d) => (
                    <li key={d} className="text-xs flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlideReveal>

            {/* Book Interview / Send Brief Form */}
            <GlideReveal
              delay={100}
              className={`lg:col-span-6 rounded-3xl border p-6 sm:p-8 space-y-6 ${cardSurface}`}
            >
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => copyToClipboard(PROFILE.email, 'email')}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold ${
                    isDark ? 'bg-slate-950 border-slate-800' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5 text-violet-700" />
                  {PROFILE.email}
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-60" />
                  )}
                </button>
                <button
                  onClick={() => copyToClipboard(PROFILE.phone, 'phone')}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold ${
                    isDark ? 'bg-slate-950 border-slate-800' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5 text-violet-700" />
                  {PROFILE.phone}
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-60" />
                  )}
                </button>
              </div>

              {formSubmitted ? (
                <div className="p-8 rounded-2xl border border-violet-300 bg-violet-50/70 text-center space-y-3 text-gray-900">
                  <CheckCircle2 className="w-12 h-12 text-violet-700 mx-auto" />
                  <h3 className="text-2xl font-extrabold">Interview Request Delivered!</h3>
                  <p className="text-sm text-gray-600">
                    Thanks, <strong>{contactForm.name}</strong>. Your interview details have been
                    sent directly to <strong className="text-violet-700">{PROFILE.email}</strong>,
                    and Surafiel will reply to{' '}
                    <strong className="text-violet-700">{contactForm.email}</strong> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormError('');
                      setContactForm({ name: '', company: '', email: '', message: '' });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold hover:bg-gray-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInterviewSubmit} className="space-y-3.5">
                  <h3 className="text-lg font-extrabold flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-violet-700" />
                    Book an Interview / Send Brief
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:border-violet-600 ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-white'
                          : 'bg-gray-50 border-gray-200 text-gray-900'
                      }`}
                    />
                    <input
                      type="text"
                      placeholder="Company / Studio"
                      value={contactForm.company}
                      onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:border-violet-600 ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-white'
                          : 'bg-gray-50 border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="Work Email *"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:border-violet-600 ${
                      isDark
                        ? 'bg-slate-950 border-slate-800 text-white'
                        : 'bg-gray-50 border-gray-200 text-gray-900'
                    }`}
                  />
                  <textarea
                    rows={4}
                    placeholder="Share role details, test edit link, or preferred interview time..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:border-violet-600 ${
                      isDark
                        ? 'bg-slate-950 border-slate-800 text-white'
                        : 'bg-gray-50 border-gray-200 text-gray-900'
                    }`}
                  />

                  {formError && (
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-2.5">
                      <p className="font-medium leading-relaxed">{formError}</p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={buildGmailComposeUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-700 text-white font-semibold hover:bg-violet-800 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" /> Send via Gmail
                        </a>
                        <a
                          href={buildInterviewMailto()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-950 font-semibold hover:bg-amber-100 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Default Mail App
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingForm}
                    className="w-full py-3.5 rounded-xl bg-violet-700 hover:bg-violet-800 disabled:opacity-60 text-white font-semibold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    {isSubmittingForm ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Sending Interview Request...
                      </>
                    ) : (
                      <>
                        Send Interview Request
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              <div className={`pt-2 flex items-center gap-2 text-xs ${mutedText}`}>
                <MapPin className="w-3.5 h-3.5 text-violet-700 shrink-0" />
                <span>
                  {PROFILE.location} • {PROFILE.education}
                </span>
              </div>
            </GlideReveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          PERSISTENT, SECTION-AWARE FLOATING AI INTERVIEW TWIN WIDGET
          Positioned cleanly ABOVE the bottom NLE scrubber (bottom-20 sm:bottom-24)
      ==================================================================== */}
      <div className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 z-50 flex flex-col items-end">
        {aiOpen ? (
          <div
            className={`w-[calc(100vw-2rem)] sm:w-[400px] h-[520px] max-h-[72vh] rounded-3xl border backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden transition-all ${
              isDark
                ? 'bg-slate-900/95 border-slate-700 text-slate-100'
                : 'bg-white/95 border-gray-200/90 text-gray-900'
            }`}
          >
            {/* Floating Chat Header */}
            <div
              className={`px-4 py-3.5 border-b flex items-center justify-between gap-2 shrink-0 ${subtleBorder}`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative w-9 h-9 rounded-full bg-violet-700 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Bot className="w-5 h-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white dark:border-slate-900 animate-pulse" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-extrabold truncate">Surafiel&apos;s AI Twin</h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-violet-700 dark:text-violet-400">
                      <Sparkles className="w-2.5 h-2.5" /> {aiEngineLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={handleResetChat}
                  title="Reset Chat"
                  aria-label="Reset Chat"
                  className={`p-1.5 rounded-full transition-colors ${
                    isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'
                  }`}
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setAiOpen(false)}
                  title="Minimize AI Twin"
                  aria-label="Minimize AI Twin"
                  className={`p-1.5 rounded-full transition-colors ${
                    isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-gray-100 text-gray-600'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Section-Aware Quick Prompt Chips */}
            <div className={`px-3.5 py-2.5 border-b shrink-0 ${subtleBorder}`}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-violet-700">
                  {SECTION_AI_CONTEXT[activeSection]?.badge || 'Ask AI Twin'}
                </span>
                <span className={`text-[10px] ${mutedText}`}>Section-aware</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  SECTION_AI_CONTEXT[activeSection]?.prompts || SECTION_AI_CONTEXT.hero.prompts
                ).map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleAskQuestion(chip)}
                    disabled={isAiThinking}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors disabled:opacity-50 ${
                      isDark
                        ? 'bg-slate-800 border-slate-700 text-slate-200 hover:border-violet-500'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-violet-400 hover:text-violet-700'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Internal-Only Scrollable Message Feed */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-3.5 space-y-3.5 scroll-smooth"
            >
              {qaMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex items-end gap-2 ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-violet-700 text-white font-medium rounded-br-sm'
                        : isDark
                        ? 'bg-slate-800 text-slate-200 rounded-bl-sm'
                        : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.followUps && (
                      <div className="mt-2 pt-2 border-t border-gray-300/30 flex flex-wrap gap-1.5">
                        {msg.followUps.map((f) => (
                          <button
                            key={f}
                            onClick={() => handleAskQuestion(f)}
                            disabled={isAiThinking}
                            className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-700/10 text-violet-700 dark:text-violet-300 hover:bg-violet-700/20"
                          >
                            {f} <ChevronRight className="w-2.5 h-2.5" />
                          </button>
                        ))}
                      </div>
                    )}
                    {msg.time && (
                      <span
                        className={`block mt-1 text-[9px] text-right ${
                          msg.role === 'user' ? 'text-violet-200' : mutedText
                        }`}
                      >
                        {msg.time}
                      </span>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isAiThinking && (
                <div className="flex items-end gap-2 justify-start">
                  <div className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div
                    className={`rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs flex items-center gap-1.5 ${
                      isDark ? 'bg-slate-800 text-slate-300' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    <span>Thinking</span>
                    <span className="inline-flex gap-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-bounce" />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-bounce"
                        style={{ animationDelay: '150ms' }}
                      />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-bounce"
                        style={{ animationDelay: '300ms' }}
                      />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskQuestion(qaInput);
              }}
              className={`p-3 border-t flex items-center gap-2 shrink-0 ${subtleBorder}`}
            >
              <input
                type="text"
                value={qaInput}
                onChange={(e) => setQaInput(e.target.value)}
                placeholder="Ask Surafiel's AI Twin..."
                className={`flex-1 px-3.5 py-2 rounded-xl text-xs sm:text-sm border focus:outline-none focus:border-violet-600 ${
                  isDark
                    ? 'bg-slate-950 border-slate-700 text-white placeholder-slate-500'
                    : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                }`}
              />
              <button
                type="submit"
                disabled={!qaInput.trim() || isAiThinking}
                className="p-2.5 rounded-xl bg-violet-700 hover:bg-violet-800 disabled:opacity-50 text-white transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col items-end gap-2">
            {/* Subtle Section-Aware Tooltip Pill */}
            <div
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-semibold shadow-md backdrop-blur-md ${
                isDark
                  ? 'bg-slate-900/90 border-slate-700 text-slate-200'
                  : 'bg-white/95 border-gray-200/90 text-gray-700'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {SECTION_AI_CONTEXT[activeSection]?.badge || 'Ask AI Twin'}
            </div>

            {/* Floating Royal-Purple FAB */}
            <button
              onClick={() => setAiOpen(true)}
              className="group inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-violet-700 hover:bg-violet-800 text-white font-bold text-xs sm:text-sm shadow-xl shadow-violet-700/30 transition-all hover:-translate-y-0.5"
              aria-label="Open Surafiel's AI Interview Twin"
            >
              <span className="relative flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-violet-700 animate-pulse" />
              </span>
              <span>Ask AI Twin</span>
            </button>
          </div>
        )}
      </div>

      {/* ====================================================================
          SAFE SHOWREEL LIGHTBOX MODAL (YOUTUBE ERROR 153 FIXED + FALLBACK)
      ==================================================================== */}
      {showreelOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowreelOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-slate-950 border border-slate-800 text-white overflow-hidden shadow-2xl"
          >
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Film className="w-5 h-5 text-violet-400" />
                <span className="font-bold text-sm sm:text-base">
                  Surafiel Ganamo — 2026 Studio Showreel
                </span>
              </div>
              <button
                onClick={() => setShowreelOpen(false)}
                className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700"
                aria-label="Close Showreel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={`${SHOWREEL_VIDEO_URL}?autoplay=1&rel=0`}
                title="Surafiel Ganamo Studio Showreel"
                className="w-full h-full"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="p-4 border-t border-slate-800 flex items-center justify-end">
              <a
                href={SHOWREEL_WATCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-semibold transition-colors"
              >
                Watch on YouTube <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SAFE PROJECT BREAKDOWN MODAL (STRICT OPTIONAL CHAINING)
      ==================================================================== */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-3xl rounded-3xl border overflow-hidden shadow-2xl my-auto ${
              isDark
                ? 'bg-slate-900 border-slate-800 text-white'
                : 'bg-white border-gray-200 text-gray-900'
            }`}
          >
            <div className="p-5 border-b border-gray-200/20 flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  {activeProject?.category} • {activeProject?.duration}
                  {activeProject?.isShort ? ' • 9:16 SHORT' : ''}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                  {activeProject?.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className={`p-2 rounded-full ${
                  isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-gray-100 hover:bg-gray-200'
                }`}
                aria-label="Close Project Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeProject?.videoUrl && (
              <div className="w-full bg-black flex items-center justify-center">
                <div
                  className={
                    activeProject?.isShort
                      ? 'relative aspect-[9/16] max-h-[70vh] w-auto'
                      : 'relative w-full aspect-video'
                  }
                >
                  <iframe
                    src={`${activeProject?.videoUrl}?autoplay=1&rel=0`}
                    title={activeProject?.title || 'Project Video'}
                    className="w-full h-full"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            <div className="p-6 space-y-4">
              <p className={`text-sm leading-relaxed ${mutedText}`}>{activeProject?.brief}</p>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-violet-700 mb-2">
                  Key Results
                </h4>
                <ul className="space-y-1.5">
                  {activeProject?.results?.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {activeProject?.watchUrl && (
                <div className={`pt-4 border-t flex justify-end ${subtleBorder}`}>
                  <a
                    href={activeProject?.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-semibold transition-colors"
                  >
                    Watch on YouTube <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}