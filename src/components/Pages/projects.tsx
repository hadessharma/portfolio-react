import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import { getFeaturedProjects, projects } from "../data/projectData";
import StoryArt from "./StoryArt";
import "./archive.css";

const featured = getFeaturedProjects();
const stories: Record<string, string> = {
  fairshare: "Two people share an appetizer but order different entrées. Adjust their shares and see how the tax and final totals change, down to the cent.",
  terrazure: "A cloud deployment can outlast the request that starts it. Follow a request from the React console through Terraform to AWS or Azure.",
  "elastic-face-recognition": "When images arrive faster than workers can process them, the queue grows. Adjust worker limits to see how quickly the backlog clears.",
};

const problems = [
  { label: "Interpret messy input", id: "input", slugs: ["fairshare", "text2sql", "phishing-detection"] },
  { label: "Scale a workload", id: "scale", slugs: ["terrazure", "elastic-face-recognition"] },
  { label: "Guide a conversation", id: "conversation", slugs: ["tutoring-assistant", "portfolio-conversational-ai"] },
  { label: "Manage shared state", id: "state", slugs: ["fairshare", "tic-tac-toe"] },
];

function FeaturedStory() {
  const [index, setIndex] = useState(0);
  const item = featured[index];
  return (
    <section aria-label="Featured case studies">
      <div className="archive-story">
        <div className="archive-art"><StoryArt slug={item.slug} /></div>
        <div aria-live="polite" aria-atomic="true">
          <small>Case study 0{index + 1} / 0{featured.length}</small>
          <h2>{item.name}</h2>
          <p>{stories[item.slug] ?? item.overview}</p>
          <Link className="journal-link" state={{ archive: "" }} to={`/projects/${item.slug}`}>Open case study ↗</Link>
        </div>
      </div>
      <div className="archive-choices" role="group" aria-label="Choose a featured project">
        {featured.map((project, i) => (
          <button key={project.slug} aria-pressed={index === i} onClick={() => setIndex(i)}>
            {project.name}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Projects() {
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);

  useLayoutEffect(() => {
    if (hash === "#project-index") document.getElementById("project-index")?.scrollIntoView();
  }, [hash]);
  const query = params.get("q") ?? "";
  const problem = problems.find(item => item.id === params.get("problem"));
  const words = query.toLowerCase().trim().split(/\s+/);
  const matches = projects.filter(item => {
    if (problem && !problem.slugs.includes(item.slug)) return false;
    const topics = problems.filter(p => p.slugs.includes(item.slug)).map(p => p.label);
    const text = [item.name, item.question, item.overview, ...item.stack, ...item.info, ...topics].join(" ").toLowerCase();
    return words.every(word => text.includes(word));
  });

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    navigate({ search: next.toString(), hash }, { replace: true });
  }

  useEffect(() => {
    const previous = document.title;
    document.title = "Project archive | Deep Sharma";
    return () => { document.title = previous; };
  }, []);

  return (
    <main className="journal archive">
      <div className="dsrow">
        <h1>Project <em>archive</em></h1>
        <small>{projects.length} projects · {featured.length} case studies</small>
      </div>
      <FeaturedStory />
      <section aria-labelledby="project-index">
        <div className="dsrow">
          <h2 id="project-index">Project index</h2>
          <small role="status">{matches.length} of {projects.length} projects</small>
        </div>
        <div className="archive-search">
          <FiSearch aria-hidden />
          <input type="search" aria-label="Search projects, problems or tools"
            placeholder="Search projects or tools" value={query}
            onChange={e => update("q", e.target.value)} />
          {query && <button aria-label="Clear search" onClick={() => update("q","")}><FiX /></button>}
        </div>
        <div className="archive-filters" role="group" aria-label="Browse by engineering problem">
          <button aria-pressed={!problem} onClick={() => update("problem", "")}>All</button>
          {problems.map(p => (
            <button key={p.id} aria-pressed={p === problem} onClick={() => update("problem", p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        {matches.map(item => (
          <Link key={item.slug} className="article-link study-link" to={`/projects/${item.slug}`}
            state={{ archive: params.toString() }}>
            <span><strong>{item.name}</strong><span className="job">{item.question}</span></span>
            <small>{item.featured ? "Case study" : "Project notes"} ↗</small>
          </Link>
        ))}
        {!matches.length && (
          <div className="archive-empty">
            <p>No projects match this search and filter.</p>
            <button className="journal-link" onClick={() => navigate({ search: "", hash }, { replace: true })}>Clear both →</button>
          </div>
        )}
      </section>
      <footer><Link to="/#home">← Home</Link><Link to="/#writing">Writing →</Link></footer>
    </main>
  );
}
