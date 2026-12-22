import Head from "next/head";
import Image from "next/image";

const description =
  "Dev Kunjadia, a software engineer in San Francisco. Work, projects, and contact information.";

const work = [
  {
    name: "Palo Alto Networks",
    url: "https://www.paloaltonetworks.com/",
    detail: "Building AI agents for security and enterprise service management.",
  },
  {
    name: "Console",
    url: "https://www.console.com/",
    detail: "Automated IT ticket resolution with AI agents.",
  },
  {
    name: "Meta Superintelligence Labs",
    url: "https://ai.meta.com/",
    detail: "Built tools for the inference control plane and model deployment pipelines.",
  },
  {
    name: "Capital One",
    url: "https://www.capitalone.com/",
    detail: "Contributed to a distributed linter for card services.",
  },
  {
    name: "SkySpecs",
    url: "https://skyspecs.com/",
    detail: "Worked on wind farm analytics, large-scale data queries, and cloud infrastructure.",
  },
];

const projects = [
  {
    name: "Radiant",
    url: "https://apps.apple.com/us/app/radiant-speaking-challenges/id6751936053",
    detail: "30,000+ downloads · $100K+ ARR · App Store Top 150",
  },
  {
    name: "iMessage Fine-Tuning",
    url: "https://github.com/devk03/imessage-finetuning",
    detail: "Fine-tune Qwen on iMessage transcripts with MLX.",
  },
  {
    name: "Dhoop",
    url: "https://github.com/devk03/dhoop",
    detail: "Zhoop fork for offline analysis of WHOOP heart rate and sleep data.",
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Dev Kunjadia</title>
        <meta name="description" content={description} />
        <meta property="og:title" content="Dev Kunjadia" />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kunjadia.dev/" />
        <meta property="og:image" content="https://kunjadia.dev/dev-kunjadia.jpg" />
        <meta name="twitter:card" content="summary" />
      </Head>

      <main className="portfolio">
        <header>
          <Image src="/dev-kunjadia.jpg" alt="Dev Kunjadia" width={120} height={120} priority unoptimized />
          <div>
            <h1>Dev Kunjadia</h1>
            <p>San Francisco, California</p>
            <a href="mailto:dtkunjadia@gmail.com">dtkunjadia@gmail.com</a>
            <nav aria-label="Social profiles">
              <a href="https://github.com/devk03">GitHub</a>
              <a href="https://www.linkedin.com/in/dev-kunjadia/">LinkedIn</a>
              <a href="https://x.com/dev_kunjadia">X</a>
            </nav>
          </div>
        </header>

        <p>
          I joined Palo Alto Networks as a software engineer when it acquired Console.
          I studied computer science at the University of Michigan.
        </p>

        {[{ title: "Work", entries: work }, { title: "Projects", entries: projects }].map(({ title, entries }) => (
          <section key={title}>
            <h2>{title}</h2>
            <ul>
              {entries.map(({ name, url, detail }) => (
                <li key={name}>
                  <a href={url}>{name}</a>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
