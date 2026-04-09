import { ReactNode } from 'react';

export type TagType = 'free' | 'proj' | 'key' | 'tip';
export type ResourceType = 'practice' | 'project' | 'course' | 'tool' | 'dataset';

export interface Tag {
  label: string;
  type: TagType;
}

export interface Resource {
  name: string;
  url: string;
  type: ResourceType;
}

export interface Skill {
  id: string;
  name: string;
  desc: string;
  tags: Tag[];
  prompt: string;
  track: 'da' | 'ds' | 'both';
  resources: Resource[];
}

export interface Phase {
  id: string;
  num: number;
  title: string;
  sub: string;
  weeks: string;
  note?: string;
  colorTheme: { bg: string; text: string };
  skills: Skill[];
}

export const roadmapData: Phase[] = [
  {
    id: 'p1',
    num: 1,
    title: 'Python fundamentals',
    sub: 'Syntax · data types · functions · files · OOP basics',
    weeks: 'Weeks 1–4',
    note: 'The bedrock — skip nothing here. Everything else builds on it.',
    colorTheme: { bg: 'bg-emerald-100', text: 'text-emerald-800' },
    skills: [
      {
        id: 's1',
        name: 'Variables, data types & operators',
        desc: 'Strings, integers, floats, booleans. Arithmetic, comparison, and logical operators.',
        tags: [{ label: 'Free: python.org tutorial, Automate the Boring Stuff ch.1–2', type: 'free' }],
        prompt: 'Teach me Python variables, data types, and operators with practical examples',
        track: 'both',
        resources: [
          { name: 'HackerRank Python Track', url: 'https://www.hackerrank.com/domains/python', type: 'practice' },
          { name: 'W3Schools Python Variables', url: 'https://www.w3schools.com/python/python_variables.asp', type: 'course' }
        ]
      },
      {
        id: 's2',
        name: 'Control flow',
        desc: 'if/elif/else, for loops, while loops, break and continue. You\'ll use these every single day.',
        tags: [{ label: 'Free: Automate the Boring Stuff ch.2–3', type: 'free' }],
        prompt: 'Teach me Python control flow — if statements, for loops, while loops, with data examples',
        track: 'both',
        resources: [
          { name: 'LeetCode: FizzBuzz', url: 'https://leetcode.com/problems/fizz-buzz/', type: 'practice' },
          { name: 'Number Guessing Game', url: '#', type: 'project' }
        ]
      },
      {
        id: 's3',
        name: 'Functions & scope',
        desc: 'Define reusable blocks of logic. Parameters, return values, default args, *args/**kwargs.',
        tags: [{ label: 'Mini-project: build a tip calculator function', type: 'proj' }],
        prompt: 'Teach me Python functions — parameters, return values, default arguments, and scope',
        track: 'both',
        resources: [
          { name: 'Build a CLI Tip Calculator', url: '#', type: 'project' },
          { name: 'Real Python: Defining Functions', url: 'https://realpython.com/defining-your-own-python-function/', type: 'course' }
        ]
      },
      {
        id: 's4',
        name: 'Lists, dicts, sets & tuples',
        desc: 'The four core data structures. You\'ll use lists and dicts constantly in data work.',
        tags: [{ label: 'Key skill: dict comprehensions are everywhere in data code', type: 'key' }],
        prompt: 'Teach me Python lists, dictionaries, sets, and tuples with data-focused examples',
        track: 'both',
        resources: [
          { name: 'Data Structures Practice', url: 'https://pynative.com/python-data-structure-exercise-for-beginners/', type: 'practice' },
          { name: 'Contact Book App', url: '#', type: 'project' }
        ]
      },
      {
        id: 's5',
        name: 'File I/O & working with CSVs',
        desc: 'Read and write text files, CSVs with the built-in csv module. Data always starts as a file.',
        tags: [{ label: 'Project: read a CSV, compute averages, write results to a new file', type: 'proj' }],
        prompt: 'Show me how to read and write CSV files in Python using the csv module and with open()',
        track: 'both',
        resources: [
          { name: 'CSV Analyzer Script', url: '#', type: 'project' },
          { name: 'Python CSV Documentation', url: 'https://docs.python.org/3/library/csv.html', type: 'tool' }
        ]
      },
      {
        id: 's6',
        name: 'Error handling & debugging',
        desc: 'try/except, reading tracebacks, using print() and breakpoints to debug. Saves hours.',
        tags: [{ label: 'Free: Real Python — Python exceptions guide', type: 'free' }],
        prompt: 'Teach me Python error handling with try/except and how to debug code effectively',
        track: 'both',
        resources: [
          { name: 'Debugging Python with PDB', url: 'https://realpython.com/python-debugging-pdb/', type: 'course' }
        ]
      }
    ]
  },
  {
    id: 'p2',
    num: 2,
    title: 'The data stack',
    sub: 'NumPy · Pandas · Jupyter · data cleaning',
    weeks: 'Weeks 5–9',
    note: 'This is the core of every data analyst job. Spend the most time here — it pays off the most.',
    colorTheme: { bg: 'bg-blue-100', text: 'text-blue-800' },
    skills: [
      {
        id: 's7',
        name: 'Jupyter Notebooks',
        desc: 'The standard environment for data work. Run code cell by cell, see charts inline, share your analysis.',
        tags: [
          { label: 'Free: JupyterLab (local) or Google Colab (browser, free GPU)', type: 'free' },
          { label: 'Tip: use Colab to get started instantly — no install needed', type: 'tip' }
        ],
        prompt: 'How do I get started with Jupyter Notebooks and Google Colab for data analysis?',
        track: 'both',
        resources: [
          { name: 'Google Colab', url: 'https://colab.research.google.com/', type: 'tool' },
          { name: 'Kaggle Notebooks', url: 'https://www.kaggle.com/code', type: 'tool' }
        ]
      },
      {
        id: 's8',
        name: 'NumPy',
        desc: 'Fast arrays and math operations. The foundation under Pandas and everything in ML.',
        tags: [{ label: 'Free: NumPy quickstart tutorial (numpy.org)', type: 'free' }],
        prompt: 'Teach me NumPy essentials for data analysis — arrays, indexing, math operations, and broadcasting',
        track: 'both',
        resources: [
          { name: '100 NumPy Exercises', url: 'https://github.com/rougier/numpy-100', type: 'practice' },
          { name: 'NumPy Quickstart', url: 'https://numpy.org/doc/stable/user/quickstart.html', type: 'course' }
        ]
      },
      {
        id: 's9',
        name: 'Pandas — core operations',
        desc: 'DataFrames, Series, reading CSV/Excel, filtering, sorting, selecting columns, value counts.',
        tags: [
          { label: 'Most important library for data analyst roles', type: 'key' },
          { label: 'Free: pandas.pydata.org getting started guide', type: 'free' }
        ],
        prompt: 'Teach me Pandas core operations — DataFrames, filtering, sorting, and groupby with real examples',
        track: 'both',
        resources: [
          { name: 'Kaggle Pandas Course', url: 'https://www.kaggle.com/learn/pandas', type: 'course' },
          { name: 'Pandas Practice Exercises', url: 'https://github.com/guipsamora/pandas_exercises', type: 'practice' }
        ]
      },
      {
        id: 's10',
        name: 'Pandas — groupby, merge & reshape',
        desc: 'groupby + agg, merge/join tables, pivot tables, melt. The heavy lifting of any analysis.',
        tags: [{ label: 'Project: analyse a real dataset (Kaggle Titanic or your own)', type: 'proj' }],
        prompt: 'Teach me Pandas groupby, merge, and pivot_table with practical data analysis examples',
        track: 'both',
        resources: [
          { name: 'Analyze Spotify Listening History', url: '#', type: 'project' },
          { name: 'Pandas Merge Tutorial', url: 'https://realpython.com/pandas-merge-join-and-concat/', type: 'course' }
        ]
      },
      {
        id: 's11',
        name: 'Data cleaning',
        desc: 'Handle missing values, fix dtypes, rename columns, remove duplicates, deal with outliers. 80% of real data work.',
        tags: [{ label: 'Project: take a messy real-world dataset and clean it end-to-end', type: 'proj' }],
        prompt: 'Teach me a systematic approach to data cleaning in Pandas — nulls, dtypes, duplicates, and outliers',
        track: 'both',
        resources: [
          { name: 'Data Cleaning Challenge', url: 'https://www.kaggle.com/learn/data-cleaning', type: 'practice' },
          { name: 'Clean a Messy Dataset', url: '#', type: 'project' }
        ]
      }
    ]
  },
  {
    id: 'p3',
    num: 3,
    title: 'SQL + data visualisation',
    sub: 'PostgreSQL · Matplotlib · Seaborn · storytelling with data',
    weeks: 'Weeks 10–13',
    note: 'SQL is expected in virtually every data analyst interview. Don\'t skip it even though this is a Python roadmap.',
    colorTheme: { bg: 'bg-amber-100', text: 'text-amber-800' },
    skills: [
      {
        id: 's12',
        name: 'SQL fundamentals',
        desc: 'SELECT, WHERE, GROUP BY, ORDER BY, HAVING, JOINs. This is tested in every single data job interview.',
        tags: [
          { label: 'Free: SQLZoo, Mode SQL Tutorial, W3Schools SQL', type: 'free' },
          { label: 'Interview essential — practice on LeetCode SQL track', type: 'key' }
        ],
        prompt: 'Teach me SQL for data analysts — SELECT, WHERE, GROUP BY, JOINs, and subqueries with examples',
        track: 'both',
        resources: [
          { name: 'SQLZoo', url: 'https://sqlzoo.net/', type: 'practice' },
          { name: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/', type: 'course' }
        ]
      },
      {
        id: 's13',
        name: 'SQL from Python (SQLite / SQLAlchemy)',
        desc: 'Query databases directly from your notebooks. Read results straight into Pandas DataFrames.',
        tags: [{ label: 'Tip: pandas.read_sql() is the bridge you\'ll use constantly', type: 'tip' }],
        prompt: 'Show me how to query a SQL database from Python and load results into a Pandas DataFrame',
        track: 'both',
        resources: [
          { name: 'SQLite3 Python Docs', url: 'https://docs.python.org/3/library/sqlite3.html', type: 'tool' },
          { name: 'Build a Local Database App', url: '#', type: 'project' }
        ]
      },
      {
        id: 's14',
        name: 'Matplotlib & Seaborn',
        desc: 'Line charts, bar charts, scatter plots, histograms, heatmaps. The standard Python visualisation stack.',
        tags: [
          { label: 'Free: Seaborn gallery, Matplotlib tutorials', type: 'free' },
          { label: 'Project: exploratory analysis with 5+ chart types', type: 'proj' }
        ],
        prompt: 'Teach me Matplotlib and Seaborn — how to make professional charts for data analysis',
        track: 'both',
        resources: [
          { name: 'Seaborn Example Gallery', url: 'https://seaborn.pydata.org/examples/index.html', type: 'tool' },
          { name: 'Exploratory Data Analysis (EDA) Project', url: '#', type: 'project' }
        ]
      },
      {
        id: 's15',
        name: 'Storytelling with data',
        desc: 'Choose the right chart, label clearly, write insight-driven titles. Turns analysis into communication.',
        tags: [{ label: 'Underrated skill that separates good analysts from great ones', type: 'key' }],
        prompt: 'What are the principles of storytelling with data — how do I make charts that communicate insights clearly?',
        track: 'both',
        resources: [
          { name: 'Storytelling with Data (Book/Blog)', url: 'https://www.storytellingwithdata.com/', type: 'course' },
          { name: 'Makeover Monday', url: 'https://www.makeovermonday.co.uk/', type: 'practice' }
        ]
      }
    ]
  },
  {
    id: 'p4',
    num: 4,
    title: 'Statistics & machine learning',
    sub: 'Stats foundations · scikit-learn · model evaluation',
    weeks: 'Weeks 14–19',
    colorTheme: { bg: 'bg-indigo-100', text: 'text-indigo-800' },
    skills: [
      {
        id: 's16',
        name: 'Statistics fundamentals',
        desc: 'Mean, median, std dev, distributions, correlation, p-values, hypothesis testing. Required for both roles.',
        tags: [{ label: 'Free: StatQuest on YouTube (best stats channel, period)', type: 'free' }],
        prompt: 'Explain the key statistics concepts a data analyst needs — distributions, correlation, and hypothesis testing',
        track: 'both',
        resources: [
          { name: 'StatQuest with Josh Starmer', url: 'https://www.youtube.com/user/joshstarmer', type: 'course' },
          { name: 'Practical Statistics for Data Scientists', url: '#', type: 'course' }
        ]
      },
      {
        id: 's17',
        name: 'scikit-learn basics',
        desc: 'Train/test split, linear regression, classification. The fit/predict API that all ML in Python follows.',
        tags: [
          { label: 'Free: scikit-learn official tutorials', type: 'free' },
          { label: 'Project: predict house prices or churn with a real dataset', type: 'proj' }
        ],
        prompt: 'Teach me scikit-learn basics — train/test split, linear regression, and how to evaluate a model',
        track: 'both',
        resources: [
          { name: 'House Prices Prediction', url: 'https://www.kaggle.com/c/house-prices-advanced-regression-techniques', type: 'project' },
          { name: 'Scikit-Learn Tutorials', url: 'https://scikit-learn.org/stable/tutorial/index.html', type: 'course' }
        ]
      },
      {
        id: 's18',
        name: 'Model evaluation & metrics',
        desc: 'Accuracy, precision, recall, F1, RMSE, confusion matrices. Know what makes a model good or bad.',
        tags: [{ label: 'Analysts: focus on understanding metrics, not tuning them', type: 'key' }],
        prompt: 'Explain model evaluation metrics in plain language — accuracy, precision, recall, F1, and RMSE',
        track: 'da',
        resources: [
          { name: 'Classification Metrics Guide', url: 'https://towardsdatascience.com/metrics-to-evaluate-your-machine-learning-algorithm-f10ba6e38234', type: 'course' }
        ]
      },
      {
        id: 's19',
        name: 'Advanced ML: trees, ensembles & tuning',
        desc: 'Random forests, XGBoost, cross-validation, hyperparameter tuning with GridSearchCV.',
        tags: [
          { label: 'Data scientist essential — XGBoost wins most Kaggle tabular competitions', type: 'key' },
          { label: 'Project: enter a Kaggle competition', type: 'proj' }
        ],
        prompt: 'Teach me random forests, XGBoost, and hyperparameter tuning with scikit-learn',
        track: 'ds',
        resources: [
          { name: 'XGBoost Documentation', url: 'https://xgboost.readthedocs.io/', type: 'tool' },
          { name: 'Kaggle Competitions', url: 'https://www.kaggle.com/competitions', type: 'practice' }
        ]
      }
    ]
  },
  {
    id: 'p5',
    num: 5,
    title: 'Tools & professional workflow',
    sub: 'Git · virtual envs · packaging · best practices',
    weeks: 'Weeks 18–21',
    note: 'This is what separates a self-taught coder from someone who looks professional on day one at a job.',
    colorTheme: { bg: 'bg-teal-100', text: 'text-teal-800' },
    skills: [
      {
        id: 's20',
        name: 'Git & GitHub',
        desc: 'Version control for your projects. Employers will look at your GitHub — keep it tidy and active.',
        tags: [
          { label: 'Your GitHub profile is your portfolio — start early', type: 'key' },
          { label: 'Free: GitHub\'s own Git tutorial', type: 'free' }
        ],
        prompt: 'Teach me Git and GitHub basics for a data analyst — commits, branches, and how to maintain a clean profile',
        track: 'both',
        resources: [
          { name: 'GitHub Learning Lab', url: 'https://skills.github.com/', type: 'course' },
          { name: 'Publish your first repo', url: '#', type: 'project' }
        ]
      },
      {
        id: 's21',
        name: 'Virtual environments & packaging',
        desc: 'venv, pip, requirements.txt. Every project should have its own environment — this is standard practice.',
        tags: [{ label: 'Tip: learn uv as a faster modern alternative to pip', type: 'tip' }],
        prompt: 'Explain Python virtual environments and how to manage project dependencies with pip and requirements.txt',
        track: 'both',
        resources: [
          { name: 'uv Documentation', url: 'https://docs.astral.sh/uv/', type: 'tool' },
          { name: 'Python Virtual Environments Guide', url: 'https://realpython.com/python-virtual-environments-a-primer/', type: 'course' }
        ]
      },
      {
        id: 's22',
        name: 'Writing clean, readable code',
        desc: 'PEP 8 style, meaningful variable names, docstrings, keeping functions small. Makes code reviews much smoother.',
        tags: [{ label: 'Free: PEP 8 guide, Real Python style guide', type: 'free' }],
        prompt: 'What are the Python PEP 8 style guidelines and how do I write clean, readable data analysis code?',
        track: 'both',
        resources: [
          { name: 'PEP 8 Style Guide', url: 'https://peps.python.org/pep-0008/', type: 'course' },
          { name: 'Refactor an old script', url: '#', type: 'practice' }
        ]
      }
    ]
  },
  {
    id: 'p6',
    num: 6,
    title: 'Portfolio & job prep',
    sub: 'Projects · Kaggle · resume · interview practice',
    weeks: 'Weeks 21–24',
    note: 'Projects matter more than courses on a data resume. Build real things with real data — ideally on topics you actually care about.',
    colorTheme: { bg: 'bg-rose-100', text: 'text-rose-800' },
    skills: [
      {
        id: 's23',
        name: 'Build 2–3 portfolio projects',
        desc: 'Each project: a problem statement, data source, analysis notebook, and clear visualisations. Put them on GitHub with a good README.',
        tags: [
          { label: 'Most important step for getting hired', type: 'key' },
          { label: 'Ideas: sales analysis, sports stats, public health data, personal finance', type: 'proj' }
        ],
        prompt: 'Help me come up with 3 data analyst portfolio project ideas that would impress an employer',
        track: 'both',
        resources: [
          { name: 'Maven Analytics Data Playground', url: 'https://www.mavenanalytics.io/data-playground', type: 'dataset' },
          { name: 'Google Dataset Search', url: 'https://datasetsearch.research.google.com/', type: 'tool' }
        ]
      },
      {
        id: 's24',
        name: 'Kaggle competitions & notebooks',
        desc: 'Practice on real datasets, see how others approach problems, earn a public ranking that shows up on your resume.',
        tags: [{ label: 'Free: kaggle.com (start with the Titanic competition)', type: 'free' }],
        prompt: 'How do I get started on Kaggle as a beginner data analyst — which competitions should I start with?',
        track: 'both',
        resources: [
          { name: 'Titanic: Machine Learning from Disaster', url: 'https://www.kaggle.com/c/titanic', type: 'project' },
          { name: 'Kaggle Datasets', url: 'https://www.kaggle.com/datasets', type: 'dataset' }
        ]
      },
      {
        id: 's25',
        name: 'SQL & Python interview prep',
        desc: 'LeetCode SQL (easy/medium), StrataScratch, and Python data manipulation questions. These come up constantly.',
        tags: [{ label: 'Free: LeetCode SQL track, StrataScratch (freemium)', type: 'free' }],
        prompt: 'Give me 5 common SQL interview questions for a data analyst role with answers',
        track: 'both',
        resources: [
          { name: 'StrataScratch', url: 'https://www.stratascratch.com/', type: 'practice' },
          { name: 'LeetCode SQL Study Plan', url: 'https://leetcode.com/study-plan/sql/', type: 'practice' }
        ]
      },
      {
        id: 's26',
        name: 'Data analyst resume & LinkedIn',
        desc: 'Quantify your projects ("cleaned dataset of 50k rows", "reduced report time by X%"). Lead with GitHub and projects.',
        tags: [{ label: 'Tip: list tools clearly — Python, Pandas, SQL, Tableau/Power BI if you know them', type: 'tip' }],
        prompt: 'How should I structure a data analyst resume as a career changer or new graduate?',
        track: 'both',
        resources: [
          { name: 'Data Analyst Resume Templates', url: 'https://novoresume.com/career-blog/data-analyst-resume', type: 'tool' },
          { name: 'LinkedIn Profile Optimization', url: 'https://www.linkedin.com/learning/paths/optimize-your-linkedin-profile', type: 'course' }
        ]
      }
    ]
  }
];
