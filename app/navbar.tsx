import Image from "next/image";

export default function Navbar() {
  return (
    <header className="header">
        <a href="/">
          <Image
            src="/orrnate-logo.svg"
            alt="Orrnate Systems"
            width={220}
            height={85}
            className="logo"
          />
        </a>

        {/* <nav>
          <a href="/">Home</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav> */}
    </header>
  );
}