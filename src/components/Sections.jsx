import { useState } from "react";
import { ClipboardList, Workflow, MousePointerClick, Bug, Users, Table, Plus, ArrowUpRight } from "lucide-react";
import { settings, whatIDo, projects, skills, experience, about, contact } from "../content.js";
import { Reveal, Section, Tag, Cover } from "./ui.jsx";
import { Wordmark } from "./Nav.jsx";

const icons = { clipboard: ClipboardList, workflow: Workflow, pointer: MousePointerClick, bug: Bug, users: Users, table: Table };
const tagText = (p) => p.statusLabel ?? p.status;

/* ---------- What I Do ---------- */
export function WhatIDo() {
  return (
    <Section id="what-i-do" tone="peach">
      <h2 className="sr-only">What I do</h2>
      <div className="space-y-12">
        {whatIDo.map((w) => (
          <Reveal key={w.line}>
            <p className="font-display text-[32px] font-semibold leading-tight tracking-[-0.02em] lg:text-[56px]">{w.line}</p>
            <p className="mt-3 max-w-xl text-muted">{w.support}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Case Studies ---------- */
function CaseCard({ p }) {
  return (
    <article className="card card-lift flex h-full flex-col overflow-hidden">
      <Cover src={p.coverImage} title={p.title} tone="cream" />
      <div className="flex flex-1 flex-col p-6">
        {tagText(p) && <div><Tag forest>{tagText(p)}</Tag></div>}
        <h3 className="mt-4">{p.title}</h3>
        <p className="mt-2 text-muted">{p.tagline}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills">
          {p.skills.map((s) => <li key={s}><Tag>{s}</Tag></li>)}
        </ul>
        <div className="mt-auto pt-6">
          {p.link ? (
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
              {p.linkLabel} <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : (
            <button type="button" disabled aria-disabled="true" className="btn w-full">Case study coming soon</button>
          )}
        </div>
      </div>
    </article>
  );
}

export function CaseStudies() {
  const items = projects.filter((p) => p.category === "caseStudy");
  return (
    <Section id="work">
      <Reveal>
        <h2>Proof, not promises.</h2>
        <p className="mt-3 text-muted">Three projects. Each one shows a different way I think.</p>
      </Reveal>
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {items.map((p) => <Reveal key={p.id}><CaseCard p={p} /></Reveal>)}
      </div>
    </Section>
  );
}

/* ---------- Creative ---------- */
export function Creative() {
  const items = projects.filter((p) => p.category === "creative");
  return (
    <Section id="creative" tone="peach">
      <Reveal><h2>The part where I get to play.</h2></Reveal>
      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {items.map((p) => (
          <Reveal key={p.id}>
            <article className="card card-cream card-lift h-full overflow-hidden">
              <Cover src={p.coverImage} title={p.title} tone="peach" />
              <div className="p-6">
                <h3>{p.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Roles">
                  {p.roles.map((r) => <li key={r}><Tag>{r}</Tag></li>)}
                </ul>
                <p className="mt-3 text-muted">{p.tagline}</p>
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] items-center gap-1 font-bold text-tomato-deep underline underline-offset-4">
                    {p.linkLabel} <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-4 text-sm font-medium text-muted">Link coming soon</p>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer"
        className="mt-10 inline-flex min-h-[44px] items-center gap-1 font-bold text-tomato-deep underline underline-offset-4">
        See more on Instagram <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
      </a>
    </Section>
  );
}

/* ---------- How I Think ---------- */
export function HowIThink() {
  return (
    <Section id="how-i-think">
      <Reveal><h2>How I think.</h2></Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => {
          const Icon = icons[s.icon];
          return (
            <Reveal key={s.skill}>
              <article className="card card-lift flex h-full flex-col p-6">
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4">{s.skill}</h3>
                <p className="mt-2 text-muted">{s.line}</p>
                <ul className="mt-auto flex flex-wrap gap-x-2 gap-y-3 pt-5" aria-label="Proof">
                  {s.proof.map((pr) => (
                    <li key={pr.label}>
                      <a href={pr.href} className="tag tag-forest hit hover:bg-cream hover:text-ink">Proof: {pr.label}</a>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------- Experience ---------- */
function Row({ item, index }) {
  const [open, setOpen] = useState(false);
  const btnId = `exp-btn-${index}`;
  const panelId = `exp-panel-${index}`;
  return (
    <div className="card card-cream overflow-hidden">
      <h3 className="!text-base lg:!text-lg">
        <button id={btnId} type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}
          className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 p-5 text-left">
          <span>
            <span className="block font-display text-xl font-semibold lg:text-2xl">{item.role}</span>
            <span className="block text-sm font-medium text-muted">
              {[item.org, item.dates].filter(Boolean).join(" · ")}
            </span>
          </span>
          <Plus size={24} strokeWidth={1.5} aria-hidden="true"
            className={`shrink-0 transition-transform duration-200 ${open ? "rotate-45" : ""}`} />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={btnId} hidden={!open} className="border-t-[1.5px] border-sand px-5 py-4">
        <ul className="list-disc space-y-2 pl-5">
          {item.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience" tone="peach">
      <Reveal><h2>Where I have been.</h2></Reveal>
      <div className="mt-12 space-y-4">
        {experience.map((e, i) => <Reveal key={e.role}><Row item={e} index={i} /></Reveal>)}
      </div>
    </Section>
  );
}

/* ---------- About ---------- */
export function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          {about.photo ? (
            <img src={about.photo} alt={`${settings.name}, casual portrait`} loading="lazy"
              className="mx-auto w-full max-w-xs rounded-[24px] border-[1.5px] border-ink shadow-hard" />
          ) : (
            <div role="img" aria-label="Second photo placeholder"
              className="mx-auto aspect-square w-full max-w-xs rounded-[24px] border-[1.5px] border-ink bg-peach shadow-hard" />
          )}
        </Reveal>
        <Reveal>
          <h2>Hi, actually.</h2>
          <div className="mt-6 max-w-xl space-y-4">
            {about.paragraphs.map((t) => <p key={t}>{t}</p>)}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------- Contact + Footer ---------- */
export function Contact() {
  const linkCls = "inline-flex min-h-[44px] items-center gap-1 font-bold text-tomato-deep underline underline-offset-4";
  const links = [
    { label: "LinkedIn", href: settings.linkedinUrl },
    { label: "Instagram", href: settings.instagramUrl },
    settings.showMedium && { label: "Medium", href: settings.mediumUrl },
    { label: "Get my CV", href: settings.cvUrl },
  ].filter(Boolean);
  return (
    <>
      <Section id="contact" tone="peach">
        <Reveal className="text-center">
          <h2>{contact.title}</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">{contact.subtext}</p>
          <a href={`mailto:${settings.email}`} className="btn btn-primary btn-lg mt-8">{settings.email}</a>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {l.label} <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
      <footer className="border-t-[1.5px] border-ink bg-forest py-8 text-cream">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-2 px-6 text-sm sm:flex-row">
          <Wordmark className="!text-cream" />
          <p>{contact.signoff}</p>
          <p>© {new Date().getFullYear()} {settings.name}</p>
        </div>
      </footer>
    </>
  );
}
