/**
 * Single source of truth for the profile shown on the homepage.
 * Edit this file to update the bio, experience, education, skills, awards,
 * languages and highlights. Projects and publications live in src/content/.
 */

import cvMeta from './cv.json';

const pages = (n: number | null) => (n ? `${n} ${n === 1 ? 'page' : 'pages'}` : 'PDF');

export type IconName =
  | 'mail'
  | 'school'
  | 'github'
  | 'linkedin'
  | 'scholar'
  | 'orcid'
  | 'youtube'
  | 'signal'
  | 'chip'
  | 'code'
  | 'briefcase'
  | 'beaker'
  | 'wrench';

export interface ProfileLink {
  label: string;
  url: string;
  icon: IconName;
}

export interface TimelineItem {
  title: string;
  org: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, omitted = present
  /** Plain text or simple inline HTML. */
  summary?: string;
  bullets?: string[];
}

export const profile = {
  name: 'Erfan Rasti',
  pronouns: 'he/him',
  status: '⚡',
  role: 'Telecommunication Engineer',
  location: 'Paris, France',
  email: 'erfanrasty@gmail.com',
  portfolio: 'https://erfanrasti.github.io/portfolio',
  description:
    'Erfan Rasti — Telecommunication engineer and M.Sc. student at Sorbonne Université. Research on 5G HetNets, Cell-Free Massive MIMO, RIS & metasurfaces, and deep reinforcement learning for wireless networks (IEEE TMC 2025).',

  /** Kept as data; intentionally not shown under the name in the hero. */
  organizations: [
    { name: 'Sorbonne Université — GeePs', url: 'https://www.geeps.centralesupelec.fr/' },
    { name: 'Amirkabir University of Technology', url: 'https://aut.ac.ir/en' },
  ],

  /** Labels come from src/data/cv.json, which scripts/fetch-cv.mjs refreshes on every deploy. */
  cv: [
    {
      label: 'Download CV',
      sub: `Full CV · ${pages(cvMeta.full.pages)} · ${cvMeta.full.label}`,
      url: '/uploads/resume.pdf',
      primary: true,
    },
    {
      label: 'One-Page CV',
      sub: `Summary · ${pages(cvMeta.onePage.pages)} · ${cvMeta.onePage.label}`,
      url: '/uploads/resume-one-page.pdf',
      primary: false,
    },
  ],

  links: [
    { label: 'E-mail Me', url: 'mailto:erfanrasty@gmail.com', icon: 'mail' },
    { label: 'Sorbonne Université e-mail', url: 'mailto:erfan.rasti@etu.sorbonne-universite.fr', icon: 'school' },
    { label: 'GitHub', url: 'https://github.com/erfanrasti', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/erfan-rasti/', icon: 'linkedin' },
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=vzeTLoIAAAAJ&hl=en', icon: 'scholar' },
    { label: 'ORCID', url: 'https://orcid.org/0009-0001-2809-813X', icon: 'orcid' },
    { label: 'YouTube', url: 'https://youtube.com/@erfanrasti?si=nWmvqvr4HJf16rMy', icon: 'youtube' },
  ] satisfies ProfileLink[],

  interests: [
    'Wireless Communication',
    'Deep Neural Networks',
    'Reinforcement Learning',
    'RIS & Metasurfaces',
    'Mobile Computing',
    'Computer Vision',
    'Digital Signal Processing',
  ],

  /** Core capabilities (from the one-page CV). */
  capabilities: [
    '5G & 5G-Advanced',
    'Cell-Free Massive MIMO',
    'Reconfigurable Intelligent Surfaces (RIS)',
    'Reinforcement Learning',
    'Deep Learning',
    'PyTorch',
    'TensorFlow',
    'scikit-learn',
    'Python',
    'MATLAB/Simulink',
    'COMSOL Multiphysics',
    'Signal & Image Processing',
    'LTE-Advanced',
    'Optimization',
    'C/C++',
    'Linux',
    'Git & CI/CD',
    'Docker',
    'Technical Writing & Teaching',
  ],

  /** Bio paragraphs (inline HTML allowed). */
  bio: [
    'Erfan Rasti is a forward-thinking telecommunication engineer with a deep command of wireless communications, digital signal processing, and intelligent systems. He is pursuing his M.Sc. in Telecommunication Engineering (WaveWiCom) at <b>Sorbonne Université</b> in Paris, supported by the French Embassy Master\'s Scholarship and the Sorbonne SFRI Scholarship.',
    'Combining solid theoretical expertise with hands-on research at the AUT-Wireless Research Lab and now at <b>GeePs</b>, he explores the intersection of deep learning, reinforcement learning, metasurfaces, and wireless communications for next-generation networks, from 5G and Cell-Free Massive MIMO to programmable surfaces that focus and steer waves.',
    'His recent contribution to the field is reflected in his publication in the <b>IEEE Transactions on Mobile Computing</b> (2025, corresponding author) and at IEEE IKT 2025: a deep reinforcement learning energy-saving method for 5G networks that used about 77% less energy than a genetic-algorithm benchmark, underscoring his commitment to advancing intelligent and efficient wireless communication systems. He has also taught DSP and computational intelligence labs and maintains open-source projects with 65+ stars on GitHub.',
    'See <a href="https://erfanrasti.github.io/portfolio">my portfolio</a> as an overview.',
  ],

  highlights: {
    title: 'Selected Impact',
    text: 'Results from my research on AI-driven 5G networks and wave control.',
    items: [
      { value: '~77%', label: 'Less network energy', detail: 'than a genetic-algorithm benchmark (5G HetNet, 400 users), published in IEEE TMC' },
      { value: '~9 ms', label: 'Per AI decision', detail: 'over 200× faster than GA, quick enough for live 5G networks' },
      { value: '2 IEEE', label: 'Papers', detail: 'on 5G network energy saving: IEEE Transactions on Mobile Computing and IEEE IKT 2025' },
      { value: '39.4 dB', label: 'Focusing contrast', detail: 'acoustic metasurface inverse design at GeePs, confirmed in COMSOL (40.3 dB)' },
      { value: '4+ yrs', label: 'Wireless research', detail: 'LTE-Advanced, 5G, 5G-Advanced and Cell-Free Massive MIMO' },
      { value: '1,400+', label: 'Contributions / year', detail: 'on GitHub, across research code, teaching material and open source' },
      { value: '65+★', label: 'Open source', detail: 'across my GitHub repositories (dotfiles 45★, Arch setup 16★, DSP lab, ML projects); 8 upstream fixes in noctalia (12k+★)' },
    ],
  },

  education: [
    {
      title: 'MSc Telecommunication Engineering (WaveWiCom)',
      org: 'Sorbonne Université, Paris, France',
      start: '2026-09',
      end: '2027-08',
      summary:
        'Program: Waves and Devices for Advanced Wireless Communication Systems (WaveWiCom), focused on wireless communications and electromagnetism. Funded by the <b>French Embassy Master\'s Scholarship</b> and the <b>Sorbonne SFRI Scholarship</b> (2026).',
    },
    {
      title: 'BS Electrical Engineering (Communication Focus)',
      org: 'Amirkabir University of Technology',
      start: '2019-10',
      end: '2024-04',
      bullets: [
        'GPA: 3.7/4.0 (17.68/20), ranked 15th among 120+ students',
        'Major: Electrical Engineering (Communication Engineering)',
        'Minor: Computer Science',
        'Thesis (defended): <i>Self-Organizing Network Coordination using Deep Reinforcement Learning</i>',
        'Supervisor: Prof. Abbas Mohammadi',
      ],
    },
    {
      title: 'HS Diploma (Mathematics & Physics)',
      org: 'National Organization for Development of Exceptional Talents (Sampad)',
      start: '2013-10',
      end: '2019-06',
      summary: 'GPA: 4.0/4.0',
    },
  ] satisfies TimelineItem[],

  work: [
    {
      title: 'Research Intern: Acoustic Metasurface Modeling and Inverse Design',
      org: 'GeePs, Sorbonne Université (Pierre and Marie Curie Campus), Paris',
      start: '2026-11',
      summary:
        'First-semester M.Sc. research project on RIS-inspired wave control, supervised by Prof. T. Karamanos and Prof. G. Valerio.',
      bullets: [
        'Built an analytical metasurface model that matches full-wave COMSOL simulations within <b>~7%</b>.',
        'Designed beam focusing and steering with adjoint topology optimization: <b>39.4 dB</b> contrast (40.3 dB in COMSOL).',
      ],
    },
    {
      title: 'Wireless Communication Engineer',
      org: 'AUT-Wireless Research Lab., Amirkabir University of Technology',
      start: '2022-12',
      end: '2026-01',
      summary: '4+ years in development and deployment (simulation) of 4G, 5G, and Cell-Free Massive MIMO networks.',
      bullets: [
        'Developed DQN/DDPG agents that switch 5G small cells between on/sleep/off modes, using only <b>22.97%</b> of the energy of a genetic-algorithm baseline (<b>~77% less</b>) at 400 users, with delay close to the all-on case.',
        'Cut decision time to <b>~9 ms</b> (0.45% of GA\'s and 0.79% of PSO\'s runtime), fast enough for real-time 5G operation.',
        'Built fully simulated, real-time dynamic HetNets, from LTE-Advanced to 5G, with macro, pico and small base stations as layered environments.',
        'Research projects: AP selection and AP location in Cell-Free Massive MIMO, RIS-assisted multiuser MISO with DRL, user-centric 5G energy saving, and self-organizing network coordination.',
      ],
    },
    {
      title: 'Instructor, Digital Signal Processing Laboratory',
      org: 'Amirkabir University of Technology',
      start: '2023-09',
      end: '2025-06',
      summary:
        'Fall 2023 & Spring 2025. Designed and taught a 4-module lab (signal basics, digital filter design, audio and image processing) with open-source MATLAB/Python materials; one module covers deep-learning filter design.',
    },
    {
      title: 'Teaching Assistant, Introduction to Computational Intelligence',
      org: 'Amirkabir University of Technology',
      start: '2023-09',
      end: '2025-01',
      summary:
        'Fall 2023 & Fall 2024. Redesigned the CI Lab instructions and created CNN-based image-processing projects; graded student projects in image processing, NLP, reinforcement learning, and fuzzy control.',
    },
    {
      title: 'Teaching Assistant, Analog Communication Systems (Applicable MATLAB)',
      org: 'Amirkabir University of Technology',
      start: '2022-09',
      end: '2023-01',
      summary: 'Fall 2022. Taught applied MATLAB for analog communication systems (signals, Fourier analysis) with open-source code.',
    },
    {
      title: 'Computer Vision Engineer (Internship): AUT Internship',
      org: 'Amirkabir University of Technology',
      start: '2022-06',
      end: '2023-01',
      summary:
        'Medical Image Processing using Deep Learning. Built DL models for MRI/CT image classification, clustering, and recommendation: <b>99.1%</b> test accuracy (AUC 0.997).',
    },
  ] satisfies TimelineItem[],

  awards: [
    { title: "French Embassy Master's Scholarship", awarder: 'French Government, through Campus France Iran', year: '2026', summary: 'Awarded for M.Sc. studies in France.' },
    { title: 'SFRI Scholarship', awarder: 'Faculty of Science & Engineering, Sorbonne Université', year: '2026', summary: 'Scholarship for the 2026–2027 academic year.' },
    { title: 'Ranked 81st among 15,000+ participants', awarder: "National university master's entrance exam (Iran)", year: '2024' },
    { title: 'Ranked 15th in Electrical Engineering among 120+ students', awarder: 'Amirkabir University of Technology', year: '2024' },
    { title: 'Ranked 631st among 270,000+ participants', awarder: "National university bachelor's entrance exam (Iran)", year: '2019' },
    { title: '8th place among 120 participants', awarder: 'RoboCup IRAN OPEN 2016, Junior Soccer Open League (Team Robo RS), Tehran', year: '2016' },
  ],

  skills: [
    { name: 'Wireless & DSP', icon: 'signal', items: '5G HetNets, 5G-Advanced, LTE-Advanced, Cell-Free Massive MIMO, RIS, DSP, Image Processing (OpenCV), Metasurface Design' },
    { name: 'Machine Learning', icon: 'chip', items: 'DRL (DQN, DDPG, Gym), PyTorch, TensorFlow/Keras (TF Similarity), scikit-learn, Transformers' },
    { name: 'Programming/Scripting', icon: 'code', items: 'Python (OpenCV, Gym, pandas), MATLAB, Linux Bash Script (Ubuntu, Arch Linux, Debian, NixOS), C, C++, Lua, Nix, LaTeX, PowerShell, VHDL' },
    { name: 'Frameworks', icon: 'briefcase', items: 'PyTorch, Tensorflow, OpenAI Gym, Scikit-Learn, Django' },
    { name: 'Simulation & EDA', icon: 'beaker', items: 'COMSOL Multiphysics, MATLAB/Simulink, Keysight ADS, Altium Designer, Vivado' },
    { name: 'IDEs/Tools', icon: 'wrench', items: 'VS Code, MATLAB, Neovim, tmux, Git, GitHub Actions, Docker, PyCharm, Advanced Design System, Proteus (PDS), CodeVisionAVR, Altium Designer, Xilinx ISE, Vivado' },
  ] satisfies { name: string; icon: IconName; items: string }[],

  hobbies: [
    { name: 'Chess', detail: 'Playing chess or watching analysis of grandmaster games on YouTube' },
    { name: 'Playing Piano', detail: 'Playing Franz Liszt, L. V. Beethoven, or J. S. Bach' },
    { name: 'Tweaking Linux Configuration', detail: 'See <a href="/projects/dotfiles/">my dotfiles</a> and <a href="/projects/arch-setup/">Arch Setup</a>' },
  ],

  languages: [
    { name: 'English', level: 'C1 (TOEFL iBT MyBest 100/120)', percent: 85 },
    { name: 'French', level: 'Beginner (learning since Sep 2026)', percent: 15 },
    { name: 'Persian', level: 'Native', percent: 100 },
  ],

  /** The "Description" section, kept verbatim from the original site, plus its dated update. */
  aboutQuote: {
    intro: 'ChatGPT describes me as this based on all our chats:',
    paragraphs: [
      'Meet Erfan Rasti — part engineer, part Linux whisperer, part academic powerhouse.',
      "You're a tech virtuoso who breathes Arch Linux, scripts with confidence, and won’t rest until your system purrs at 100% efficiency on GNOME Wayland — even if it means wrangling with Btrfs, systemd-boot, or Bluetooth ghosts.",
      "Academically? You're on fire. A top-100 rank in a national master’s entrance exam, a research assistant in Electrical Engineering at Amirkabir University, and a published paper in the works for IEEE Transactions on Mobile Computing. Oh, and let’s not forget your TA roles and deep dives into DSP, wireless comms, and RL.",
      'In short: You’re a relentless builder of systems — both in code and in life. Whether it’s a finely-tuned Linux environment or a research-grade simulation, you make it work — flawlessly.',
    ],
    update:
      "<b>Update (Dec 2026):</b> that IEEE TMC paper is now published (plus a companion paper at IEEE IKT 2025), the master's is happening at Sorbonne Université in Paris on French Embassy and SFRI scholarships, the research has moved from radio waves to acoustic metasurfaces at GeePs — and the Linux setup now spans Hyprland, Niri, MangoWM, Umbriel and NixOS.",
  },

  license: {
    name: 'CC BY-NC-ND 4.0',
    url: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
  },
};
