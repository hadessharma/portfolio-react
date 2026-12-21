import { Link } from "react-router-dom";
import { Fragment, useState } from "react";

const milestones = [
  { id: "capgemini", company: "Capgemini", year: "2021", work: "Cloud automation",
    x: 60, y: 160, path: "M60 187V160" },
  { id: "powerhouse", company: "Powerhouse9ja", year: "2026", work: "Founding engineer",
    x: 105, y: 116, path: "M60 160C60 132 105 151 105 116" },
  { id: "rubrik", company: "Rubrik", year: "2026", work: "Agentic workflows",
    x: 148, y: 35, path: "M105 116V105C105 82 148 105 148 70V35" },
];

export default function Branches() {
  const [active, setActive] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const current = active ?? selected;


  return (
    <figure className="branches" aria-label="Career milestones"
      onMouseLeave={() => setActive(null)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setActive(null);
          setSelected(null);
        }
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          setActive(null);
          setSelected(null);
        }
      }}
    >
      <svg viewBox="0 0 200 192" aria-hidden="true">
        <defs>
          <pattern id="dotsds" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r=".8" fill="currentColor" opacity=".32" />
          </pattern>
        </defs>
        <rect width="200" height="190" fill="url(#dotsds)" />
        <g transform="rotate(30 100 96)" stroke="currentColor" strokeWidth="1.8" fill="none">
          <path d="M60 160V8m-5 6 5-7 5 7M105 105V78C105 48 60 67 60 32" />
          {milestones.map((node, i) => (
            <path key={node.id} d={node.path} stroke={current === i ? "var(--rust)" : "currentColor"} />
          ))}
          <circle className="commit" r="3.5" fill="var(--rust)" stroke="var(--page)">
            <animateMotion dur="3s" fill="freeze" repeatCount="1"
              path="M60 187V160C60 132 105 151 105 116V105C105 82 148 105 148 70V35" />
          </circle>
          <g fill="var(--page)">
            <circle cx="60" cy="96" r="4" /><circle cx="60" cy="32" r="4" />
            <circle cx="105" cy="78" r="4" /><circle cx="148" cy="70" r="4" />
          </g>
        </g>
      </svg>
      {milestones.map(({id, company, work, year, x, y}, i) => {
        // Map the rotated SVG coordinates to responsive HTML touch targets.
        const left = 100 + (x - 100) * Math.cos(Math.PI / 6) - (y - 96) / 2;
        const top = 96 + (x - 100) / 2 + (y - 96) * Math.cos(Math.PI / 6);
        return (
          <Fragment key={id}>
            <button className="branch-node"
              style={{left: left / 2 + "%", top: top / 1.92 + "%"}}
              aria-label={company + " — " + work} aria-expanded={current === i}
              onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              onClick={() => {
                setActive(null);
                setSelected(selected === i ? null : i);
              }}
            />
            {current === i && (
              <Link className={i === 2 ? "milestone below" : "milestone"} to={`/#${id}`}>
                <small>{year} · {company} ↘</small>
                {work}
              </Link>
            )}
          </Fragment>
        );
      })}
    </figure>
  );
}
