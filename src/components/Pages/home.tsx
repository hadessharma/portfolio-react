import Branches from "./Branches";
import { Link } from "react-router-dom";
import Experience from "./about";
import { getFeaturedProjects } from "../data/projectData";
import { loadBlogPosts } from "../../utils/blogLoader";

const posts = loadBlogPosts();
const featured = getFeaturedProjects();

function Introduction() {
  return (
    <div className="hero">
      <div>
        <small><i>●</i> &nbsp;Software Engineer 2 at Rubrik</small>
        <h1>Deep <em>Sharma</em></h1>
        <p>I look for the parts of a system that slow people down. Then I simplify the workflow, automate repetitive tasks, or integrate AI to help people make better decisions.</p>
      </div>
      <Branches />
    </div>
  );
}

function SelectedProjects() {
  return (
    <section id="projects">
      <div className="dshead"><h2>Selected projects</h2><small>02 / Builds</small></div>
      {featured.map(item => (
        <Link className="article-link study-link" key={item.name} to={`/projects/${item.slug}`}>
          <span><strong>{item.name}</strong><span className="job">{item.question}</span></span>
          <small>Case study ↗</small>
        </Link>
      ))}
      <Link className="journal-link" to="/projects">All projects →</Link>
    </section>
  );
}

export default function Home() {
  return (
    <main className="journal">
      <Introduction />
      <Experience />
      <SelectedProjects />
      <section id="writing">
        <div className="dshead"><h2>Writing</h2><small>03 / Notes</small></div>
        {posts.slice(0, 3).map(post => (
          <Link className="article-link" to={`/blog/${post.slug}`} key={post.slug}>
            <strong>{post.title}</strong>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "short", year: "numeric", timeZone: "UTC",
              })} · {post.readTime} ↗
            </time>
          </Link>
        ))}
        <Link className="journal-link" to="/blog">All writing →</Link>
      </section>
      <section id="skills">
        <div className="dshead"><h2>Background</h2><small>04 / Study</small></div>
        <p className="note">
          I studied computer science at SRM Institute of Science and Technology and earned
          my master’s at Arizona State University. My certifications cover Terraform,
          Azure administration, development and DevOps.
        </p>
      </section>
      <footer id="contact">
        <a href="mailto:de.sharma993@gmail.com">de.sharma993@gmail.com ↗</a>
        <a href="https://github.com/hadessharma">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/deepsharma993/">LinkedIn ↗</a>
        <a href="#home">Top ↑</a>
      </footer>
    </main>
  );
}
