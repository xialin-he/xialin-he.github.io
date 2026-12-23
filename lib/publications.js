const publications = [
  {
    title: 'Do as SIMON Says: Agentic Self-Improving Motion Synthesis for Humanoid Robots',
    firstPosted: '2026-12-21',
    selected: true,
    authors: 'Runpei Dong, <strong>Xialin He</strong>, Saurabh Gupta, C. Karen Liu',
    venue: 'arXiv 2026',
    thumbnail: '/images/thumbnails/simon-teaser.webp',
    thumbnailVideo: '/images/thumbnails/simon-teaser.mp4',
    links: {
      arxiv: 'https://arxiv.org/abs/2612.35514',
      website: 'https://simon-agentic-humanoid.github.io/',
      video: 'https://huggingface.co/datasets/RunpeiDong/SIMON-project-page/resolve/main/media/film/simon_film.mp4',
      blog: 'https://runpeidong.web.illinois.edu/blog/simon/'
    },
    description: 'SIMON turns language instructions into whole-body motion programs for humanoid robots. It uses feedback from simulation and real-world trials to revise the programs and reuse skills across tasks.'
  },
  {
    title: 'Playing to Their Strengths: Matching Task Objectives to Humanoid Motion-Tracker Capabilities',
    firstPosted: '2026-12-14',
    selected: true,
    authors: '<strong>Xialin He</strong>, Runpei Dong, Wentao Ni, Saurabh Gupta, Ruihan Yang, C. Karen Liu',
    venue: 'arXiv 2026',
    thumbnail: '/images/thumbnails/matcha.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2612.22832',
      website: 'https://matcha-humanoid.github.io/'
    },
    description: 'MATCHA, a scheduler that takes the best of existing pretrained motion trackers: from objective weights stated by a user or an LLM agent, it learns which frozen tracker to run and where in the reference to start, rewinding it when the robot lags.',
    shortDescription: 'A scheduler that combines existing pretrained motion trackers: from objective weights stated by a user or an LLM agent, it picks which frozen tracker to run and where in the reference to start.'
  },
  {
    title: 'ULTRA: Unified Multimodal Control for Autonomous Humanoid Whole-Body Loco-Manipulation',
    firstPosted: '2026-03-03',
    selected: true,
    authors: '<strong>Xialin He</strong>*, Sirui Xu*, Xinyao Li, Runpei Dong, Liuyu Bian, Yu-Xiong Wang, Liang-Yan Gui',
    venue: 'IROS 2026',
    distinction: 'Oral',
    award: 'IROS 2026 Best Paper Award on Mobile Manipulation · Finalist',
    thumbnail: '/images/thumbnails/ultra.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2603.03279',
      code: 'https://github.com/Sirui-Xu/ULTRA',
      website: 'https://ultrahumanoid.github.io/',
      certificate: '/images/awards/ultra-iros2026-best-paper-finalist.pdf'
    },
    description: 'A unified framework for autonomous humanoid whole-body loco-manipulation combining physics-driven motion retargeting with multimodal control.'
  },
  {
    title: 'ContactMimic: Humanoid Object Interaction via Contact Control',
    firstPosted: '2026-07-09',
    selected: true,
    authors: 'Xinyao Li*, <strong>Xialin He</strong>*, Runpei Dong, Saurabh Gupta',
    venue: 'CoRL 2026',
    award: 'Best Paper Award, Contact & Learning Workshop, IROS 2026',
    thumbnail: '/images/thumbnails/contactmimic.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2607.08742',
      website: 'https://lixinyao11.github.io/contactmimic-page/',
      certificate: '/images/awards/contactmimic-iros2026-contact-learning-best-paper.jpg'
    },
    description: 'A learning framework that tracks explicit part-level binary contact commands alongside keypoint trajectories, decoupling contact behavior from keypoint geometry for precise and controllable humanoid-object interaction.',
    shortDescription: 'A learning framework tracking part-level contact commands alongside keypoint trajectories for precise, controllable humanoid-object interaction.'
  },
  {
    title: 'Learning Getting-Up Policies for Real-World Humanoid Robots',
    firstPosted: '2025-02-17',
    selected: true,
    authors: '<strong>Xialin He</strong>*, Runpei Dong*, Zixuan Chen, Saurabh Gupta',
    venue: 'RSS 2025',
    thumbnail: '/images/thumbnails/getup.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2502.12152',
      website: 'https://humanoid-getup.github.io/',
      video: 'https://www.youtube.com/watch?v=NPMUlf9soL0&t=5s'
    },
    description: 'A learning framework for humanoid fall recovery with two-stage training: discovering getting-up trajectories, then refining them for smoothness and robustness.'
  },
  {
    title: 'Learning Smooth Humanoid Locomotion through Lipschitz-Constrained Policies',
    firstPosted: '2024-10-15',
    selected: true,
    authors: 'Zixuan Chen*, <strong>Xialin He*</strong>, Yen-Jen Wang*, Qiayuan Liao, Yanjie Ze, Zhongyu Li, S. Shankar Sastry, Jiajun Wu, Koushil Sreenath, Saurabh Gupta, Xue Bin Peng',
    venue: 'IROS 2025',
    distinction: 'Oral',
    thumbnail: '/images/thumbnails/lcp.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2410.11825',
      code: 'https://github.com/zixuan417/smooth-humanoid-locomotion',
      website: 'https://lipschitz-constrained-policy.github.io/',
      video: 'https://www.youtube.com/watch?v=4mJCFZ--0sc'
    },
    description: 'Lipschitz-Constrained Policies (LCP) for smooth locomotion in legged robots, eliminating non-differentiable smoothing techniques.',
    shortDescription: 'Lipschitz-Constrained Policies (LCP) for smooth locomotion in legged robots.'
  },
  {
    title: 'OmniH2O: Universal and Dexterous Human-to-Humanoid Whole-Body Teleoperation and Learning',
    firstPosted: '2024-06-13',
    selected: true,
    authors: 'Tairan He*, Zhengyi Luo*, <strong>Xialin He</strong>*, Wenli Xiao, Chong Zhang, Weinan Zhang, Kris Kitani, Changliu Liu, Guanya Shi',
    venue: 'CoRL 2024',
    thumbnail: '/images/thumbnails/Preview-OmniH2O-GIF2M.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2406.08858',
      website: 'https://omni.human2humanoid.com/',
      dataset: 'https://cmu.app.box.com/s/kmayzq5ax2rxvwn97s0hzz0aq5vws9io',
      video: 'https://www.youtube.com/watch?v=ofgxZHv0GMk'
    },
    description: 'A learning-based system for whole-body humanoid teleoperation and autonomy using kinematic pose as a universal control interface.',
    shortDescription: 'A learning-based system for whole-body humanoid teleoperation and autonomy.'
  },
  {
    title: 'Visual Manipulation with Legs',
    firstPosted: '2024-10-15',
    authors: '<strong>Xialin He</strong>*, Chengjing Yuan*, Wenxuan Zhou, Ruihan Yang, David Held, Xiaolong Wang',
    venue: 'CoRL 2024',
    thumbnail: '/images/thumbnails/legmani.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2410.11345',
      website: 'https://legged-manipulation.github.io/',
      video: 'https://www.youtube.com/watch?v=Sl7xuA4GEpA'
    },
    description: 'A system that enables quadruped robots to manipulate objects with legs using reinforcement learning and point cloud observations.',
    shortDescription: 'Enabling quadruped robots to manipulate objects with legs using RL and point cloud observations.'
  },
  {
    title: 'HERO: Learning Humanoid End-Effector Control for Visual Whole-Body Open-Vocabulary Object Grasping',
    firstPosted: '2026-02-18',
    authors: 'Runpei Dong*, Ziyan Li*, Arjun Gupta, <strong>Xialin He</strong>, Saurabh Gupta',
    venue: 'CoRL 2026',
    thumbnail: '/images/thumbnails/hero_poster.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2602.16705',
      website: 'https://hero-humanoid.github.io/'
    },
    description: 'HERO enables visual loco-manipulation of arbitrary objects with humanoid robots.'
  },
  {
    title: 'InterPrior: Scaling Generative Control for Physics-Based Human-Object Interactions',
    firstPosted: '2026-02-05',
    authors: 'Sirui Xu, Samuel Schulter, Morteza Ziyadi, <strong>Xialin He</strong>, Xiaohan Fei, Yu-Xiong Wang, Liang-Yan Gui',
    venue: 'CVPR 2026',
    award: 'Best Poster Award, Interactive Physical AI Workshop',
    distinction: 'Highlight',
    thumbnail: '/images/thumbnails/interprior.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2602.06035',
      website: 'https://sirui-xu.github.io/InterPrior/'
    },
    description: 'A scalable generative controller for humanoid human-object interactions via large-scale imitation distillation.',
    shortDescription: 'A scalable generative controller for humanoid human-object interactions.'
  },
  {
    title: 'SoFar: Language-Grounded Orientation Bridges Spatial Reasoning and Object Manipulation',
    firstPosted: '2025-02-18',
    authors: 'Zekun Qi*, Wenyao Zhang*, Yufei Ding*, Runpei Dong, Xinqiang Yu, Jingwen Li, Lingyun Xu, Baoyu Li, <strong>Xialin He</strong>, Guofan Fan, Jiazhao Zhang, Jiawei He, Jiayuan Gu, Xin Jin, Kaisheng Ma, Zhizheng Zhang, He Wang, Li Yi',
    shortAuthors: 'Zekun Qi*, Wenyao Zhang*, Yufei Ding*, Runpei Dong, ..., <strong>Xialin He</strong>, ..., Li Yi',
    venue: 'NeurIPS 2025',
    distinction: 'Spotlight',
    thumbnail: '/images/thumbnails/sofar.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2502.13143',
      code: 'https://github.com/qizekun/SoFar',
      website: 'https://qizekun.github.io/sofar/',
      video: 'https://www.youtube.com/watch?v=RRKEABZzbwA&feature=youtu.be'
    },
    description: 'Semantic orientation using natural language to describe object orientations for improved robotic manipulation.',
    shortDescription: 'Semantic orientation using natural language for improved robotic manipulation.'
  },
  {
    title: 'AlphaOne: Reasoning Models Thinking Slow and Fast at Test Time',
    firstPosted: '2025-05-30',
    authors: 'Junyu Zhang*, Runpei Dong*, Han Wang, Xuying Ning, Haoran Geng, Peihao Li, <strong>Xialin He</strong>, Yutong Bai, Jitendra Malik, Saurabh Gupta, Huan Zhang',
    shortAuthors: 'Junyu Zhang*, Runpei Dong*, ..., <strong>Xialin He</strong>, ..., Huan Zhang',
    venue: 'EMNLP 2025',
    thumbnail: '/images/thumbnails/alphaone.png',
    links: {
      arxiv: 'https://arxiv.org/abs/2505.24863',
      code: 'https://github.com/ASTRAL-Group/AlphaOne',
      website: 'https://alphaone-project.github.io/'
    },
    description: 'A test-time framework that controls reasoning speed of large models using a universal alpha parameter.',
    shortDescription: 'A test-time framework controlling reasoning speed using a universal alpha parameter.'
  },
  {
    title: 'Generalizable Humanoid Manipulation with 3D Diffusion Policies',
    firstPosted: '2024-10-14',
    authors: 'Yanjie Ze, Zixuan Chen, Wenhao Wang, Tianyi Chen, <strong>Xialin He</strong>, Ying Yuan, Xue Bin Peng, Jiajun Wu',
    venue: 'IROS 2025',
    distinction: 'Oral',
    thumbnail: '/images/thumbnails/idp3.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2410.10803',
      code: 'https://github.com/YanjieZe/Improved-3D-Diffusion-Policy',
      website: 'https://humanoid-manipulation.github.io/',
      video: 'https://www.youtube.com/watch?v=6H2MkMetmFk'
    },
    description: 'Improved 3D Diffusion Policy (iDP3) enables humanoid robots to perform autonomous tasks using egocentric 3D visual representations.',
    shortDescription: 'iDP3 enables humanoid robots to perform autonomous tasks using egocentric 3D visual representations.'
  },
  {
    title: 'Sim-to-Real Transfer for Quadrupedal Locomotion via Terrain Transformer',
    firstPosted: '2022-12-15',
    authors: 'Hang Lai, Weinan Zhang, <strong>Xialin He</strong>, Chen Yu, Zheng Tian, Yong Yu, Jun Wang',
    venue: 'ICRA 2023',
    thumbnail: '/images/thumbnails/TERT.png',
    links: {
      arxiv: 'https://arxiv.org/abs/2212.07740',
      code: 'https://www.dropbox.com/s/hima06k5i4k0mty/TERT.zip?dl=0',
      website: 'https://terrain-transformer.github.io/'
    },
    description: 'Terrain Transformer (TERT) leverages Transformer for quadrupedal locomotion over multiple terrains.',
    shortDescription: 'Terrain Transformer (TERT) for quadrupedal locomotion over multiple terrains.'
  }
]

export const papersByDate = [...publications].sort((a, b) => b.firstPosted.localeCompare(a.firstPosted))
export const selectedPapers = papersByDate.filter(paper => paper.selected)
