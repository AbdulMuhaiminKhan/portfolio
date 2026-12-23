// Project content. Edit text here; the page renders from these lists.
// "why", problem, decisions and outcome are drafts written from each README. Review before sharing.
const GH = "https://github.com/AbdulMuhaiminKhan/";
const CATS = {evals:"LLM & evals", agents:"Agents & tools", apps:"Full-stack & cloud", early:"Early work"};
const FEATURED = "klausel-accel-berlin";
// Real repo data from GitHub (re-scanned 7 Dec 2026). "why", problem, decisions and outcome are DRAFTS written from each README.
const REPOS = [
 {name:"klausel-accel-berlin", limits:"On 25 real clauses labelled by German courts it missed 4 of 17 invalid ones and wrongly flagged 2 of 8 valid ones.", title:"Klausel", cats:["evals","apps"], lang:"TypeScript", pushed:"2026-12-22", homepage:"https://klausel.vercel.app", topics:["legal-tech","german-law","llm","nemotron","nextjs","hackathon"],
  desc:"Flags likely invalid clauses in German rental, job and subscription contracts. Quotes the clause, cites the law, redrafts it fairly and writes the letter.",
  why:"Reads German leases and job contracts, flags clauses courts have already struck down, cites the law and writes the letter asking for a fix. Built in one day.",
  problem:"Every year people move to Germany and, in their first weeks, sign a lease, a job contract and a phone contract they can't fully read. Many leases still contain clauses courts struck down years ago, and people pay for them because they don't know.",
  decisions:["Deterministic code does what a model shouldn't: masking IBANs and phone numbers before the check, splitting the contract into clauses, and dropping any flag whose quote isn't literally in the clause.","Clauses are checked against 45 sourced red-flag rules, each with “do not flag” counter-examples.","The verdict is computed from the verified points, not written by the model.","A failed check is reported as an error, not as a clean contract, and a partly read contract is never called standard.","Every AI route checks request limits and a daily AI budget before calling the model, and retries when the provider is overloaded."],
  outcome:"The same Nemotron model scores F1 0.38 when asked directly and 1.00 inside Klausel on 30 labelled contracts, at $0.0027 a contract.",
  tools:["Next.js","TypeScript","Nemotron","Eval harness"],
  viz:{t:"bars",cap:"F1 on 30 labelled contracts",b:[["Nemotron, asked directly",0,38,"0.38"],["Opus 5.5, asked directly",0,96,"0.96"],["Klausel on Nemotron",0,100,"1.00",1]],note:"same model, different pipeline: the pipeline is the product"}},

 {name:"bvg-late-note", title:"BVG Late Note", cats:["apps"], lang:"Python", pushed:"2026-12-07", homepage:"https://ca-latenote.salmonstone-48436ce7.swedencentral.azurecontainerapps.io", topics:["azure","fastapi","postgresql","mqtt","kubernetes","berlin"], size:"wide",
  desc:"Real Berlin transport delays, turned into a note you can show. FastAPI + PostgreSQL on Azure Container Apps, with an MQTT pipeline on a private VM.",
  why:"Records every departure and delay at 7 Berlin stops every 2 minutes, so “my U8 was 12 minutes late” comes with a link anyone can check.",
  problem:"A late train is easy to claim and hard to prove. And the public BVG API allows only about 100 requests a minute, so an app that calls it per user falls over.",
  decisions:["Users never call BVG. Scheduled collectors do, and the web app only reads PostgreSQL, so 10 or 10,000 users put the same load on BVG.","A second, IoT-style path: a virtual sensor on a private VM publishes departures over MQTT to Mosquitto. Both paths write idempotently, so running both is safe.","Secrets live in Azure Key Vault behind managed identities, and the VM has no public IP."],
  outcome:"Live on Azure Container Apps for €0 a month, with every resource inside a free offer. Tests run on every push, and the same image runs on Docker Compose and Kubernetes.",
  tools:["Python","FastAPI","PostgreSQL","Azure","MQTT","Docker","Kubernetes","GitHub Actions"],
  viz:{t:"term",l:["collector · 7 stops · every 2 min","U8 · +12 min · recorded","→ late note with a link anyone can check","running cost: €0 / month"]}},

 {name:"smart-speaking", title:"SmartSpeaking", cats:["apps","agents"], lang:"Python", pushed:"2026-11-14", stars:1, topics:["whisper","mediapipe","ollama","fastapi","react","privacy"],
  desc:"Free, private AI public-speaking coach. Record a talk and get pace, filler-word, voice, eye-contact and posture feedback with drills.",
  why:"A public-speaking coach that runs entirely on your own machine. Record a talk and get timestamped feedback on pace, filler words, eye contact and posture.",
  problem:"Practising a talk alone gives you no feedback, and not everyone wants to send video of themselves to a cloud service.",
  decisions:["Everything runs locally on open-source models (Whisper, MediaPipe, Ollama), so no recording, transcript or metric leaves the machine.","Every issue gets a timestamp that jumps the video, plus a concrete practice drill.","A live mode tracks face, hands and posture in the browser while you speak."],
  outcome:"A full report: category scores, top three fixes, pace, pitch and eye-contact charts, a mistakes timeline, a highlighted transcript and a PDF export.",
  tools:["Python","FastAPI","React","Ollama","Whisper","MediaPipe","Docker"],
  viz:{t:"term",l:["recording · analysing","pace · fillers · pauses","eye contact · posture","→ top 3 fixes, with drills"]}},

 {name:"Agentic-Code-Reviewer", limits:"On real application CVEs a local 7B model caught only 4 of 39, and it flags already-patched code about as often. It does better when shown the fix, so the model's judgement is the main bottleneck. Those catch rates were measured before the December fixes and haven't been re-run: the fixes make a review safer to trust, but nothing shows yet that it finds more bugs.", title:"Agentic Code Reviewer", cats:["agents","evals"], lang:"Python", pushed:"2026-12-23", topics:["ai-agents","code-review","langgraph","security","streamlit"], size:"wide",
  desc:"Multi-agent PR reviewer (LangGraph + local Ollama, $0) evaluated on 79 real vulnerabilities from GitHub Security Advisories.",
  why:"A $0 multi-agent PR reviewer backtested on real CVEs. It caught 7 of 7 planted bugs and 4 of 39 real ones, and the write-up says so.",
  problem:"AI code reviewers are usually shown off on toy bugs. Does one actually catch real, published vulnerabilities?",
  decisions:["Specialist agents for security, error handling and test coverage, fanned out per file, with tools to read callers and related tests at the PR commit.","Backtested on 79 real CVEs from GitHub Security Advisories, with a frozen test set, patched-code controls and human labels.","Runs on a local 7B model, so the whole thing costs $0.","A review shouldn't look clean when code went unchecked: long files are split instead of cut off, made-up code quotes are rejected, and a review with a failed step is marked incomplete and never approves."],
  outcome:"7 of 7 planted bugs on the demo repo, and 11 of 40 Django CVEs when it is shown the fix being removed. Later pipeline fixes, checked on the same 79 CVEs: files where no agent ever saw the vulnerable lines went from 11 to 0, and made-up code quotes accepted as real from 43% to 0%, with all 19 labelled real catches still accepted.",
  extra:[{name:"acr-demo-shop", label:"live demo PRs", desc:"An intentionally vulnerable demo shop whose pull requests are reviewed by the Agentic Code Reviewer.", href:GH+"acr-demo-shop/pulls", link:"See the reviewed PRs"}],
  tools:["Python","LangGraph","Ollama","Streamlit","Eval harness"],
  viz:{t:"bars",cap:"vulnerabilities caught by a local 7B model",b:[["planted bugs",0,100,"7 / 7",1],["real app CVEs",0,10.3,"4 / 39"],["Django CVEs",0,10,"1–4 / 40"]],note:"measured before the December pipeline fixes"}},

 {name:"github-mcp", limits:"Rewording the tool descriptions, the usual fix, added only 7 of the 32 points. Accepting bare repo names did far more.", title:"GitHub MCP Server", cats:["agents","evals"], lang:"Python", pushed:"2026-10-08", homepage:"https://abdulmuhaiminkhan.github.io/github-mcp/", topics:["mcp","model-context-protocol","tool-use","benchmark","ollama"], size:"tall",
  desc:"Read-only GitHub MCP server + a tool-selection benchmark: 63% → 95% on a local 7B model, with an ablation of where the gain came from.",
  why:"Took a local 7B model from 63% to 95% at picking the right tool, and the ablation shows most of the gain came from input handling, not wording.",
  problem:"An MCP server is only useful if the model picks the right tool with the right arguments. Most people rewrite tool descriptions and hope.",
  decisions:["A read-only GitHub MCP server plus a benchmark that scores both the tool and its arguments.","Two small repos, mcp-bench-app and mcp-bench-lib, as fixed targets so results are repeatable.","An ablation to find which change actually moved the score."],
  outcome:"63% to 95%, and 60% to 90% on held-out questions. Accepting bare repo names gave +17 points and one parameter sentence +8.",
  extra:[{name:"mcp-bench-app", label:"benchmark target", desc:"A small Flask task tracker used as a fixed test repo.", href:GH+"mcp-bench-app", link:"Open"},{name:"mcp-bench-lib", label:"benchmark target", desc:"A small TypeScript HTTP client used as a second test repo.", href:GH+"mcp-bench-lib", link:"Open"}],
  tools:["Python","MCP","Ollama","Docker","Eval harness"],
  viz:{t:"bars",cap:"right tool, right arguments",b:[["v1 descriptions",0,63,"63%"],["v2 descriptions",0,95,"95%",1],["held-out, v1",0,60,"60%"],["held-out, v2",0,90,"90%",1]],note:"+17 of the 32 points came from accepting bare repo names"}},

 {name:"rag-eval-harness", limits:"The main score is optimistic. On 124 new questions that avoid the docs' wording, the best setup drops to 54.0% (plain embeddings: 37.9%). Claude wrote those questions and I haven't reviewed them. Two search improvements didn't hold up on them, so the setup is unchanged. The answering model also graded its own answers no better than chance, so grading moved to an independent judge chosen by calibration.", title:"RAG Eval Harness", cats:["evals"], lang:"Python", pushed:"2026-12-23", topics:["rag","llm-as-a-judge","bm25","reranking","kubernetes"], size:"wide",
  desc:"RAG over the Kubernetes docs with an evaluation harness: 24-config ablation, bootstrap CIs, calibrated LLM judge, CI regression gate.",
  why:"Compared 24 retrieval setups on 186 questions about the Kubernetes docs. Hybrid search plus a reranker took top-5 evidence recall from 58.2% to 78.7%, and from 37.9% to 54.0% on harder new questions.",
  problem:"Most RAG demos never measure whether retrieval found the right evidence, or whether the answer actually follows from it.",
  decisions:["24 retrieval setups compared on 186 reviewed questions, with paired bootstrap confidence intervals.","A second check on 124 new questions from pages the main set doesn't use, committed before any setup was run on them.","Answers are graded by an independent judge, chosen by calibration.","A CI gate blocks any change that makes retrieval worse."],
  outcome:"Hybrid search plus a reranker found the evidence in the top 5 for 78.7% of questions, against 58.2% for plain embeddings. It still won on the harder new questions, 54.0% to 37.9%. On the main set, answers were 93% faithful, and all 15 unanswerable questions were declined.",
  tools:["Python","Ollama","BM25","GitHub Actions","Eval harness"],
  viz:{t:"bars",cap:"evidence found in the top 5",b:[["embeddings, main set",0,58.2,"58.2%"],["best setup, main set",0,78.7,"78.7%",1],["embeddings, new questions",0,37.9,"37.9%"],["best setup, new questions",0,54,"54.0%",1]],note:"harder questions lower every score, but the best setup still wins"}},

 {name:"privacy-first-llm-eval", limits:"A prompt-cache artifact first made JSON look 18% faster. I caught it and added per-request IDs, so no mode can reuse another mode's cache.", title:"Privacy-first LLM Eval", cats:["evals"], lang:"Python", pushed:"2026-10-07", homepage:"https://abdulmuhaiminkhan.github.io/privacy-first-llm-eval/", topics:["llm-evaluation","local-llm","calibration","structured-output","privacy"],
  desc:"Does forcing JSON make small local LLMs worse? Controlled offline experiment: 540 answers, 3 models, calibration and latency analysis.",
  why:"Tests whether forcing JSON makes small local models worse, fully offline. It didn't, and their confidence scores behaved like a switch, not a probability.",
  problem:"Does forcing JSON output make small local models less accurate, and do they know when they're wrong?",
  decisions:["The same 60 questions, 3 models and 3 output modes, run fully offline.","Latency measured with per-request IDs, so no mode can reuse another's cache.","Measured calibration, not just accuracy."],
  outcome:"No accuracy cost from JSON (+1.1 pp, 95% CI −1.1 to +3.3). Confidence acted like a switch: 475 of 540 answers said exactly 1.0, with AUROC 0.58.",
  tools:["Python","Ollama","Pydantic","Streamlit","Eval harness"],
  viz:{t:"bars",cap:"answers that reported confidence exactly 1.0",b:[["of 540 answers",0,88,"475",1]],note:"AUROC 0.58: confidence barely separates right from wrong"}},

 {name:"text2sql-clarification-engine", limits:"The first benchmark was too kind: 9 of 10 vague questions right with a bigger model, but several of them were named in its prompt. On clear questions, asking first got 13 of 16 against 14 for guessing. The samples are small: the 95% interval for 11 of 16 is 44 to 86%.", title:"Text-to-SQL that asks first", cats:["evals","agents"], lang:"Python", pushed:"2026-12-23", topics:["text-to-sql","pydantic","mysql","groq","ollama","docker"], size:"wide",
  desc:"Text-to-SQL with an LLM clarification engine: asks targeted questions when a query is ambiguous instead of guessing.",
  why:"Asks what you mean before it writes SQL. On 16 new ambiguous questions it got 11 right, where the same local 7B model got 6 by guessing.",
  problem:"Ask a database “who is our best member?” and a text-to-SQL model quietly guesses what “best” means.",
  decisions:["The LLM decides whether a question is ready or needs clarification, and asks at most 2 questions with 2 to 4 concrete options.","Every reply is parsed into a Pydantic model and sent back with the validation error if it fails.","A read-only guard lets only a single SELECT run. My first version could be bypassed to write files and read password hashes, so the guard now runs exactly the text it checked, and in Docker the database user can only read.","An answer counts only if it matches on the sample data and on a larger generated database, so a wrong query can't pass by luck."],
  outcome:"On 32 held-back questions with a free local 7B model, asking first got 11 of 16 ambiguous questions right, against 6 for always guessing. It asked about 15 of the 16, and never asked on a clear question.",
  tools:["Python","Pydantic","SQLAlchemy","MySQL","Docker","Groq","Ollama","Eval harness"],
  viz:{t:"bars",cap:"answered correctly, 32 held-back questions",b:[["vague, always guesses",0,37.5,"6/16"],["vague, asks first",0,68.8,"11/16",1],["clear, always guesses",0,87.5,"14/16"],["clear, asks first",0,81.3,"13/16",1]],note:"and it never asked when it didn't need to"}},

 {name:"fridge-graveyard", title:"The Fridge Graveyard", cats:["apps"], lang:"HTML", pushed:"2026-11-14", topics:["react","fastapi","sqlite","receipt-scanner","pytest"],
  desc:"Rescue your groceries before they become a cold case. A food-waste app for students and shared flats.",
  why:"A food-waste app built by a team of four, with me as project manager. It tracks what's about to expire and ranks recipes that rescue it.",
  problem:"Students and shared flats throw away food they forgot they had.",
  decisions:["Led a team of four as project manager.","React and Tailwind in front, FastAPI and SQLite behind, tested with pytest.","Receipt photos are read on the device with Tesseract.js and never uploaded."],
  outcome:"Expiry tracking with a daily rescue mission, 32 rescue recipes ranked by how much at-risk food they use, and receipt scanning.",
  tools:["React","Tailwind","FastAPI","SQLite","Python","pytest"],
  viz:{t:"term",l:["fridge · 3 items at risk","→ spinach  expires tomorrow","→ yoghurt  expires in 2 days","rescue recipe ranked first"]}},

 {name:"study-helper-agent", limits:"Only search is measured so far, on 30 questions written for two sample files. Gemini's answers are not. The similarity cut-off stopped 8 of 16 questions the notes don't cover, so the other 8 rely on Gemini to refuse.", title:"Study Helper Agent", cats:["agents","evals"], lang:"JavaScript", pushed:"2026-12-22", topics:["rag","gemini","redis","nodejs"],
  desc:"Grounded RAG study assistant: semantic search over lecture PDFs and notes, with answers that cite file and page.",
  why:"Finds the right passage in your lecture notes by meaning, answers from it with the file and page, and is told to refuse when the notes don't cover it.",
  problem:"Students want answers from their own lecture notes, not from whatever a chatbot happens to remember. My first version searched by word overlap and found the right passage for 1 of 30 test questions.",
  decisions:["Rebuilt search on embeddings that run on your own machine, so a question doesn't have to use the same words as the notes.","Settings were chosen on 14 separate questions, so the 30 test questions stayed unseen.","Only passages the answer cites are listed, by file and page, and a citation to a source that doesn't exist triggers a warning.","44 tests run on every pull request, and the build fails if search quality drops below 70%."],
  outcome:"Search now finds the right passage for 24 of 30 held-out questions, up from 1 of 30 with the old code.",
  tools:["Node.js","Gemini","Redis","Docker","GitHub Actions","Eval harness"],
  viz:{t:"bars",cap:"right passage found, 30 held-out questions",b:[["word overlap, top 3",0,3.3,"1/30"],["semantic, top 3",0,73.3,"22/30"],["semantic, top 5",0,80,"24/30",1]],note:"the agent passes the top 5 to Gemini"}},

 {name:"bookmark-manager", title:"Bookmark Manager", cats:["apps"], lang:"Python", pushed:"2026-11-17", topics:["django","kubernetes","ci-cd","nginx","postgresql"],
  desc:"Production-style Django bookmark manager: PostgreSQL, Redis, Nginx, Gunicorn, Docker Compose, GitHub Actions CI/CD and Kubernetes manifests.",
  why:"A Django app deployed the production way: Nginx in front of three Gunicorn workers, PostgreSQL and Redis, CI/CD and Kubernetes manifests.",
  problem:"Writing a web app is one skill. Running it the way production systems run is another.",
  decisions:["Nginx as reverse proxy in front of three Gunicorn workers, with PostgreSQL and a Redis cache.","Docker Compose locally, Kubernetes manifests for a cluster, GitHub Actions for CI/CD."],
  outcome:"A small app with the full production setup around it, end to end.",
  tools:["Python","Django","PostgreSQL","Redis","Nginx","Docker","Kubernetes","GitHub Actions"],
  viz:{t:"term",l:["$ docker compose up","nginx      ✓ :80","gunicorn   ✓ ×3","postgres ✓   redis ✓"]}},

 {name:"Spaceship-game", title:"Spaceship Game", cats:["early"], lang:"Python", pushed:"2026-11-17", size:"half", topics:["pygame","game"],
  desc:"Two-player local space shooter in Python and Pygame, with obstacles, health and rapid-fire power-ups.",
  why:"A two-player space shooter in pygame, with obstacles, power-ups and a health bar that ends the round.",
  outcome:"My first complete game loop: input, collisions, power-ups and a win condition.",
  tools:["Python","pygame"], viz:{t:"term",l:["$ python main.py","P1 ▲ ··· ✦ ··· ▼ P2","power-up collected","P2 health 0 · P1 wins"]}},

 {name:"FTP-server-and-client", title:"FTP Server & Client", cats:["early"], lang:"Python", pushed:"2026-11-17", size:"half", topics:["ftp","networking","pyftpdlib"],
  desc:"Multi-user FTP server (pyftpdlib) with per-user folders and permissions, plus an interactive CLI client (ftplib).",
  why:"An FTP server and client where each user can only reach their own folder, with handlers that log every connection event.",
  outcome:"A working multi-user server with per-user permissions and an interactive client.",
  tools:["Python"], viz:{t:"term",l:["$ ftp localhost 2121","230 Login successful","ftp> cd /other_user","550 Permission denied"]}}
];
const TOTAL_PUBLIC = 17;
const PLAIN = {
 "klausel-accel-berlin":{head:"Checks a contract in about 6 seconds, for under a cent.", flow:["A German lease you can't fully read","Finds clauses courts have already struck down","The law, a fair rewrite and a letter to send"]},
 "bvg-late-note":{head:"Proof your train was late, on a system that costs €0 a month to run.", flow:["“My U8 was 12 minutes late”","Looks up the recorded delay","A note with a link anyone can check"]},
 "smart-speaking":{head:"Speaking feedback without your video ever leaving your laptop.", flow:["A recording of your talk","Listens and watches, on your own machine","Your top 3 fixes, with timestamps and drills"]},
 "Agentic-Code-Reviewer":{head:"Reviews every pull request for $0, and is honest about what it misses.", flow:["A pull request","Security, error and test agents read it","A review comment on the PR"]},
 "github-mcp":{head:"Picks the right tool 95% of the time, up from 63%.", flow:["“Show my open PRs”","Chooses the right GitHub tool","The answer, from the real API"]},
 "rag-eval-harness":{head:"Finds the right passage 79% of the time, up from 58%. On harder questions, 54%.", flow:["A question about Kubernetes","Searches the docs and reranks the results","An answer that cites its source"]},
 "privacy-first-llm-eval":{head:"Proved that asking for tidy JSON doesn't make small AI models worse.", flow:["60 questions about a private document","3 local models, 3 answer formats","540 graded answers, nothing sent online"]},
 "text2sql-clarification-engine":{head:"Gets 11 of 16 vague questions right by asking first. Guessing gets 6.", flow:["“Who is our best member?”","Asks which kind of “best” you mean","The right query, and the answer"]},
 "fridge-graveyard":{head:"Turns what's about to expire into tonight's dinner.", flow:["Spinach that expires tomorrow","Ranks 32 rescue recipes","Cook this one first"]},
 "study-helper-agent":{head:"Finds the right passage in your notes 24 times out of 30, up from 1.", flow:["“What is a B-tree?”","Searches your lecture notes by meaning","An answer that cites file and page"]},
 "bookmark-manager":{head:"The whole production setup starts with one command.", flow:["docker compose up","Web server, 3 app workers, database, cache","A running site"]},
 "Spaceship-game":{head:"Two players, one keyboard, one winner.", flow:["Two players","Collisions, power-ups, health","A winner"]},
 "FTP-server-and-client":{head:"Every user gets their own folder, and only that.", flow:["A login","Checks which folder is yours","Your files, nobody else's"]}
};
const TRY = [
 {id:"lease", tag:"Klausel", title:"Check a lease clause", sub:"Is this deposit even legal?", screen:"klausel · contract check", lines:[
   ["you","§ 5 Kaution: Der Mieter zahlt eine Kaution von vier Nettokaltmieten."],
   ["ai",'<span class="flagd">likely invalid</span>  § 5, deposit'],
   ["ai","Why: in Germany a rental deposit can be at most three months' cold rent (§ 551 BGB)."],
   ["ai","Ask for: three months, payable in three instalments."],
   ["ai","Fair wording: „Der Mieter zahlt eine Kaution von drei Nettokaltmieten.“"],
   ["ai","Added to your letter to the landlord ✓"]]},
 {id:"sql", tag:"Text-to-SQL", title:"Ask a database a vague question", sub:"“Who is our best member?”", screen:"text2sql · gym database", lines:[
   ["you","Who is our best member?"],
   ["ai","“Best” can mean a few things here. Which one?"],
   ["opt",'<span class="opt pick">most visits this year</span><span class="opt">highest total spend</span><span class="opt">longest membership</span>'],
   ["you","Most visits this year."],
   ["ai",'Running a read-only query:<span class="code">SELECT name, COUNT(*) AS visits … ORDER BY visits DESC LIMIT 1</span>'],
   ["ai","Here's the member with the most visits this year, and the query I used."]]},
 {id:"notes", tag:"Study Helper", title:"Ask about your lecture notes", sub:"…and something that isn't in them", screen:"study-helper · lecture notes", lines:[
   ["you","What is a B-tree?"],
   ["ai","A self-balancing search tree that keeps data sorted, so lookups stay fast as it grows. [from your notes]"],
   ["you","Who won the 2010 World Cup?"],
   ["ai","That isn't in your lecture notes, so I won't guess."]]}
];
