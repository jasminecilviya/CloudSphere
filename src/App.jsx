import Nav from './components/Nav'
import Hero from './components/Hero'
import Section from './components/Section'
import CardGrid from './components/CardGrid'
import ServiceModels from './components/ServiceModels'
import Diagram from './components/Diagram'
import Quiz from './components/Quiz'
import Faq from './components/Faq'
import Footer from './components/Footer'
import * as d from './data'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Section id="fundamentals" eyebrow="Fundamentals" title="What cloud computing actually is" intro="Cloud computing means renting computing capacity such as servers, storage and databases over the internet, instead of owning and running the hardware. A request from your device reaches a provider's data centre, which runs the work and sends back the result.">
          <Diagram steps={d.flow} />
          <h3 className="sub">Five essential characteristics</h3>
          <CardGrid items={d.characteristics} />
        </Section>
        <Section id="models" eyebrow="Service models" title="IaaS, PaaS and SaaS" intro="The models differ in how much of the stack you operate yourself. Select one below to see who manages each layer.">
          <ServiceModels />
        </Section>
        <Section id="deployment" eyebrow="Deployment models" title="Where the cloud runs">
          <div className="table-wrap"><table><thead><tr><th>Model</th><th>What it is</th><th>Typical use</th><th>Trade-off</th></tr></thead>
            <tbody>{d.deployment.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map(c => <td key={c}>{c}</td>)}</tr>)}</tbody></table></div>
        </Section>
        <Section id="architecture" eyebrow="Architecture" title="From click to database" intro="A typical request passes through these layers in order.">
          <Diagram steps={d.stack} />
          <CardGrid items={d.architecture} />
          <h3 className="sub" id="storage">Storage and database options</h3>
          <div className="table-wrap"><table><thead><tr><th>Type</th><th>How it works</th><th>Good for</th><th>Examples</th></tr></thead>
            <tbody>{d.storage.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map(c => <td key={c}>{c}</td>)}</tr>)}</tbody></table></div>
          <p className="note">Backup and disaster recovery sit across all of these: replicate to another region and rehearse restores.</p>
        </Section>
        <Section id="providers" eyebrow="Providers" title="The three major platforms" intro="Service names differ, but each provider covers the same core categories.">
          <div className="grid" style={{ '--cols': 3 }}>
            {d.providers.map(p => (
              <article className="card" key={p.short}><h3>{p.name}</h3>
                <dl><dt>Main services</dt><dd>{p.services}</dd><dt>Compute</dt><dd>{p.compute}</dd><dt>Storage</dt><dd>{p.storageT}</dd><dt>Networking</dt><dd>{p.network}</dd><dt>Security</dt><dd>{p.security}</dd><dt>Common use</dt><dd>{p.use}</dd></dl></article>))}
          </div>
        </Section>
        <Section id="security" eyebrow="Security and privacy" title="Securing what you run"><CardGrid items={d.security} /></Section>
        <Section id="tradeoffs" eyebrow="Trade-offs" title="Benefits and challenges">
          <div className="two"><div><h3 className="sub">Benefits</h3><CardGrid items={d.benefits} cols={1} /></div><div><h3 className="sub">Challenges</h3><CardGrid items={d.challenges} cols={1} /></div></div>
        </Section>
        <Section id="applications" eyebrow="Applications" title="Cloud in everyday life"><CardGrid items={d.everyday} cols={4} />
          <h3 className="sub" id="trends">Emerging trends</h3><CardGrid items={d.trends} /></Section>
        <Section id="resources" eyebrow="Learn more" title="Test yourself">
          <div className="two"><Quiz /><Faq /></div>
          <h3 className="sub">Further reading</h3>
          <ul className="links-list">{d.resources.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
        </Section>
      </main>
      <Footer />
    </>
  )
}
