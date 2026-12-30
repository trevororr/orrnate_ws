import Image from "next/image";

export default function Home() {
  return (
    <>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="subtitle">
              Industrial Controls & Automation
            </span>

            <h1>
              The intelligence
              <br />
              behind the machine.
            </h1>

            <p>
              Specialized systems engineering for industrial
              automation, CNC controls and machine modernization.
            </p>

            <a className="button" href="#capabilities">
              Explore our capabilities
            </a>
          </div>

          <div className="hero-image">
            <Image
              src="/cnc.jpg"
              alt="Industrial CNC machinery"
              fill
              priority
            />
          </div>
        </section>

        <section id="capabilities" className="capabilities">
          <h2>Engineering capabilities.</h2>

          <div className="service-grid">
            <article>
              <h3>CNC Controls</h3>
              <p>
                CNC diagnostics, programming, control retrofits
                and motion control systems.
              </p>
            </article>

            <article>
              <h3>Industrial Automation</h3>
              <p>
                PLC programming, HMI development and industrial
                control system integration.
              </p>
            </article>

            <article>
              <h3>Machine Modernization</h3>
              <p>
                Legacy control system upgrades, electrical
                engineering and equipment restoration.
              </p>
            </article>
          </div>
        </section>

        <section id="about" className="about">
          <h2>Proven machinery. Thoughtful engineering.</h2>

          <p>
            Orrnate Systems specializes in practical engineering
            solutions for industrial machinery and manufacturing
            control systems.
          </p>
        </section>

        <section id="contact" className="contact">
          <h2>Let’s discuss your project.</h2>
          <p>Contact information coming soon.</p>
        </section>
      </main>

      <footer>
        <span>Orrnate Systems</span>
        <span>Industrial Controls & Automation</span>
      </footer>
    </>
  );
}