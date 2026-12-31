"use client";
import { useState } from "react";
import { filters, projects } from "../lib/projects";

export default function ProjectList() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState("");
  const q = query.trim().toLowerCase();
  const list = projects
    .filter((p) => filter === "All" || p.cats.includes(filter))
    .filter((p) => !q || `${p.name} ${p.desc} ${p.shows}`.toLowerCase().includes(q));

  return (
    <section id="all" className="section white">
      <div className="wrap">
        <h2>All projects and research</h2>
        <label htmlFor="q">Search projects</label>
        <input id="q" className="search" type="search" value={query} placeholder="Try STRIDE or Supabase" onChange={(e) => setQuery(e.target.value)} />
        <div className="filters">
          {filters.map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
          ))}
        </div>
        <ul className="rows">
          {list.map((p) => {
            const isOpen = open === p.name;
            return (
              <li key={p.name}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? "" : p.name)}>
                  <span className="name">{p.name}</span>
                  <span className="desc">{p.desc}</span>
                  <span className="tag">{p.cats.join(", ")}</span>
                  <span className="sign" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <p><strong>What it shows:</strong> {p.shows}</p>}
              </li>
            );
          })}
        </ul>
        {list.length === 0 && <p>No project matches. Clear the search or choose All.</p>}
      </div>
    </section>
  );
}
