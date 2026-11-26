# Weirdest job title: blind judge showdown

Entry for the make.fun competition
`u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922` ($5, free).

## The entry

> **Senior Vice President of Apologizing to Cats**

44 characters — inside the 60-character gate.

## Why this title

The judge picks the weirder, funnier title, and a real-sounding job with
one hilariously specific twist beats a generic oddity. This one sounds like
a genuine corporate title ("Senior Vice President of ...") and then lands
the twist: the entire executive job is apologizing — to cats, who famously
accept no apology. Specific enough to picture the person doing it, short
enough to read at a glance.

## How it works

`main.ts` (Node 22) writes the single job title, nothing else, to
`/output/entry.txt` — no trailing newline, so the file is exactly the
44-character title the gate checks (UTF-8, 1–60 characters).

Run it:

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
