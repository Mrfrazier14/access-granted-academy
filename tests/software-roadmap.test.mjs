import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { softwareRoadmap } from "../lib/software-roadmap.ts";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("six stages have unique ids, ordered numbering and portfolio milestones", () => {
  assert.equal(softwareRoadmap.length, 6);
  assert.equal(new Set(softwareRoadmap.map(stage => stage.id)).size, 6);
  for (const [index, stage] of softwareRoadmap.entries()) {
    assert.equal(stage.number, String(index + 1).padStart(2, "0"));
    assert.ok(stage.skills.length >= 3);
    assert.ok(stage.summary.length > 45);
    assert.ok(stage.outcome.length > 40);
  }
});

test("external learning resources use unique HTTPS official-provider domains, with qualification notes", () => {
  const resources = softwareRoadmap.flatMap(stage => stage.resources);
  const providers = new Set(["www.freecodecamp.org", "cs50.harvard.edu", "skills.github.com", "developer.mozilla.org", "fullstackopen.com", "learn.microsoft.com"]);
  assert.equal(resources.length, 7);
  assert.equal(new Set(resources.map(resource => resource.href)).size, resources.length);
  for (const resource of resources) {
    const url = new URL(resource.href);
    assert.equal(url.protocol, "https:");
    assert.ok(providers.has(url.hostname));
    assert.ok(resource.note.length > 45);
  }
});

test("roadmap is discoverable and preserves existing career and media entry routes", () => {
  for (const path of ["../app/page.tsx", "../app/tracks/page.tsx", "../components/Header.tsx"]) {
    const source = read(path);
    assert.ok(source.includes('href="/software-roadmap"'));
    assert.ok(source.includes('href="/professional-skills"'));
  }
  assert.ok(read("../app/page.tsx").includes("<CareerPathways />"));
  assert.ok(read("../app/page.tsx").includes("<EducationLinks />"));
  assert.ok(read("../app/tracks/page.tsx").includes("<CareerPathways />"));
});

test("roadmap has native interactive disclosures and explicit credential boundaries", () => {
  const page = read("../app/software-roadmap/page.tsx");
  assert.ok(page.includes("<details "));
  assert.ok(page.includes("<summary>"));
  assert.ok(page.includes('rel="noopener noreferrer"'));
  assert.ok(page.includes("Credential goals, not credentials earned"));
  assert.ok(page.includes("does not enroll you, issue external certificates, or change Academy learning progress"));
  assert.ok(page.includes('href="/tracks/software-engineering"'));
  assert.ok(!page.includes('"use client"'));
});

test("charcoal-orange color tokens provide at least WCAG AA normal-text contrast", () => {
  const css = read("../app/globals.css");
  const vars = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)].map(([, name, hex]) => [name, hex]));
  assert.equal(vars.bg, "#17191d");
  assert.equal(vars.accent, "#ff8a43");
  const luminance = hex => {
    const channels = hex.slice(1).match(/../g).map(v => Number.parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
  };
  const contrast = (a,b) => { const [high, low] = [luminance(a), luminance(b)].sort((x,y)=>y-x); return (high+.05)/(low+.05); };
  for (const ink of ["text","muted","accent","accent-2"]) {
    for (const surface of ["bg","bg-alt","surface","surface-2"]) {
      assert.ok(contrast(vars[ink], vars[surface]) >= 4.5, ink + " on " + surface);
    }
  }
  assert.ok(contrast(vars.accent, vars.bg) >= 4.5);
  assert.ok(css.includes(":focus-visible"));
  assert.ok(css.includes("prefers-reduced-motion"));
});
