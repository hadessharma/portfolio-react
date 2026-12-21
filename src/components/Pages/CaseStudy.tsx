import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { projects } from "../data/projectData";
import ImageModal from "../Cards/imageModal";
import "./caseStudy.css";


const money = (cents: number) => "$" + (cents / 100).toFixed(2);

function Receipt() {
  const [shares, setShares] = useState([1, 1]);
  const [tax, setTax] = useState(true);
  const total = tax ? 4620 : 4200;
  const appetizer = Math.round(1200 * shares[0] / (shares[0] + shares[1]));
  const first = Math.round(total * (2000 + appetizer) / 4200);
  return (
    <div className="experiment">
      <div>
        <small>Sample receipt · Table 02</small>
        <p>Sam’s entrée <span>$20.00</span></p>
        <p>Jo’s entrée <span>$10.00</span></p>
        <p>Shared appetizer <span>$12.00</span></p>
        <p><label><input type="checkbox" checked={tax} onChange={() => setTax(!tax)} /> Tax (10%)</label>
          <span>{money(total - 4200)}</span></p>
        <p className="sum">Total <span>{money(total)}</span></p>
      </div>
      <div>
        <small>Appetizer shares</small>
        {["Sam", "Jo"].map((name, index) => (
          <p key={name}><label htmlFor={name}>{name}</label>
            <select id={name} value={shares[index]} onChange={e => {
              const value = Number(e.target.value);
              setShares(shares.map((count, i) => i === index ? value : count));
            }}>
              {[0, 1, 2, 3, 4].map(n => <option key={n} disabled={!n && !shares[1-index]}>{n}</option>)}
            </select>
          </p>
        ))}
        <output aria-live="polite">
          <p>Sam owes <b>{money(first)}</b></p>
          <p>Jo owes <b>{money(total - first)}</b></p>
        </output>
      </div>
    </div>
  );
}

function Provisioning() {
  const [cloud, setCloud] = useState("AWS");
  const [index, setIndex] = useState(0);
  const aws = cloud === "AWS";
  const steps = [
    ["React console", `Choose ${cloud} and request a sample ${aws ? "EC2 instance" : "Azure virtual machine"}. The console sends the configuration to FastAPI.`],
    ["Account lookup", `The API uses SQLAlchemy to look up the tenant’s ${aws ? "AWS IAM account" : "Azure service principal"} in PostgreSQL.`],
    ["Terraform", `An asynchronous Python subprocess runs Terraform in Docker. The ${cloud} provider translates the configuration into requests to the cloud API.`],
    ["Resource view", `The dashboard uses data from the ${cloud} SDK to show the state of the ${aws ? "EC2 instance" : "virtual machine"}.`],
  ];
  return (
    <div className="experiment">
      <div>
        <small>Choose a provider</small>
        <div className="choices">{["AWS", "Azure"].map(name =>
          <button key={name} aria-pressed={cloud === name} onClick={() => setCloud(name)}>{name}</button>
        )}</div>
        {steps.map(([name], i) => (
          <button key={name} className="step" aria-current={index === i ? "step" : undefined}
            onClick={() => setIndex(i)}>0{i+1} &nbsp; {name}</button>
        ))}
      </div>
      <div>
        <small>Walkthrough · {cloud} / 0{index+1}</small>
        <div aria-live="polite">
          <h3>{steps[index][0]}</h3>
          {steps[index][1]}
        </div>
        <button className="journal-link" onClick={() => setIndex((index+1) % steps.length)}>
          {index === steps.length - 1 ? "Start over ↺" : "Next step →"}
        </button>
      </div>
    </div>
  );
}

function Scaling() {
  const [queue, setQueue] = useState(60);
  const [limit, setLimit] = useState(5);
  const workers = Math.min(limit, Math.ceil(queue / 20));
  const seconds = workers ? Math.ceil(queue / workers) * 2 : 0;
  return (
    <div className="experiment">
      <div>
        <small>Simulated workload</small>
        <label htmlFor="queue">Queued images <b>{queue}</b></label>
        <input type="range" min="0" max="240" id="queue" value={queue} onChange={e => setQueue(+e.target.value)} />
        <label htmlFor="limit">Worker limit <b>{limit}</b></label>
        <input type="range" min="1" max="12" id="limit" value={limit} onChange={e => setLimit(+e.target.value)} />
      </div>
      <div>
        <small>EC2 worker pool</small>
        <div className="workers" aria-hidden="true">
          {Array.from({length: 12}, (_, i) => <span key={i} data-state={i < workers ? "busy" : i < limit ? "idle" : "off"} />)}
        </div>
        <output aria-live="polite">
          <p>Active workers <b>{workers} / {limit}</b></p>
          <p>Time to clear <b>{seconds} s</b></p>
        </output>
      </div>
    </div>
  );
}

const studies = {
  fairshare: {
    problem: "A $42 dinner split down the middle costs each person $21 before tax. But if one entrée costs twice as much as the other, an equal split makes the lighter eater pay $5 too much.",
    demo: Receipt, prompt: "Split the appetizer",
    guide: "Set Sam’s share to 2 and Jo’s to 1. Only the appetizer and each person’s share of tax change.",
    design: "Textract reads the receipt. The backend turns extracted text into structured items, then diners confirm who shared each dish. Integer weights capture a 2:1 split without asking anyone to type a repeating percentage.",
    tradeoff: "Reading every past bill to show a balance gets slower as the group adds receipts. FairShare stores pairwise debts in PostgreSQL. That makes balances quick to read, but changing a payer or a share also requires updating the affected debts.",
    lesson: "Keep receipt interpretation separate from money calculations. In this example the split is calculated in cents, and the second diner gets the remainder so the two amounts always add up.",
  },
  terrazure: {
    problem: "Provisioning a resource can outlast the browser request that started it. A console that supports two clouds also needs to keep each deployment tied to the right tenant and provider.",
    demo: Provisioning, prompt: "Trace a cloud request",
    guide: "Switch providers at any step to compare the two paths. This walkthrough uses a sample request and creates no resources.",
    design: "The React console sends configuration to FastAPI. PostgreSQL holds the account mapping, and Terraform runs inside Docker through asynchronous Python subprocesses. Cloud SDK queries supply resource status for the dashboard.",
    tradeoff: "Running Terraform outside the API’s main execution path keeps other requests moving. It also separates acceptance from completion. A successful submission alone doesn’t tell the user whether the infrastructure exists yet.",
    lesson: "The useful abstraction is the request lifecycle. An AWS IAM account and an Azure service principal differ, but the console can explain the same sequence of steps for both.",
  },
  "elastic-face-recognition": {
    problem: "Image uploads arrive in bursts. Keeping enough workers running for a peak wastes idle capacity, while a fixed small pool makes the last image in a burst wait.",
    demo: Scaling, prompt: "Test a burst of uploads",
    guide: "This illustrative model starts one worker per 20 images, up to your limit. Each worker takes two seconds per image. It assumes instant startup and no new arrivals. These are sample values, not production measurements.",
    design: "FastAPI accepts submissions, S3 stores the images and SQS holds pending work. EC2 workers process the images using a pretrained model. The queue lets uploads continue while the worker pool adjusts to demand.",
    tradeoff: "Adding workers reduces waiting time until the pool reaches its cap. A higher cap can absorb bigger bursts but increases potential compute cost. In a real deployment, instance startup time also delays the benefit.",
    lesson: "Try 120 images with three workers, then six. The estimate falls from 80 to 40 seconds. Beyond six, increasing the limit alone has no effect because the queue policy already has its target capacity.",
  },
};

function Gallery({ images, title }: { images: string[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [image, setImage] = useState<number | null>(null);
  const open = image !== null;
  useLayoutEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    element.showModal();
    return () => element.close();
  }, [open]);

  return (
    <>
      <div className="gallery">
        {images.map((src, i) => (
          <button key={src} onClick={() => setImage(i)}>
            <img loading="lazy" src={src} alt={`Enlarge ${title} screenshot ${i+1}`} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={title + " gallery"} onCancel={() => setImage(null)}>
        {image !== null && <ImageModal isOpen images={images} currentIndex={image}
          onClose={() => setImage(null)} onIndexChange={setImage} alt={title} />}
      </dialog>
    </>
  );
}

const notes = {
  "text2sql": {
    problem: "A plausible query can refer to a column that doesn’t exist. The challenge is to translate a question into SQL while keeping the model separate from database execution.",
    design: "A parser turns schema definitions into a graph of tables and relationships. FLAN-T5 uses this context to generate a query. A separate validation layer checks syntax, meaning and execution constraints.",
    tradeoff: "A query can pass structural checks and still answer the wrong question. If someone asks for active customers, the system needs to know what counts as active.",
    lesson: "A database schema describes which joins are possible. A shared definition of the requested metric determines which joins are useful.",
  },
  "portfolio-conversational-ai": {
    problem: "Visitors arrive with different questions. Someone interested in cloud automation may want a direct example without reading every project page.",
    design: "A Markdown knowledge base supplies context for the response. FastAPI streams the answer to React, which displays text as it arrives. You can try it using the assistant button in the header.",
    tradeoff: "A small collection of notes is easy to inspect and avoids maintaining a vector database. It also needs an editorial pass whenever a role or project changes.",
    lesson: "Streaming changes how soon the first words appear. The quality of the answer still depends on which facts the assistant receives.",
  },
  "tutoring-assistant": {
    problem: "A student’s question often describes where they got stuck. The tutoring center needed a way to turn that conversation into a study plan without handing over the solution.",
    design: "A LangChain retrieval workflow combines student questions, course resources and tutoring transcripts. The assistant groups gaps by topic and suggests an order for reviewing them.",
    tradeoff: "Detailed hints can cross into solving an assignment. The prompts steer the assistant toward concepts and practice activities, but the boundary still needs evaluation.",
    lesson: "A useful plan should give the student a concrete next step and leave the reasoning to them.",
  },
  "phishing-detection": {
    problem: "A suspicious-looking URL can be legitimate. The project explored how well a combination of URL and network signals can distinguish phishing links from ordinary ones.",
    design: "The training and evaluation data covered more than 10,000 URLs. I extracted 26 lexical and network features and compared classifiers using XGBoost and scikit-learn.",
    tradeoff: "A stricter threshold may catch more phishing attempts while also flagging legitimate sites. Overall accuracy can hide that difference.",
    lesson: "Reviewing false alarms and missed detections separately gives a clearer picture of what a classification error would mean for a user.",
  },
  "tic-tac-toe": {
    problem: "The same Android game needed to support a nearby friend over Bluetooth and a computer opponent with three difficulty levels.",
    design: "Minimax evaluates possible moves. Alpha-beta pruning skips branches that cannot improve the choice. Bluetooth carries moves between devices, and local storage keeps game history and statistics.",
    tradeoff: "An optimal opponent can make every round feel the same. Multiple difficulty levels let players choose how much of a challenge they want.",
    lesson: "The rules for a legal move stay the same whether a player taps the screen, a device sends a move or the computer chooses a square.",
  },
};

export default function CaseStudy() {
  const { slug } = useParams();
  const { state } = useLocation();
  const project = projects.find(item => item.slug === slug);
  useEffect(() => {
    const previous = document.title;
    if (project) document.title = project.name + " | Deep Sharma";
    return () => { document.title = previous; };
  }, [project]);

  if (!project || !slug) return <Navigate to="/projects" replace />;
  const content = { ...studies, ...notes }[slug as keyof typeof studies | keyof typeof notes];
  if (!content) return <Navigate to="/projects" replace />;
  const study = "demo" in content ? content : null;
  const group = projects.filter(item => !!item.featured === !!project.featured);
  const index = group.indexOf(project);
  const next = group[(index + 1) % group.length];
  const fromIndex = typeof state?.archive === "string";
  const back = fromIndex ? "/projects" + (state.archive ? "?" + state.archive : "") + "#project-index" : "/projects";
  const Demo = study?.demo;

  return (
    <main className="journal case">
      <div className="dsrow">
        {study && !fromIndex
          ? <Link className="journal-link" to="/#projects">← Selected projects</Link>
          : <Link className="journal-link" to={back}>← Project archive</Link>}
        <small>{study ? "Case study" : "Project notes"} / 0{index + 1}</small>
      </div>
      <h1>{project.name}</h1>
      <p className="lead">{project.question}</p>
      <p className="problem">{content.problem}</p>
      {study && Demo && (
        <section>
          <div className="dshead"><h2>{study.prompt}</h2><small>Interactive</small></div>
          <p className="note">{study.guide}</p>
          <Demo />
        </section>
      )}
      <section className="analysis">
        <h2>How it works</h2><p>{content.design}</p>
        <h2>The trade-off</h2><p>{content.tradeoff}</p>
        <h2>Takeaway</h2><p>{content.lesson}</p>
      </section>
      <section>
        <div className="dshead"><h2>Inside the project</h2><small>{project.img.length ? "Gallery" : "Stack"}</small></div>
        {project.img.length > 0 && <Gallery images={project.img} title={project.name} />}
        <small>{project.stack.join(" · ")}</small>
        <div className="resources">
          <a href={project.github}>{slug === "tutoring-assistant" ? "GitHub profile" : "Source code"} ↗</a>
          {project.demo?.map(d => <a key={d.link} href={d.link}>{d.title} ↗</a>)}
          {slug === "fairshare" && <Link to="/blog/building-fairshare-smart-bill-splitter">Engineering notes →</Link>}
        </div>
      </section>
      <footer><Link to="/projects">All projects</Link><Link to={`/projects/${next.slug}`}>Next · {next.name} →</Link></footer>
    </main>
  );
}
