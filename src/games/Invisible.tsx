import { useEffect, useRef, useState } from 'react';
import './invisible.css';

const tarot = [
 ['El Mago','Si pudieras viajar a cualquier época de la música, ¿a qué artista te gustaría ver en vivo?','✦'],
 ['El Ermitaño','Si viajaras a una isla desierta, ¿qué tres discos llevarías?','☾'],
 ['La Estrella','¿Qué canción te gustaría que descubrieran las próximas generaciones?','★'],
 ['La Rueda de la Fortuna','¿Qué canción te transporta a otra época? Contanos cuál.','◎'],
 ['El Emperador — Música de película','El tarot te invita a viajar por la historia del cine. ¿Qué canción o banda sonora te hace recordar inmediatamente una película? Te animas a tararear un poquito y que todos adivinamos de que peli se trata?...','♛'],
 ['El Sol','¿Qué canción siempre te pone de buen humor?','☀'],
 ['La Luna','¿Qué canción elegirías para musicalizar una noche como esta?','☽'],
 ['El Carro','¿Qué canción no puede faltar en un viaje por carretera?','➶'],
 ['La Templanza','¿Qué dos artistas de estilos diferentes te gustaría escuchar juntos?','♫'],
 ['Los Enamorados','¿Cuál te parece la canción romántica más linda de todos los tiempos?','♡'],
 ['El Juicio','¿Qué canción merecería volver a sonar en todas las radios?','♬'],
 ['El Loco — Publicidad inolvidable','Hay canciones que elegimos escuchar y otras que se instalaron en nuestra memoria sin pedir permiso. ¿Recordás algún jingle de una publicidad que todavía puedas cantar? Compartilo con nosotros.','✧'],
 ['La Justicia — Versiones imposibles','Si pudieras elegir a un artista para que interprete una canción completamente ajena a su estilo musical, ¿qué combinación harías? Por ejemplo, Mercedes Sosa cantando una canción de Queen...','⚖'],
];
const wheel = [
 ['Karaoke','Elegí una canción conocida y cantá un estribillo.'],
 ['Dueto','Invitá a un voluntario o a un músico a cantar un estribillo con vos.'],
 ['A capella','Cantá unos segundos de una canción sin acompañamiento.'],
 ['Al piano','Pedile al pianista que te acompañe en una canción que conozcas.'],
 ['Vinilo sorpresa','Elegí un vinilo disponible y presentalo como un locutor de radio.'],
 ['Canción inesperada','Cantá una canción conocida como si fuera una balada romántica.'],
 ['Karaoke a dúo — Duelo musical','Elegí a un voluntario y juntos interpreten una canción a dúo. No importa tanto la afinación como la interpretación.'],
 ['Karaoke colectivo — Todos al estribillo','Elegí una canción popular, comenzá a cantarla e invitá a todo el público a sumarse en el estribillo.'],
 ['Adiviná el tema','Tarareá una canción conocida para que el público la adivine.'],
 ['Ritmo colectivo','Marcá un ritmo sencillo con palmas e invitá al público a seguirlo.'],
 ['Director musical','Elegí una canción y dirigí con gestos al público o a los músicos.'],
 ['Vinilo favorito','Elegí un disco disponible y proponé una canción para escuchar.'],
];
type Mode = 'home' | 'tarot' | 'wheel';
const pick = (n: number) => Math.floor(Math.random()*n);
export function Invisible({onExit}:{onExit:()=>void}) {
 const [mode,setMode]=useState<Mode>('home');
 const [from,setFrom]=useState('1');
 const [to,setTo]=useState('40');
 const [number,setNumber]=useState<number|null>(null);
 const [used,setUsed]=useState<number[]>([]);
 const [seen,setSeen]=useState<number[]>([]);
 const [selected,setSelected]=useState<number|null>(null);
 const [busy,setBusy]=useState(false);
 const [result,setResult]=useState<string|null>(null);
 const [rotation,setRotation]=useState(0);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current!==null) clearTimeout(timer.current)},[]);
 const low=Number(from), high=Number(to);
 const valid=from.trim()!=='' && to.trim()!=='' && Number.isSafeInteger(low) && Number.isSafeInteger(high) && low>=0 && high>=low && high-low<=9999;
 const remaining=valid?Array.from({length:high-low+1},(_,i)=>low+i).filter(n=>!used.includes(n)):[];
 const entries=mode==='tarot'?tarot:wheel;
 function navigate(next:Mode){if(busy)return;setMode(next);setSelected(null);setSeen([]);setResult(null);setRotation(0);}
 function drawNumber(){if(!remaining.length||busy)return;const n=remaining[pick(remaining.length)];setNumber(n);setUsed(v=>[...v,n]);setSelected(null);setResult(null);}
 function draw(){if(busy||number===null||selected!==null)return;
 const available=entries.map((_,i)=>i).filter(i=>!seen.includes(i));
 const pool=available.length?available:entries.map((_,i)=>i);
 const index=pool[pick(pool.length)];
 setBusy(true);setResult(null);
 if(mode==='wheel'){const target=(360-(index+.5)*360/wheel.length)%360;setRotation(v=>v+1440+(target-v%360+360)%360);}
 timer.current=setTimeout(()=>{setSelected(index);setSeen(v=>available.length?[...v,index]:[index]);setBusy(false);timer.current=null;},mode==='wheel'?2600:650);
 }
 return <div className="ri">
 <header className="ri-header"><button disabled={busy} onClick={mode==='home'?onExit:()=>navigate('home')}>← {mode==='home'?'Encuentros':'Juegos'}</button><div className="ri-brand"><img src="/reuniones-logo.svg" alt="Reuniones Invisibles"/><small>Una noche cuidadosamente improvisada</small></div><img className="ri-venue-logo" src="/perro-andaluz.svg" alt="El Perro Andaluz — Espacio Cultural"/></header>
 {mode==='home'?<main className="ri-home"><h1>Que empiece el juego</h1><div className="ri-choices"><button onClick={()=>navigate('tarot')}><span>✦</span>Tarot Musical<small>Historias, recuerdos y canciones</small></button><button onClick={()=>navigate('wheel')}><span>◎</span>Ruleta Musical<small>Desafíos para compartir</small></button></div></main>:<main className="ri-game">
 <h1>{mode==='tarot'?'Tarot Musical':'Ruleta Musical'}</h1>
 <section className="ri-draw"><div><label>Desde <input type="number" value={from} disabled={busy||used.length>0} onChange={e=>setFrom(e.target.value)}/></label><label>Hasta <input type="number" value={to} disabled={busy||used.length>0} onChange={e=>setTo(e.target.value)}/></label></div><button disabled={busy||!remaining.length||(selected!==null&&!result)} onClick={drawNumber}>Sortear participante</button><strong aria-live="polite">{number===null?'—':number}</strong><button className="ri-secondary" disabled={busy} onClick={()=>{if(window.confirm('¿Reiniciar el sorteo de participantes?')){setUsed([]);setNumber(null);setSelected(null);setResult(null);}}}>Reiniciar</button></section>
 <div className="ri-stage">
 {mode==='wheel'&&<div className="ri-wheel-wrap"><div className="ri-pointer"/><div className="ri-wheel" style={{transform:'rotate('+rotation+'deg)',background:'conic-gradient('+wheel.map((_,i)=>['#243d3c','#8b392c','#34536c','#66502b'][i%4]+' '+i*30+'deg '+(i+1)*30+'deg').join(',')+')'}}>{wheel.map(([name],i)=><span key={name} style={{transform:'rotate('+((i+.5)*30)+'deg)'}}>{i===6?'Karaoke a dúo':i===7?'Karaoke colectivo':name}</span>)}</div></div>}
 {(mode==='tarot'||selected!==null)&&<article className={'ri-card '+(busy?'ri-shuffle':'')} aria-live="polite"><div className="ri-card-ornament" aria-hidden="true">✦ ───── ✧ ───── ✦</div><div className="ri-symbol">{selected===null?'✦':mode==='tarot'?tarot[selected][2]:'♫'}</div><h2>{selected===null?'El destino musical':entries[selected][0]}</h2><p>{selected===null?'Una carta, una historia.':entries[selected][1]}</p><div className="ri-card-ornament" aria-hidden="true">✦ ───── ✧ ───── ✦</div></article>}
 </div>
 <div className="ri-actions"><button disabled={busy||number===null||selected!==null} onClick={draw}>{busy?'Eligiendo…':mode==='tarot'?'Sacar carta':'Girar ruleta'}</button>{selected!==null&&!result&&<><button onClick={()=>setResult('Desafío logrado')}>✓ Desafío logrado</button><button onClick={()=>setResult('Desafío no logrado')}>Desafío no logrado</button></>}{result&&<strong role="status">{result}</strong>}</div>
 {!valid&&<p>Ingresá un rango válido de hasta 10.000 números.</p>}{valid&&!remaining.length&&<p>Ya salieron todos los números. Reiniciá el sorteo para continuar.</p>}
 </main>}
 </div>;
}
