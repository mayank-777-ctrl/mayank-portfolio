export const profile = {
  name: 'Mayank Gupta', title: 'AI & ML Developer', location: 'India',
  intro: 'I build tools that make language models easier to explore, understand, and debug.',
  bio: 'I study artificial intelligence and data science at IIT Jodhpur and AI/ML at Newton School of Technology. I like taking a system apart until I can explain what each piece does.',
  interests: 'Outside my coursework, I explore graphic design, entrepreneurship, and new ways to work with data.',
  email: 'mayamnkgupta@gmail.com', linkedin: '', photo: '', // Add verified public contact details or a portrait path here.
  github: 'https://github.com/mayank-777-ctrl', resume: './resume.pdf',
}
export const projects = [
  {id:'perplexity', name:'Perplexity Explorer', category:'Language models', tech:'Transformers.js · DistilGPT-2', role:'Developer', description:'A browser-based look inside a language model, one token at a time.', detail:'Run DistilGPT-2 locally in the browser. Inspect token probabilities and next-token predictions, then use manual mode to work through the perplexity calculation step by step.',url:'https://perplexity-explorer-snowy.vercel.app/'},
  {id:'pipeline', name:'LLM Pipeline Explorer', category:'Developer tools',tech:'LLM workflows · JSON traces',role:'Developer',description:'A debugging workspace for tracing multi-step language model workflows.',detail:'Follow a retrieval or extraction pipeline as a step graph. Compare traces side by side, inspect latency and tokenizer breakdowns, or simulate failures to see where a run breaks.',url:'https://llm-sai.vercel.app/'},
  {id:'git', name:'Write Yourself a Git', category:'Version control',tech:'Git · Version control',role:'Developer',description:'A project journal on rebuilding the core of Git from scratch.',detail:'A companion portfolio documenting my work on Write Yourself a Git. It follows the implementation of core Git functionality and the ideas behind version control.',url:'https://wyag-portfolio.vercel.app/'},
  {id:'wanderlust', name:'Wanderlust Travels', category:'Freelance', tech:'Travel website', role:'Freelance web developer', description:'A travel website I built for Wanderlust Travels.', detail:'Explore the live Wanderlust Travels website, a freelance web development project.', url:'https://wanderlusttravels11.netlify.app/' },
]
export const skills = [
 ['Programming & data','Python, C++, SQL, HTML & CSS, NumPy, Pandas, Matplotlib'],
 ['Machine learning','Regression, classification, clustering, scikit-learn, model evaluation'],
 ['Version control','Git, GitHub'],
 ['Tools & workflow','Jupyter Notebook, Google Colab, Excel, Google Sheets'],
 ['Collaboration','Communication, teamwork, documentation, problem-solving'],
]
export const education = [
 ['In progress','IIT Jodhpur','B.S. in Artificial Intelligence and Data Science'],
 ['In progress','Newton School of Technology, Pune','B.Tech in AI/ML'],
 ['2025','St. Thomas School','CBSE Higher Secondary · Science'],
]
export const highlights = ['Certificate of Excellence for academic consistency']
