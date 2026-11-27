/* =====================================================================
   SITE CONTENT — edit this file to update the website.
   PUBLIC VERSION: contains no unpublished M.Tech thesis work and no phone number.
   The fuller version is saved outside this folder (portfolio-full-content.BACKUP.js).

   MEDIA
   - Put videos (.mp4, H.264) and images (.jpg/.png/.webp) in assets/media/
   - Put the CV PDF in assets/files/ and set `cv` below (leave "" to hide CV buttons)
   - Any "video" / "image" / "cover" left empty ("") falls back to an
     illustrated placeholder drawn from the "art" style:
       "droplet" | "stalactite" | "bubbles" | "wave"
   - A gallery item may also use { youtube: "VIDEO_ID" } instead of a file.
   ===================================================================== */

const SITE = {
  name: "Nishant Vinod Bhorkar",
  fullName: "Nishant Vinod Bhorkar",
  role: "M.Tech. (Research) Student, Mechanical Engineering",
  affiliation: "Indian Institute of Science, Bengaluru, India",
  cv: "",                                // "" hides every CV button until a public CV is added
  email: "bhorkarnishant@gmail.com",
  links: {                               // leave "" to hide
    scholar: "",
    github: "https://github.com/BNishant99",
    linkedin: "",   // TODO: paste your LinkedIn URL
    orcid: "",
    researchgate: ""
  },

  /* ---------------- HOME ---------------- */
  hero: {
    kicker: "",
    title: "3^M: Multiphase / Numerics / Multiscale",
    keywords: [],
    video: "",
    poster: "",
    image: "assets/media/mandelbrot-hot.png",
    art: "droplet",
    caption: ""
  },
  intro:
    "I am an M.Tech. (Research) student in Mechanical Engineering at IISc Bengaluru, working on " +
    "computational fluid dynamics and numerical methods for PDEs. This site collects selected " +
    "computational projects, with a background in industry and a focus on high-performance scientific computing.",

  /* ---------------- RESEARCH VISION (home page) ---------------- */
  vision: {
    kicker: "Research vision",
    title: "Modelling the three Ms: Multiphase, Multiscale, Multiphysics.",
    lead:
      "Many flows that matter in nature, medicine and technology are not single-phase, single-scale or single-physics. " +
      "Minerals precipitate from thin liquid films to build stalactites and calthemite. Blood clots grow in deep vein " +
      "thrombosis as flow, chemistry and biology interact. Bubbles, droplets and ignition fronts exchange heat and mass " +
      "through phase change. In each case interfaces move, reactive transport couples to the flow, and the physics that " +
      "sets the outcome acts across many orders of magnitude in space and time. My work is about developing the " +
      "numerical methods and computational strategies that make such problems accurate, efficient and trustworthy.",
    pillars: [
      { name: "Multiphase",
        text: "Sharp, moving interfaces separate fluids and solids. I want methods that track them accurately and conserve " +
              "mass, momentum and species exactly, including where an interface exchanges material with its surroundings." },
      { name: "Multiscale",
        text: "Fast, small-scale processes drive slow, large-scale behaviour. I want strategies that couple scales without " +
              "resolving everything everywhere, through scale separation, domain decomposition and reduced models that " +
              "are checked against fully resolved simulations." },
      { name: "Multiphysics",
        text: "Flow, transport, reaction, heat transfer and phase change act together and cannot be solved in isolation. " +
              "I am interested in coupling strategies that stay stable, respect physical bounds such as positivity, and " +
              "run efficiently on parallel hardware." }
    ],
  },

  /* ---------------- RESEARCH TOPICS ---------------- */
  topics: [
    {
      slug: "numerical-methods",
      title: "Numerical Methods",
      short: "Coupled solvers and time integration",
      description: "Solvers for coupled PDEs, and the stability and accuracy of the schemes behind them.",
      cover: "", art: "droplet"
    },
    {
      slug: "physics",
      title: "Physics",
      short: "Reactive transport and phase-change phenomena",
      description: "Modelling multiphase, multiscale and multiphysics phenomena, with a focus on reactive transport and phase change.",
      cover: "", art: "stalactite",
      upcoming: [
        { title: "Calthemite Modelling", short: "Modelling the formation and morphological evolution of calthemite deposits." },
        { title: "Reduced-Order Models for Stalactite Growth", short: "Simplified models that capture stalactite growth at a fraction of the cost of full simulations." }
      ]
    },
    {
      slug: "machine-learning",
      title: "Machine Learning",
      short: "Physics-guided and hybrid physics–ML models",
      description: "Machine learning combined with physical models and data, from flow-response prediction to clinical risk screening.",
      cover: "", art: "wave"
    }
  ],

  /* ---------------- PROJECTS ---------------- */
  projects: [
    {
      slug: "monolithic-ard-embedded",
      topic: "numerical-methods",
      featured: true,
      title: "A Monolithic Conservative Transport Framework for Multi-Species Advection–Diffusion–Reaction with Moving Embedded Boundaries",
      cardTitle: "Conservative Transport Framework",
      short: "Best Poster Award, MARS 2026",
      subtitle: "A conservative solver for flows that dissolve and build solids.",
      description:
        "Many natural and industrial processes involve a liquid flowing over a solid that it is slowly dissolving or " +
        "depositing: dripping water building mineral formations in caves, acid dissolving rock in porous media, and wet " +
        "etching of microchips. These problems are hard to simulate because three things move together: the liquid–gas " +
        "surface, the dissolved chemicals, and the solid boundary itself.\n\n" +
        "This framework handles all three in one solver. The liquid, the gas and the solid share a single Cartesian grid. " +
        "The solid boundary is represented by cut cells and the liquid–gas interface by a geometric volume-of-fluid method. " +
        "Dissolved species stay confined to the liquid, and a single velocity field moves the liquid, the gas, the species " +
        "and the solid, which keeps the method consistent and conservative.\n\n" +
        "Presented at the Mechanical Annual Research Symposium (MARS 2026), IISc Bengaluru, where it received the Best Poster Award.",
      details: [
        { heading: "Key features",
          items: [
            "Three-phase, moving-boundary flow: liquid, gas and a reacting solid, coupled with the incompressible Navier–Stokes equations, with surface tension and contact angles.",
            "Phase-confined chemistry: advection, diffusion and surface reactions of species that stay strictly inside the liquid.",
            "Built for conservation: liquid volume and species mass are conserved to 10⁻⁸–10⁻¹². The volume of solid dissolved or deposited matches the amount of chemical consumed, and that match improves as the grid is refined.",
            "Efficient: adaptive quadtree refinement, MPI parallelism, and 2D planar or axisymmetric geometries, built on the open-source Basilisk framework."
          ] },
        { heading: "Verification",
          text: "The solver is tested against exact solutions, an asymptotic theory and a published community benchmark:",
          items: [
            "a solid that grows and shrinks inside a liquid drop;",
            "diffusion in a moving liquid layer;",
            "diffusion-controlled growth of a cylinder and a sphere (the classical similarity solution);",
            "wet etching at a mask edge (Kuiken's theory);",
            "dissolution of a calcite grain in a channel (the Molins et al. 2021 benchmark), with results in agreement with established codes such as dissolFoam and Chombo-Crunch."
          ] },
        { heading: "Application",
          text: "As a demonstration, the solver simulates a liquid stream falling onto a soluble salt sphere. The liquid spreads over the sphere as a film and drips off while the sphere dissolves. The simulation captures impact, film flow, droplet pinch-off and the shrinking surface over the whole process, while conserving the salt mass and the liquid volume." },
        { heading: "Status",
          text: "A manuscript describing the method is in preparation." }
      ],
      cover: "assets/media/etching-validation.jpg",
      video: "assets/media/etching-validation.mp4",
      note: "Validation test case: wet etching at a mask edge (compared with Kuiken's theory). This is a verification simulation, not the application case.",
      art: "droplet",
      gallery: []
    },
    {
      slug: "navier-stokes-darcy",
      topic: "numerical-methods",
      featured: true,
      title: "Coupled Navier–Stokes and Porous-Media Solver",
      cardTitle: "Droplet Absorption in Porous Media",
      short: "Two-phase flow coupled to Darcy flow in Basilisk",
      subtitle: "A coupled solver for drops soaking into porous powder beds.",
      description:
        "When a drop lands on a powder or a porous solid, it sits on the surface while it soaks in. This is the first step " +
        "of wet granulation in the pharmaceutical and food industries, and it matters in inkjet printing on porous media " +
        "and in rain falling on soil. It is hard to simulate because two very different flows are coupled. Above the bed, " +
        "the drop is a free-surface flow controlled by surface tension. Inside the bed, liquid and air share the pore space " +
        "and move by capillary suction, gravity and Darcy flow. The two exchange liquid and air through the bed surface, " +
        "and the drop's contact line can stay put or move.\n\n" +
        "I developed a numerical solver that computes both regions together on one Cartesian grid, built on the " +
        "open-source Basilisk framework.",
      details: [
        { heading: "How it works",
          items: [
            "The drop: the incompressible Navier–Stokes equations, with the liquid–air surface tracked by a geometric volume-of-fluid method.",
            "The bed: two-phase Darcy flow. The liquid saturation obeys a Buckley–Leverett conservation law with gravity and capillary diffusion.",
            "The bed surface: a cut-cell boundary. The flux of liquid and air through it follows the extended capillary-pressure condition.",
            "One coupled solve: a single multigrid solve gives the drop pressure, the bed pressure and the flux through the surface at the same time, so every bit of liquid that leaves the drop appears in the bed."
          ] },
        { heading: "Key features",
          items: [
            "Two coupled flow regions: a free-surface drop with surface tension, contact angles and hysteresis, on top of a two-phase porous bed.",
            "Shock-capturing porous transport: the non-convex Buckley–Leverett flux is solved with Osher's exact Godunov scheme. Capillary diffusion is implicit, using a Kirchhoff transform, and the pore-scale behaviour comes from the Brooks–Corey–Burdine laws.",
            "Built for conservation: liquid is conserved to 10⁻¹⁰ and air to 10⁻⁸ over more than a million time steps.",
            "Efficient: adaptive quadtree refinement, MPI parallelism, and 2D planar or axisymmetric geometries."
          ] },
        { heading: "Verification",
          text: "The solver is tested against exact solutions, a static drop shape and laboratory measurements:",
          items: [
            "capillary spreading of liquid into a porous column (the McWhorter–Sunada exact solution);",
            "a falling-head permeameter, where a liquid layer drains through a porous bed (exact solution, with first-order convergence in time);",
            "a drop resting on an impermeable wall at a fixed contact angle, where the computed shape matches the static equilibrium;",
            "penetration of a 5.7 µL PEG200 drop into a bed of glass ballotini (Hapgood et al. 2002)."
          ] },
        { heading: "Application",
          text: "The solver simulates the Hapgood et al. (2002) experiment from first principles.",
          items: [
            "The drop's contact line stays pinned while the bed draws the liquid in, until about 90% has been absorbed. Only then does the footprint shrink.",
            "The computed penetration time is 7.5 s at grid size 1/128 and 7.2 s at 1/256. The measured value is 6.9 ± 0.6 s.",
            "Hapgood's 1D model gives 22.3 s for the same bed description, because it cannot capture the 3D spreading of liquid under the drop."
          ] }
      ],
      cover: "assets/media/porous-media-droplet.jpg",
      video: "assets/media/porous-media-droplet.mp4",
      art: "droplet",
      gallery: [{ caption: "3D cut-away: PEG200 drop absorbing into a porous bed (pinned contact line)",
                  video: "assets/media/porous-media-droplet.mp4", image: "assets/media/porous-media-droplet.jpg" }]
    },
    {
      slug: "time-integration-schemes",
      topic: "numerical-methods",
      featured: true,
      title: "Stability and Performance of Time-Integration Schemes for Coupled PDEs",
      cardTitle: "Time-Integration Schemes",
      short: "C++ solver for nonlinear reaction–diffusion systems",
      subtitle: "Comparing explicit, predictor–corrector, adaptive and implicit integration.",
      description:
        "I developed a C++ finite-difference solver for nonlinear reaction–diffusion systems with explicit, " +
        "predictor–corrector, adaptive and implicit time integration, including Newton–Raphson and Broyden methods. " +
        "The study compares stability, discretization accuracy, grid convergence and computational cost, and " +
        "examines the stability–accuracy trade-offs of high-order spatial schemes.",
      cover: "", video: "", art: "wave",
      gallery: [{ caption: "Convergence and stability study", art: "wave" }]
    },
    {
      slug: "hybrid-physics-ml-nscbc",
      topic: "machine-learning",
      featured: true,
      title: "Hybrid Physics–ML Solver for 1D Reacting Flows with NSCBC",
      cardTitle: "Hybrid Physics–ML Reacting Flow",
      short: "Learning probe-pressure response in an autoignition solver",
      subtitle: "Navier–Stokes characteristic boundary conditions combined with a neural network.",
      description:
        "I implemented Navier–Stokes characteristic boundary conditions (NSCBC) in a one-dimensional autoignition " +
        "solver in Python. I then generated sequential CFD training data and used a neural network to model the future " +
        "probe-pressure response from pressure histories, temperature states and inlet-damping parameters.",
      cover: "assets/media/nscbc-damping.jpg",
      video: "assets/media/nscbc-damping.mp4",
      art: "bubbles",
      gallery: [{ caption: "Momentum, energy, pressure, species, density and probe pressure for damping coefficients 0.0, 0.27 and 0.8",
                  video: "assets/media/nscbc-damping.mp4", image: "assets/media/nscbc-damping.jpg" }]
    },
    {
      slug: "arogyam-ai",
      topic: "machine-learning",
      featured: true,
      title: "Arogyam AI: Clinician-in-the-Loop Early Disease Screening",
      cardTitle: "Arogyam AI",
      short: "ZeAI #MadeInIndia Hackathon, 2026",
      subtitle: "Explainable, calibrated risk prediction from longitudinal patient data.",
      description:
        "Built for the ZeAI #MadeInIndia Hackathon (2026), Arogyam AI is a clinician-in-the-loop platform for early " +
        "disease screening. It uses knowledge-distilled teacher–student ensemble learning and calibrated risk " +
        "prediction, with explainable AI, to integrate longitudinal patient data for computationally efficient " +
        "disease-risk estimation and preventive healthcare.",
      cover: "", video: "", art: "wave",   // TODO: add a demo video / screenshots in assets/media/
      gallery: []
    }
  ],

  /* ---------------- EXPERIENCE (newest first) ---------------- */
  experience: [
    { role: "M.Tech. (Research) Student, Mechanical Engineering", org: "Indian Institute of Science", place: "Bengaluru",
      dates: "Aug 2024 – Present",
      summary: "Graduate research and coursework in computational fluid dynamics, numerical methods for PDEs and scientific computing." },
    { role: "Operations Officer", org: "Indian Oil Corporation Limited", place: "Farrukhabad, Uttar Pradesh",
      dates: "Dec 2022 – Jun 2024",
      summary: "Built a Python regression model for LPG stock and dispatch planning, reducing shift-closure decision errors by 15% and transport costs by 7%. Managed daily operations and a three-member team." },
    { role: "Associate Engineer", org: "Eaton India Innovation Center", place: "Pune, Maharashtra",
      dates: "Nov 2020 – Dec 2022",
      summary: "Designed inverter and power-module components, ran DFMEA and tolerance stack-up analyses, and designed a 150-kW inverter substrate in a DFSS project with an 85% reduction in leakage capacitance." }
  ],

  /* ---------------- PUBLICATIONS ----------------
     Empty on purpose: the Publications page is hidden while this list is empty. */
  publications: [],

  /* ---------------- ABOUT ---------------- */
  about: {
    photo: "",
    bio: [
      "I am a mechanical engineer turned computational scientist. After a B.Tech. (gold medalist) and four years in industry, at Eaton and Indian Oil, I moved to IISc Bengaluru to study the numerical modelling of fluid flows.",
      "I am interested in numerical methods for PDEs, multiphase and reactive flows, and the use of scientific machine learning alongside physical models."
    ],
    education: [
      { degree: "M.Tech. (Research), Mechanical Engineering. CGPA 9.4/10", place: "Indian Institute of Science (IISc), Bengaluru", dates: "Aug 2024 – Present" },
      { degree: "B.Tech., Mechanical Engineering. CGPA 9.46/10, Gold Medalist", place: "Walchand College of Engineering, Sangli", dates: "Aug 2017 – Aug 2020" },
      { degree: "Diploma in Mechanical Engineering. 92.75%, Silver Medalist", place: "Government Polytechnic, Nagpur", dates: "2014 – 2017" }
    ],
    awards: [
      "Best Poster Award, Mechanical Annual Research Symposium (MARS), IISc, 2026",
      "GATE Mechanical Engineering 2022: All India Rank 166 (score 826/1000)",
      "B.Tech. Gold Medal for Academic Excellence, Walchand College of Engineering",
      "Award for Outstanding Academic Performance, Rotaract Club Sangli",
      "Silver Medal for Academic Excellence, Government Polytechnic, Nagpur"
    ],
    interests: ["Computational fluid dynamics", "Numerical methods for PDEs", "Multiphase flows", "Scientific machine learning", "High-performance computing"],
    skills: ["C / C++", "Python", "Basilisk C", "OpenMP", "HPC / Linux", "scikit-learn", "Cantera", "ANSYS", "Creo Parametric"]
  }
};
