// ============================================================
//  DATA.JS — Edit YOUR content here. The site auto-renders.
//  Adding a publication = adding one object to the array.
//  No HTML knowledge needed for basic edits.
// ============================================================

const SITE = {

  // ── Personal Info ──────────────────────────────────────────
  name: "Devodita Chakravarty",
  taglines: [
    "Safe Autonomy & Robot Learning",
    "Belief-Space Planning & Control",
    "Runtime Verification & Computer Vision",
    "IIT Kharagpur · TUM · IIT Madras",
  ],
  bio: `I am a final-year Dual Degree (B.Tech + M.Tech) student in Mechanical Engineering
    at <a href="https://iitkgp.ac.in" target="_blank">IIT Kharagpur</a>, with a Minor in Computer Science
    and Engineering, alongside an online Diploma in Data Science and Programming from
    <a href="https://www.iitm.ac.in" target="_blank">IIT Madras</a>.

    <br><br>

    Currently, I am a visiting Master's Thesis Researcher at the
    <a href="https://www.tum.de" target="_blank">Technical University of Munich (TUM)</a>,
    working with <a href="https://www.ce.cit.tum.de/cps/members/prof-dr-ing-matthias-althoff/" target="_blank">Prof.&nbsp;Matthias&nbsp;Althoff</a>
    on scalable temporal-logic runtime monitoring for autonomous driving in dynamic traffic.

    <br><br>

    My research sits at the intersection of <strong>safe robotics</strong>,
    <strong>belief-space motion planning</strong>, <strong>model predictive control</strong>,
    and <strong>perception under uncertainty</strong>. I am interested in building autonomous systems
    that can actively gather information, adapt to unfamiliar environments, and maintain formal safety
    guarantees during real-world interaction.

    <br><br>

    Previously, I interned at <strong>Adobe Research India</strong> on asset-guided generative design
    and constraint-specific evaluation, collaborated with
    <a href="https://engineering.tamu.edu/cse/profiles/lyu-yiwei.html" target="_blank">Prof.&nbsp;Yiwei&nbsp;Lyu</a>
    at Texas A&amp;M University on clarity-aware belief-space MPC, and worked at CMU's
    <a href="https://drive-lab-cmu.github.io/people/" target="_blank">DRIVE Lab</a>
    with <a href="https://www.ri.cmu.edu/ri-faculty/john-m-dolan/" target="_blank">Prof.&nbsp;John&nbsp;Dolan</a>
    on interactive autonomous driving (ICRA 2026). For my Bachelor's Thesis, I worked with
    Prof.&nbsp;Abir&nbsp;Das at IIT Kharagpur on generative test-time adaptation for video understanding.

    <br><br>

    I am applying for PhD programs to advance safe, perception-driven, and learning-based autonomy.`,
  profilePhoto: "assets/profile.jpeg",
  email: "devoditac@gmail.com",
  phone: "+91-7319158229",

  // ── Social Links ───────────────────────────────────────────
  socials: [
    { platform: "GitHub",   url: "https://github.com/devodita",          icon: "github" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/devodita",     icon: "linkedin" },
    { platform: "Scholar",  url: "https://scholar.google.com/citations?user=4FhRmR4AAAAJ", icon: "graduation-cap" },
    { platform: "Email",    url: "mailto:devoditac@gmail.com",           icon: "envelope" },
    { platform: "Phone",    url: "tel:+917319158229",                    icon: "phone" },
  ],

  // ── Publications ───────────────────────────────────────────
  // status: "accepted" | "review" | "report"
  publications: [
    {
      title: "When to Probe and When to Act: Clarity-Aware Risk-Adaptive Control for Interactive Driving",
      authors: "Y. Wang*, <u>Devodita Chakravarty</u>*, Yiwei Lyu",
      venue: "Under Review at IEEE Int. Conf. on Robotics and Automation (ICRA 2027)",
      year: 2027,
      status: "review",
      note: "Equal Contribution",
      links: { arxiv: "https://arxiv.org/abs/2611.02240" },
    },
    {
      title: "Diffusion Supervised Video Test Time Adaptation",
      authors: "O. Iqbal, A. Dey, <u>Devodita Chakravarty</u>, A. Chakraborty, A. Das",
      venue: "Submitted to IEEE/CVF Conf. on Computer Vision and Pattern Recognition (CVPR 2027)",
      year: 2027,
      status: "review",
      links: {},
    },
    {
      title: "Multimodal Belief-Space Covariance Steering with Active Probing and Influence for Interactive Driving",
      authors: "<u>Devodita Chakravarty</u>, John Dolan, Yiwei Lyu",
      venue: "IEEE Int. Conf. on Robotics and Automation (ICRA 2026)",
      year: 2026,
      status: "accepted",
      note: "First Author",
      links: {
        paper: "https://ieeexplore.ieee.org/document/11696110",
        arxiv: "https://arxiv.org/abs/2602.14540",
      },
    },
    {
      title: "Two Invention Disclosures on Asset-Guided Design Generation and Constraint-Specific Evaluation",
      authors: "<u>Devodita Chakravarty</u>, R. Singh, A. Puvvala, D. Srivastava, B. V. Srinivasan",
      venue: "Under Internal Review at Adobe Research (2026)",
      year: 2026,
      status: "review",
      note: "First Inventor",
      links: {},
    },
    {
      title: "MultiAgent-DeepQ: A Reinforcement Learning Framework for Multi-Agent Robotic Exploration",
      authors: "D. Ghosh, <u>Devodita Chakravarty</u>",
      venue: "22nd Int. Conf. on Advanced Robotics (ICAR 2025)",
      year: 2025,
      status: "accepted",
      links: { paper: "https://ieeexplore.ieee.org/abstract/document/11338643/" },
    },
    {
      title: "RL-BiRRT: A Reinforcement Learning-Driven Framework for Intelligent Robot Path Planning",
      authors: "D. Ghosh, <u>Devodita Chakravarty</u>, A. Gupta, D. Chakravarty",
      venue: "22nd Int. Conf. on Advanced Robotics (ICAR 2025)",
      year: 2025,
      status: "accepted",
      links: { paper: "https://ieeexplore.ieee.org/abstract/document/11338619" },
    },
    {
      title: "Anomaly Detection for Industrial Quality Assurance: A Comparative Analysis of AER and TadGAN",
      authors: "C. Biswas, <u>Devodita Chakravarty</u>, I. Ghosh, B. Nayak",
      venue: "Technical Report — Collaboration with Deakin University",
      year: 2024,
      status: "report",
      links: { paper: "https://github.com/devodita/Time-Series-Anomaly-Detection-In-Industry-and-Quality-Assurance/blob/main/technical_report_ftp_final.pdf" },
    },
    {
      title: "Exploring Explicit Representations in 4D: A Comparative Analysis with HexPlane",
      authors: "<u>Devodita Chakravarty</u>",
      venue: "Research Manuscript (2024)",
      year: 2024,
      status: "report",
      links: { paper: "https://openreview.net/pdf?id=dgZXa7plmh" },
    },
  ],

  // ── Research Experience ────────────────────────────────────
  research: [
    {
      role: "Master's Thesis Researcher",
      org: "Technical University of Munich (TUM)",
      lab: "Chair of Robotics, AI and Real-Time Systems · Prof. Matthias Althoff",
      location: "Munich, Germany",
      dates: "Jul 2026 \u2013 Dec 2026",
      bullets: [
        "Developing persistent, scalable temporal-logic runtime monitoring for rule-compliant autonomous driving in dynamic traffic.",
        "Integrating structured scenario knowledge directly into verification checks to avoid redundant computation across planning cycles.",
        "Benchmarking runtime efficiency and scalability across interactive traffic scenarios in CommonRoad.",
      ],
    },
    {
      role: "Research Intern",
      org: "Adobe Research India",
      lab: "Manager: Balaji Vasan Srinivasan, Principal Scientist",
      location: "Bengaluru, India",
      dates: "May 2026 \u2013 Jul 2026",
      bullets: [
        "Built an agentic pipeline for asset-guided design generation with iterative feedback and automated refinement.",
        "Designed constraint-specific evaluation frameworks to verify layout, typography, asset fidelity, and brand adherence.",
        "Work resulted in two invention disclosures currently under internal review at Adobe Research.",
      ],
    },
    {
      role: "Autonomous Driving Researcher (Remote)",
      org: "Texas A&M University",
      lab: "Dept. of Computer Science & Engineering · Prof. Yiwei Lyu",
      location: "College Station, USA (Remote)",
      dates: "Sep 2025 \u2013 Sep 2026",
      bullets: [
        "Developed a belief-space MPC framework coupling multistep information planning with clarity-adaptive CVaR safety barriers.",
        "Modeled informational clarity endogenously via Riccati covariance recursion, yielding self-terminating probing without heuristic mode switching.",
        "Established formal regret bounds on uncertainty-aware conservatism and validated 91.8% task success across 4,000 interactive simulations.",
      ],
    },
    {
      role: "Bachelor's Thesis Researcher",
      org: "Indian Institute of Technology Kharagpur",
      lab: "Dept. of Computer Science & Engineering · Prof. Abir Das",
      location: "Kharagpur, India",
      dates: "Jul 2025 \u2013 Apr 2026",
      bullets: [
        "Tackled source-free video action recognition under real-world deployment distribution shifts.",
        "Paired video captioning with text-to-video diffusion models in a teacher-student pipeline to synthesize target-domain supervision online.",
        "Outperformed existing video test-time adaptation baselines across standard domain-shift benchmarks.",
      ],
    },
    {
      role: "Research Intern",
      org: "Carnegie Mellon University",
      lab: "DRIVE Lab, Robotics Institute · Prof. John Dolan",
      location: "Pittsburgh, USA",
      dates: "Nov 2024 \u2013 Sep 2025",
      bullets: [
        "Created a hierarchical Bayesian belief model for multimodal human intent inference in interactive driving scenarios.",
        "Combined risk-aware active probing with CVaR-constrained covariance steering to safely disambiguate and influence nearby human drivers.",
        "Achieved a 96% merge success rate with lower decision latency across 1,000+ simulations; published as first author at ICRA 2026.",
      ],
    },
    {
      role: "Computer Vision Intern",
      org: "Indian Institute of Science (IISc)",
      lab: "Dept. of Computational & Data Sciences · Prof. Venkatesh Babu",
      location: "Bengaluru, India",
      dates: "Oct 2024 \u2013 Jan 2025",
      bullets: [
        "Investigated video diffusion and transformer architectures for controllable video editing and camera trajectory control.",
        "Combined 2D Gaussian image representations with the Segment Anything Model (SAM) for structured, object-level editing.",
      ],
    },
    {
      role: "Robotics & Vision Researcher",
      org: "Autonomous Ground Vehicle (AGV) Lab, IIT Kharagpur",
      lab: "Motion Planning, Multi-Agent RL & Dynamic Scene Representation",
      location: "Kharagpur, India",
      dates: "Jan 2024 \u2013 Aug 2025",
      bullets: [
        "Developed RL-BiRRT and MultiAgent-DeepQ for learning-guided path planning and collision-free multi-robot exploration (published at ICAR 2025).",
        "Reproduced and benchmarked explicit 4D neural scene representations (HexPlane vs. Gaussian Splatting and K-Planes) with temporal regularization.",
      ],
    },
    {
      role: "Computer Vision Research Intern (SRIP)",
      org: "IIT Gandhinagar",
      lab: "Sustainability Lab · Prof. Nipun Batra",
      location: "Gandhinagar, India",
      dates: "May 2024 \u2013 Jul 2024",
      bullets: [
        "Applied satellite image super-resolution with object detection pipelines to localize industrial emission sources and track temporal trends.",
        "Awarded 1st place in Engineering Research (Bhalodia-Khetan Award) among 220 summer interns.",
      ],
    },
    {
      role: "Data Analyst Intern (Remote)",
      org: "Deakin University, Australia",
      lab: "Prof. Ye Zhu",
      location: "Remote",
      dates: "Mar 2024 \u2013 Jul 2024",
      bullets: [
        "Built and benchmarked TadGAN and Autoencoder Regression (AER) pipelines for industrial time-series anomaly detection.",
        "Achieved up to 0.997 AUC-ROC on NASA telemetry and SCADA datasets for quality assurance monitoring.",
      ],
    },
  ],

  // ── Education ──────────────────────────────────────────────
  education: [
    {
      degree: "Dual Degree (B.Tech + M.Tech)",
      field: "Mechanical Engineering",
      minor: "Minor in Computer Science & Engineering",
      institute: "Indian Institute of Technology Kharagpur",
      years: "2022 \u2013 2027",
      cgpa: "8.48 / 10",
      coursework: "Robotics, Mechatronics, Dynamics, Algorithms, Data Structures, Machine Learning, Soft Computing, Linear Algebra, Probability & Statistics",
    },
    {
      degree: "Diploma in Data Science & Programming",
      field: "BS in Data Science and Applications (Online)",
      institute: "Indian Institute of Technology Madras",
      years: "2023 \u2013 2027",
      cgpa: "9.28 / 10",
      coursework: "Machine Learning Foundations & Techniques, Statistics, DBMS, Data Structures & Algorithms in Python",
    },
  ],

  // ── Skills ─────────────────────────────────────────────────
  skills: {
    "Languages & Platforms": ["Python", "C++", "C", "MATLAB", "SQL", "Linux", "ROS", "Gazebo"],
    "Libraries & Tools":     ["PyTorch", "OpenCV", "NumPy", "Matplotlib", "Git", "SolidWorks", "Arduino", "OpenViBE"],
    "Research Areas": [
      "Motion Planning",
      "Model Predictive Control",
      "Belief-Space Planning",
      "Risk-Aware & Safe Control",
      "Runtime Verification",
      "Reinforcement Learning",
      "Multi-Agent Systems",
      "Computer Vision",
      "Test-Time Adaptation",
      "Generative Models",
    ],
    "Languages": ["English (C2)", "Hindi", "Bengali", "German (A1)"],
  },

  // ── Awards ─────────────────────────────────────────────────
  awards: [
    "IIT Kharagpur Semester Away Research Grant (EUR 1,500/month + airfare) — Master's thesis research at TUM (2026)",
    "IIT KGP Foundation Summer Research Scholarship (USD 5,000) — Summer research at Carnegie Mellon University (2025)",
    "Bhalodia-Khetan Summer Research Award — Ranked 1st in Engineering Research among 220 interns at IIT Gandhinagar",
    "2nd Place, Hardware Modelling (IIT Kharagpur GC 2026) — Built MIRA, an autonomous hospital-assistance robot",
    "5th Place, Hardware Modelling (IIT Kharagpur GC 2025) — Built ELSA, an elderly-assistance robot with fall detection",
    "Certificate of Merit — Top 1% among 2,500 participants in AI4ICPS (IIT Kharagpur) & TCS iON",
    "Smart India Hackathon 2023 Finalist — CNN-based dermatological screening solution",
    "Qualified JEE Advanced 2022 (Top 1% nationwide) & Pre-Regional Mathematical Olympiad (PRMO) 2020",
  ],

  // ── Positions of Responsibility ────────────────────────────
  positions: [
    { role: "Advisor, Autonomous Ground Vehicle (AGV.AI)", org: "IIT Kharagpur", dates: "Aug 2023 \u2013 Present",
      desc: "Led research reading groups on autonomous driving and computer vision; mentored junior robotics researchers." },
    { role: "Advisor, Kharagpur Data Analytics Group (KDAG)", org: "IIT Kharagpur", dates: "Aug 2023 \u2013 Present",
      desc: "Led a 40-member student research group and organized a nationwide AI/ML hackathon with 10,000+ registrations." },
    { role: "Advisor, SPIC MACAY Chapter", org: "IIT Kharagpur", dates: "Dec 2023 \u2013 Present",
      desc: "Coordinated campus-wide Indian classical arts performances and lecture-demonstrations by nationally acclaimed artists." },
    { role: "Student Lecturer, Winter School of AI and Robotics", org: "IIT Kharagpur", dates: "Dec 2023",
      desc: "Delivered a hands-on machine learning workshop and mentored 40 students in AI fundamentals." },
  ],

  // ── Footer ─────────────────────────────────────────────────
  footerNote: "Last updated: December 2026",
};
