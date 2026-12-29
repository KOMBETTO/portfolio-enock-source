import {useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {FaHouse,FaBriefcase,FaLightbulb,FaPlus,FaEnvelope,FaWhatsapp,FaGithub,FaLinkedin,FaLocationDot} from 'react-icons/fa6'
import photo from './photo.jpg'
import './style.css'

const formation=[
 ['Master 2 Génie Logiciel et Intégration d’Applications','Université de Parakou','Depuis sept. 2026'],
 ['Master 1 Génie Logiciel et Intégration d’Applications','Université de Parakou','Sept. 2025 à juil. 2026','Major de promotion, moyenne de 14,90/20.'],
 ['Licence professionnelle en Informatique de Gestion','IUT, Université de Parakou','Sept. 2022 à août 2025','Mention Bien, bourse d’excellence du Gouvernement béninois. Mémoire UP-Emploi : 16,80/20.'],
 ['Baccalauréat scientifique, série D','','','Mention Bien (14,83/20).']]
const experiences=[
 ['Stagiaire','BloLab Parakou','Depuis nov. 2026','Développement d’applications, formations, installation de logiciels, dépannage, électronique et impression 3D.'],
 ['Stage professionnel','Finanex, Parakou','Mars à oct. 2026','Applications et API (Laravel, React.js), tests avant livraison, guides d’utilisation.'],
 ['Stage de recherche et développement','SPTIC, Université de Parakou','Mai à août 2025','Tests, maintenance, documentation technique et développement web.'],
 ['Freelance','ComeUp','Depuis 2024','Développement web pour des clients : suivi des commandes et livraison dans les délais.']]
const skills={
 'Développement':['PHP','Laravel','API REST','JavaScript','React.js','Python'],
 'Données':['MySQL','SQL','PL/SQL','Modélisation'],
 'Systèmes et réseaux':['Linux','Windows','Notions de réseaux','Diagnostic de routeur','Microsoft 365'],
 'Support et maintenance':['Installation','Sauvegardes','Dépannage','Antivirus','Tests','Documentation'],
 'Gestion de projet':['Agile','Scrum','Kanban','UML','Analyse des besoins'],
 'Outils et matériel':['Git / GitHub','Odoo','Électronique','Impression 3D']}
const projects=[
 ['EventGo','https://event-go.org','Billetterie en ligne avec paiement FadaPay, suivi des transactions et contrôle d’accès par QR code.'],
 ['ACAD-BÉNIN','https://acad-benin.org','Site institutionnel avec gestion des contenus et accès à la plateforme SISAN.'],
 ['Shopifia','https://shopifia.netlify.app','Interface de boutique en ligne réalisée en JavaScript, pour pratiquer la manipulation du DOM.'],
 ['ZémiGo','','Contribution à une plateforme de commande et livraison de produits locaux (Laravel, React.js), sous la direction du Dr Didier ANAGO.']]
const tabs=[['accueil','Accueil',FaHouse],['parcours','Parcours',FaBriefcase],['expertise','Expertise',FaLightbulb],['plus','Plus',FaPlus]]
const get=()=>tabs.some(t=>t[0]===location.hash.slice(1))?location.hash.slice(1):'accueil'
const Link=({href,children,...p})=><a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>

function Timeline({items}){return <ol>{items.map(([t,o,d,x])=><li key={t}><h3>{t}</h3>{o&&<p className="org">{o}</p>}{d&&<p className="date">{d}</p>}{x&&<p>{x}</p>}</li>)}</ol>}

function App(){
 const [tab,setTab]=useState(get),[sub,setSub]=useState(0)
 useEffect(()=>{const f=()=>{setTab(get());scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 return <>
 <header><img src={photo} alt="Enock KOMBETTO"/><h1>Enock KOMBETTO</h1><p>Ingénieur logiciel</p></header>
 {tab==='parcours'&&<div className="sub">{['Formation','Expériences'].map((s,i)=><button key={s} aria-pressed={sub===i} onClick={()=>setSub(i)}>{s}</button>)}</div>}
 <main>
 {tab==='accueil'&&<><h2>Bienvenue</h2>
  <p>Je suis Enock KOMBETTO, Ingénieur logiciel. Je conçois des applications avec Laravel et React, de la base de données à l’interface.</p>
  <p>J’attache de l’importance à la fiabilité : tester avant de livrer, documenter, et rester capable de dépanner ce qui tourne.</p>
  <ul className="contact"><li><FaLocationDot/>Parakou, Bénin</li>
  <li><FaEnvelope/><a href="mailto:kombettoenock8@gmail.com">kombettoenock8@gmail.com</a></li>
  <li><FaWhatsapp/><Link href="https://wa.me/2290164061535">+229 01 64 06 15 35</Link></li></ul>
  <div className="social"><Link href="https://github.com/KOMBETTO" aria-label="GitHub"><FaGithub/></Link><Link href="https://linkedin.com/in/enock-kombetto-73b277259" aria-label="LinkedIn"><FaLinkedin/></Link></div></>}
 {tab==='parcours'&&<><h2>{sub?'Expériences':'Formation'}</h2><Timeline items={sub?experiences:formation}/></>}
 {tab==='expertise'&&<><h2>Expertise</h2>{Object.entries(skills).map(([k,v])=><section key={k}><h3>{k}</h3><ul className="tags">{v.map(s=><li key={s}>{s}</li>)}</ul></section>)}</>}
 {tab==='plus'&&<><h2>Projets</h2>{projects.map(([n,u,d])=><section key={n}><h3>{u?<Link href={u}>{n}</Link>:n}</h3><p>{d}</p></section>)}
  <h2>Certificats</h2><p>Gestion de projet Agile (HP LIFE, déc. 2026), Introduction au machine learning (OpenClassrooms), anglais à l’American Corner.</p>
  <h2>Langues</h2><p>Français courant, anglais B2, m’bèlimè (langue maternelle).</p>
  <h2>Engagement</h2><p>Président de l’association des élèves et étudiants de Cobly (2024–2025), responsable de filière en L2.</p></>}
 </main>
 <nav>{tabs.map(([id,l,I])=><a key={id} href={'#'+id} aria-current={tab===id?'page':undefined}><I/>{l}</a>)}</nav>
 </>}
createRoot(document.getElementById('root')).render(<App/>)
