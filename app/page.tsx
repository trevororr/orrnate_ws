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
              Specialized systems engineering and service for industrial
              automation, CNC controls, and machine modernization.
            </p>

          </div>

          <div className="hero-image">
            <Image
              src="/control_cab.jpg"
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
                CNC diagnostics, programming, control retrofits,
                and motion control systems.
              </p>
            </article>

            <article>
              <h3>Industrial Automation</h3>
              <p>
                PLC programming, HMI development, and industrial
                control system integration.
              </p>
            </article>

            <article>
              <h3>Machine Modernization</h3>
              <p>
                Legacy control system upgrades, electrical
                engineering, and equipment restoration.
              </p>
            </article>
          </div>
        </section>

        <section id="about" className="about">
          <div>
          <h2>All about machinery. Thoughtful engineering.</h2>
          <p>
            Orrnate Systems specializes in practical engineering
            solutions for industrial machinery and manufacturing
            control systems. Currently based out of Hillsboro, Missouri;
            our applicable fields are broad with over 3 years of heavy
            experience in CNC machinery, motor, power, robotics, and automation systems. Controls ecosystems included and not limited to:
          </p>
          <ul>
            <li>Fanuc</li>
            <li>Automation Direct</li>
            <li>CODESYS</li>
            <li>Siemens</li>
            <li>Rockwell Automation</li>
            <li>Mitsubishi</li>
          </ul>
          </div>
        </section>

        <section id="contact" className="contact">
          <div>
          <h2>Let’s discuss your project.</h2>
          <p><a href="mailto:torr@orrnatesystems.com">torr@orrnatesystems.com</a></p>
          </div>
        </section>
      </main>

      <footer>
        <span>Orrnate Systems LLC
          &copy; 2026
        </span>
      </footer>
    </>
  );
}