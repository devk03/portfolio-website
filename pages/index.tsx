import Head from "next/head";
import Image from "next/image";

const description =
  "Dev Kunjadia, a software engineer in San Francisco. Work, projects, and contact information.";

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
        <h1>Dev Kunjadia</h1>
        <Image src="/dev-kunjadia.jpg" alt="Dev Kunjadia" width={160} height={160} priority unoptimized />

        <h2>Contact</h2>
        <p>
          San Francisco, California<br />
          Email: <a href="mailto:dtkunjadia@gmail.com">dtkunjadia@gmail.com</a><br />
          <a href="https://github.com/devk03">GitHub</a><br />
          <a href="https://www.linkedin.com/in/dev-kunjadia/">LinkedIn</a><br />
          <a href="https://x.com/dev_kunjadia">X</a>
        </p>

        <h2>About</h2>
        <p>
          I’m a software engineer at Palo Alto Networks, which I joined when it acquired Console.
          I studied computer science at the University of Michigan. Outside of work, I build apps
          and spend time running, trying new restaurants, and taking care of my houseplants.
        </p>

        <h2>Work</h2>
        <ul>
          <li>
            <p>
              <strong><a href="https://www.paloaltonetworks.com/">Palo Alto Networks</a></strong><br />
              Directly tackling a 150B+ legacy industry.
            </p>
          </li>
          <li>
            <p>
              <strong><a href="https://www.console.com/">Console</a></strong><br />
              Built software that helps IT teams resolve employee requests with AI.
            </p>
          </li>
          <li>
            <p>
              <strong><a href="https://ai.meta.com/">Meta Superintelligence Labs</a></strong><br />
              Worked on the inference control plane, model deployment pipeline, and tools researchers used to run models.
            </p>
          </li>
          <li>
            <p>
              <strong>Milieu</strong><br />
              Built the algorithm that matched customers with skincare serums and integrated payments and shipping.
            </p>
          </li>
          <li>
            <p>
              <strong><a href="https://www.capitalone.com/">Capital One</a></strong><br />
              Worked on a distributed linter that checked code across the credit card engineering team.
            </p>
          </li>
        </ul>

        <h2>Projects</h2>
        <ul>
          <li><a href="https://loshi.vercel.app/">Loshii</a> helps creators manage their client relationships.</li>
          <li><a href="https://apps.apple.com/us/app/radiant-speaking-challenges/id6751936053">Radiant</a> lets you practice a speech, replay your recording, and get feedback.</li>
          <li><a href="https://github.com/devk03/SF-Monsters">SF Mini Monsters</a> is a game about catching creatures in San Francisco neighborhoods.</li>
          <li><a href="https://github.com/devk03/dhoop">Dhoop</a> is my fork of Zhoop for comparing sleep and heart rate data from a WHOOP strap offline.</li>
          <li><a href="https://github.com/devk03/careledger">adeno</a> organizes a family’s medical records and notes into a timeline for caregivers.</li>
        </ul>
      </main>
    </>
  );
}
