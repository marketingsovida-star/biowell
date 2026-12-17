import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight, BicepsFlexed, Bone, Check, Church, CircleAlert, Footprints, MapPin, Plus, ShieldCheck, Sofa, Sunrise, TrendingDown } from "lucide-react";
import { Grupo } from "@/components/embalagem";
import { Footer } from "@/components/ui";
import { asset, PRODUTO } from "@/data/produtos";
import { copy as c, FAQ } from "@/data/movere";
import { useHead } from "@/lib/head";
import "./movere.css";

const actions = [Sofa, TrendingDown, Sunrise, Footprints, Church, MapPin];
function Joint({size,strokeWidth=2}:{size:number;strokeWidth?:number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth={strokeWidth} aria-hidden>
    <path d="M6 2l3 5c-2 4 1 6 4 4 4 0 5-4 1-6l-2-3M11 22l1-4c-3-2-2-4 1-4l4-1c3 0 3 3 1 5l-1 4M6 10l-2 2 2 3"/>
  </svg>
}
const team = [Joint, Bone, BicepsFlexed];
const reasons = ["amigas", "horta", "danca", "viagem", "flores"];
const bottle = asset(PRODUTO.imagem!);
const assurance = "Entrega pra todo o Brasil · Compra segura · 7 dias de garantia";

function Action() {
  return <a className="bw-action" href="#comprar">Quero seguir em movimento <ArrowDownRight aria-hidden /></a>;
}
function Photo({name, alt = ""}: {name: string; alt?: string}) {
  return <img className="bw-photo" loading={name === "brincar" ? "eager" : "lazy"} src={asset("/photos/movimento/" + name + ".webp")} alt={alt}/>;
}
function Scene({i}: {i:number}) {
  const [marked, mark] = useState(false);
  const Icon = actions[i];
  return <button aria-pressed={marked} onClick={()=>mark(!marked)}>
    <Icon aria-hidden/><span>{c.cenas[i+1]}</span><span className="tick">{marked && <Check size={18}/>}</span>
  </button>;
}
function Bar() {
  const [show, set] = useState(false);
  useEffect(()=>{
    const hero = document.getElementById("abertura")!;
    const offer = document.getElementById("comprar")!;
    const update = () => {
      const rect = offer.getBoundingClientRect();
      set(hero.getBoundingClientRect().bottom <= 0 && (rect.top >= innerHeight || rect.bottom <= 0));
    };
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update)};
  },[]);
  return show ? <aside className="bw-bar">Bem Movere, duas cápsulas por dia<Action/></aside> : null;
}

// Preencher apenas com material autorizado pela marca e pelos participantes.
function Stories({doctor, testimonials=[]}: {
  doctor?: {photo:string; name:string; crm:string; bio:string};
  testimonials?: {src:string; alt:string; video:boolean}[];
}) {
  return <>
    {doctor && <section className="wrap duo"><img src={doctor.photo} alt={doctor.name}/><div>
      <h2>{doctor.name}</h2><p>Médico · CRM {doctor.crm}</p><p>{doctor.bio}</p>
    </div></section>}
    {!!testimonials.length && <section className="wrap"><h2>Depoimentos</h2><div className="three">
      {testimonials.map(t=>t.video ? <video key={t.src} src={t.src} controls aria-label={t.alt}/> : <img key={t.src} src={t.src} alt={t.alt}/>)}
    </div></section>}
  </>;
}

function Offers() {
  return <section id="comprar" className="paper"><div className="wrap centered">
    <h2>{c.oferta[0]}</h2><p>{c.oferta[1]}</p>
    <div className="three packages">
      {PRODUTO.opcoes.map(o=><article key={o.qtd}>
        {o.qtd === 3 && <strong className="seal">90 dias de cuidado</strong>}
        <div className="jars"><Grupo qtd={o.qtd} mini/></div>
        <h3>{o.label}</h3><p>{30*o.qtd} dias</p>
        {o.parcela && <strong className="amount">12x de R$ {o.parcela}</strong>}
        {o.preco && <p>{o.parcela && "ou "}R$ {o.preco} à vista</p>}
        {o.link && o.preco ? <a className="bw-action" href={o.link}>Quero {o.label}<ArrowRight/></a> :
          <Link className="bw-action" to="/sac" aria-label={"Quero ser avisado sobre " + o.label}>Quero ser avisado<ArrowRight/></Link>}
      </article>)}
    </div>
    Compra segura · Entrega pra todo o Brasil · 7 dias de garantia
  </div></section>;
}

export function MovimentoPage() {
  useHead({title:"Biowell | Bem Movere: cuidado diário para seguir em movimento", description:c.inicio[2], path:"/movimento/", noindex:true});
  return <div className="bw">
    <div className="strip">{assurance}</div>
    <header><a href="#abertura"><img src={asset("/brand/logo.svg")} alt="Biowell"/></a><Action/></header>
    <main>
      <section id="abertura" className="duo wrap">
        <div><div className="label">{c.inicio[0]}</div>
          <h1>{c.inicio[1].split(". ")[0]}. <em>{c.inicio[1].split(". ")[1]}</em></h1>
          <p>{c.inicio[2]}</p><Action/><p className="note">{c.inicio[3]}</p>
        </div>
        <figure>
          <picture>
            <source media="(max-width: 760px)" srcSet={asset("/photos/movimento/brincar-celular.webp")}/>
            <Photo name="brincar" alt="Avó e neto brincando com blocos no tapete da sala, com o Bem Movere na mesa ao lado"/>
          </picture>
        </figure>
      </section>
      <section className="paper"><div className="wrap centered">
        <h2>{c.cenas[0]}</h2>
        <div className="three scenes">{actions.map((_,i)=><Scene key={i} i={i}/>)}</div>
        <p>{c.cenas[7]}</p>
      </div></section>
      <section className="wrap duo">
        <Photo name="varanda" alt="Mulher na varanda observando a família"/>
        <div><h2>{c.rotina[0]}</h2>{c.rotina.slice(1,4).map(t=><p key={t}>{t}</p>)}<blockquote>{c.rotina[4]}</blockquote></div>
      </section>
      <section className="paper"><div className="wrap duo">
        <div><h2>{c.mae[0]}</h2><p>{c.mae[1]}</p><p>{c.mae[2]}</p><Action/></div>
        <Photo name="mae" alt="Mãe e filha caminhando de braço dado"/>
      </div></section>
      <section className="wrap centered"><h2>{c.motivos[0]}</h2>
        <div className="moments">{reasons.map((name,i)=><figure key={name}><Photo name={name}/><figcaption>{c.motivos[i+1]}</figcaption></figure>)}</div>
        <p>{c.motivos[6]}</p><Action/>
      </section>
      <section id="beneficios" className="paper"><div className="wrap centered">
        <h2>{c.equipe[0]}</h2><p>{c.equipe[1]}</p><p>{c.equipe[2]}</p>
        <div className="three team">{team.map((Icon,i)=><div key={i}><Icon size={54} strokeWidth={1.4}/>{c.equipe[i+3]}</div>)}</div>
        <p>{c.equipe[6]}</p>
      </div></section>
      <section className="wrap duo"><div><h2>{c.comparacao[0]}</h2><p>{c.comparacao[1]}</p><p>{c.comparacao[2]}</p></div>
        <div className="compare"><div>Só<br/>colágeno</div><img src={bottle} alt="Bem Movere"/><div>{team.map((Icon,i)=><Icon key={i} size={32}/>)}</div></div>
      </section>
      <section id="produto"><div className="wrap"><div className="label">{c.produto[0]}</div><h2>{c.produto[1]}</h2>
        <p>{c.produto[2]}</p><p>{c.produto[3]}</p><Action/>
      </div></section>
      <section className="wrap centered"><h2>{c.ativos[0]}</h2>
        <div className="inside">{["Articulações","Ossos","Músculos","E tem mais"].map((title,i)=><article key={title}>
          <div className="crop"><Photo name="naturais"/></div><div><h3>{title}</h3>
          <p>{c.ativos[i+1].split(/(colágeno tipo II não desnaturado|vitamina [CKD][23]?|magnésio|ácido hialurônico|curcumina|MSM)/g).map((v,j)=>j%2?<b key={j}>{v}</b>:v)}</p></div>
        </article>)}</div>
        <details><summary>Ver a tabela completa<Plus/></summary>
          <table><caption>{PRODUTO.composicaoTitulo}</caption><tbody>{PRODUTO.composicao.map(a=><tr key={a.nome}><th scope="row">{a.nome}</th><td>{a.qtd}</td></tr>)}</tbody></table>
        </details>
      </section>
      <section className="paper"><div className="wrap centered"><h2>{c.uso[0]}</h2>
        <ol className="three steps">{["cafe","agua","saida"].map((name,i)=><li key={name}>
          <figure><Photo name={name} alt={i === 0 ? "Bem Movere e um copo de água na mesa do café" : ""}/></figure>
          <div><b>0{i+1}</b>{c.uso[i+1]}</div>
        </li>)}</ol><p>{c.uso[4]}</p>
      </div></section>
      <section className="wrap"><div className="who">{[0,5].map(j=><div key={j}><h2>{c.publico[j]}</h2>
        <ul>{c.publico.slice(j+1,j?8:5).map(t=><li key={t}>{j?<CircleAlert/>:<Check/>}{t}</li>)}</ul></div>)}</div>
        <p className="caution">{c.publico[8]}</p>
      </section>
      <Stories/><Offers/>
      <section className="wrap centered guarantee"><ShieldCheck size={56}/><h2>{c.garantia[0]}</h2><p>{c.garantia[1]}</p>
        <Link to="/sac">Falar com o atendimento</Link>
      </section>
      <section className="paper" id="duvidas"><div className="wrap centered"><h2>Perguntas frequentes</h2>
        {FAQ.map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}
      </div></section>
      <section className="wrap duo"><Photo name="parque" alt="Avó e neto de mãos dadas no parque"/>
        <div><h2>{c.final[0]}</h2><p>{c.final[1]}</p><Action/></div>
      </section>
    </main><Footer aviso="Este produto não é um medicamento. Não exceder a recomendação diária de consumo indicada na embalagem. Mantenha fora do alcance de crianças."/><Bar/>
  </div>;
}
