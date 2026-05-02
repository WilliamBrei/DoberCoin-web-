import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import { PawPrint, Rocket, Shield, Users, MessageCircle, ExternalLink, Twitter, Flame, ArrowUpRight } from "lucide-react";
import "./styles.css";

const telegramLink = "https://t.me/+EzwYNojpKAY1MWUx";
const xLink = "https://x.com/dober_coin_";
const moonshotLink = "https://moonshot.com/5LuNFwtbCfwWxXmYNQvMAdoWAE3YksBB3DvsxVJPmoon?ref=skT5wh";

function App() {
  return (
    <main className="site">
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <nav className="nav">
        <a className="brand" href="#top">
          <span className="brand-icon"><PawPrint size={25} /></span>
          <span>
            <strong>DoberCoin</strong>
            <small>DOBER</small>
          </span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#community">Community</a>
        </div>

        <a className="button button-primary nav-button" href={moonshotLink} target="_blank" rel="noreferrer">
          Buy DOBER
        </a>
      </nav>

      <section id="top" className="hero">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <div className="pill"><Flame size={16} /> Early pack forming now</div>

          <h1>
            Loyalty.
            <br />
            Strength.
            <br />
            <span>Community.</span>
          </h1>

          <p className="lead">
            DoberCoin is a community-driven meme token inspired by Dobermans, loyalty,
            and the power of building early momentum together.
          </p>

          <div className="actions">
            <a className="button button-primary" href={moonshotLink} target="_blank" rel="noreferrer">
              Buy on Moonshot <ExternalLink size={18} />
            </a>
            <a className="button button-secondary" href={telegramLink} target="_blank" rel="noreferrer">
              Join Telegram <MessageCircle size={18} />
            </a>
          </div>

          <div className="stats">
            <div>
              <strong>Early</strong>
              <span>Stage</span>
            </div>
            <div>
              <strong>Pack</strong>
              <span>Community</span>
            </div>
            <div>
              <strong>DOBER</strong>
              <span>Ticker</span>
            </div>
          </div>

          <p className="disclaimer">
            Meme/community token. No financial advice. Crypto is risky. Always DYOR.
          </p>
        </motion.div>

        <motion.div
          className="coin-card"
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="coin">
            <div className="coin-ring">
              <PawPrint className="coin-paw" size={112} />
              <div className="coin-title">DOBER</div>
              <div className="coin-sub">THE PACK</div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="about" className="cards">
        <Feature icon={<Shield />} title="Loyalty First">
          Built around the Doberman spirit: loyal, strong, and always ready to protect the pack.
        </Feature>
        <Feature icon={<Users />} title="Community Built">
          The project grows through real people, real engagement, and consistent momentum.
        </Feature>
        <Feature icon={<Rocket />} title="Still Early">
          DoberCoin is in the early stage. The goal is to build visibility step by step.
        </Feature>
      </section>

      <section id="community" className="community">
        <div>
          <p className="eyebrow">Community</p>
          <h2>Join the pack before the noise.</h2>
          <p>
            The Telegram is where the early community gathers, shares updates, and supports the
            growth of DoberCoin. Come in early and help shape the culture from day one.
          </p>
        </div>
        <div className="community-actions">
          <a className="button button-primary" href={telegramLink} target="_blank" rel="noreferrer">
            Telegram <MessageCircle size={18} />
          </a>
          <a className="button button-secondary" href={xLink} target="_blank" rel="noreferrer">
            Follow on X <Twitter size={18} />
          </a>
          <a className="button button-secondary" href={moonshotLink} target="_blank" rel="noreferrer">
            Moonshot <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <section id="roadmap" className="roadmap">
        <p className="eyebrow">Roadmap</p>
        <h2>Built step by step.</h2>
        <div className="roadmap-grid">
          <RoadmapItem phase="Phase 1" title="Launch">
            Launch DoberCoin, build Telegram, grow the early community, and establish the pack.
          </RoadmapItem>
          <RoadmapItem phase="Phase 2" title="Visibility">
            Increase visibility on X and Reddit while keeping the community active and real.
          </RoadmapItem>
          <RoadmapItem phase="Phase 3" title="Brand">
            Website launch, stronger branding, community campaigns, and consistent updates.
          </RoadmapItem>
          <RoadmapItem phase="Phase 4" title="Scale">
            Explore partnerships, content pushes, and community-driven growth opportunities.
          </RoadmapItem>
        </div>
      </section>

      <footer>
        <span>© 2026 DoberCoin. Built by the pack.</span>
        <span>No financial advice. Always DYOR.</span>
      </footer>
    </main>
  );
}

function Feature({ icon, title, children }) {
  return (
    <motion.article
      className="feature"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{children}</p>
    </motion.article>
  );
}

function RoadmapItem({ phase, title, children }) {
  return (
    <article className="roadmap-item">
      <span>{phase}</span>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

createRoot(document.getElementById("root")).render(<App />);
