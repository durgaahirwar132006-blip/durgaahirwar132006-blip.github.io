/* ============================================================
   EDIT ONLY THIS FILE. Change the text between the quotes ("...").
   Keep the commas, brackets [ ] and braces { } exactly as they are.
   To remove something, delete the whole { ... }, block.
   To add a bullet, add a new line: "Your text",
   ============================================================ */

const SITE = {
  name: "Durga Ahirwar",
  tagline: "Quantitative Strategist · Systematic Equity Research · Jabalpur, India",

  /* Links under your name. A link with an empty url ("") is hidden.
     After you upload your CV, set the CV url to "Durga_Ahirwar_CV.pdf" */
  links: [
    { label: "Email",    url: "mailto:durgaahirwar132006@gmail.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/durga-ahirwar-544060389/" },
    { label: "GitHub",   url: "https://github.com/durgaahirwar132006-blip" },
    { label: "CV (PDF)", url: "" }
  ],

  about:
    "I build systematic equity strategies for Indian markets, from hypothesis to live monitoring. I am strong on factor research, portfolio construction, realistic cost modelling and leak-free validation.",

  experience: [
    {
      title: "Quantitative Strategist",
      org: "Estee Advisors",
      place: "Gurugram",
      dates: "Feb 2024 – Oct 2026",
      bullets: [
        "Owned research and portfolio construction of a multi-factor equity strategy (momentum, quality, low volatility) across the NSE/BSE 500 universe, with a regime-switching overlay and a constrained optimizer (turnover and single-stock limits).",
        "Built the Python backtesting pipeline with point-in-time data, Indian transaction costs (STT, stamp duty, exchange fees), impact slippage and liquidity filters; validated out of sample and walk-forward.",
        "Worked with execution and risk teams to take the strategy live via VWAP/TWAP; tracked fills, slippage, factor attribution and rolling Sharpe against backtest expectations.",
        "Reduced mid-cap market-impact slippage with ADV liquidity caps and multi-day TWAP schedules; added breadth and volatility triggers to the regime filter after momentum reversals."
      ]
    },
    {
      title: "Algorithmic Trading",
      org: "Quantile Analytics",
      place: "Indore",
      dates: "Feb 2022 – Oct 2023",
      bullets: [
        "Worked on quantitative research, high-throughput market-data processing and algorithmic trading strategies.",
        "Contributed to strategy development, historical backtesting and quantitative performance evaluation.",
        "Applied mathematical and statistical techniques to financial market data to identify trading opportunities.",
        "Developed C++ trading strategies, sequence handling and anomaly detection for live market operations."
      ]
    }
  ],

  projects: [
    {
      name: "NIFTY 50 Volatility Features & XGBoost Meta-Labeling",
      meta: "Independent research · Oct – Nov 2026",
      text: "A leak-free research pipeline: causal volatility features, a 10-day breakout baseline, triple-barrier labels, an XGBoost meta-model and a cost-aware backtest, validated with purged walk-forward splits. It found no out-of-sample edge (AUC 0.48, permutation test p = 0.43), and the write-up reports that honestly. It also includes SHAP, cost and threshold sensitivity, and volatility-regime analysis.",
      links: [
        { label: "Code (Python scripts)", url: "https://github.com/durgaahirwar132006-blip/nifty-volatility-xgboost-meta-labeling" },
        { label: "Notebook",              url: "https://github.com/durgaahirwar132006-blip/nifty-volatility-xgboost-jupyter" }
      ]
    }
  ],

  education: [
    {
      school: "Indian Institute of Technology Indore",
      degree: "M.Sc. in Computing, Mathematical Statistics and Probability",
      dates: "April 2022 – January 2024",
      grade: "9.6 CGPA"
    },
    {
      school: "Indian Institute of Information Technology, Design and Manufacturing, Jabalpur",
      degree: "Bachelor of Science, Mathematics",
      dates: "June 2019 – May 2021",
      grade: "9.52 CGPA"
    }
  ],

  skills: [
    { label: "Programming and tools", text: "Python, C++, SQL, Linux, Git, GitHub, VS Code" },
    { label: "Quantitative research", text: "probability and statistics, statistical modelling, financial mathematics, time-series analysis, volatility estimation, quantitative risk analysis" },
    { label: "Trading and finance",   text: "strategy development and backtesting, live deployment, rolling volatility, EWMA, GARCH(1,1), systematic trading" },
    { label: "Data science and ML",   text: "pandas, NumPy, scikit-learn, XGBoost, statsmodels, arch, Matplotlib, feature engineering" }
  ],

  interests:
    "High-frequency trading, systematic and algorithmic trading, market microstructure, statistical arbitrage, financial time-series modelling."
};
