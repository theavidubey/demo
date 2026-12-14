import { useEffect, useMemo, useRef, useState } from 'react';
import { AudioLines, Bell, Disc3, Heart, Home, ListMusic, Menu, Mic2, MoreHorizontal, Pause, Play, Plus, Radio, Search, Shuffle, SkipBack, SkipForward, Sparkles, Volume2, X } from 'lucide-react';
import SoundOrb from './components/SoundOrb.jsx';
import { playlists, tracks } from './data.js';

export default function App() {
  const [track, setTrack] = useState(tracks[0]);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState([2, 4]);
  const [query, setQuery] = useState('');
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(72);
  const [menu, setMenu] = useState(false);
  const [note, setNote] = useState('');
  const audio = useRef(null);
  const list = useMemo(() => tracks.filter(t => (t.title + t.artist + t.album).toLowerCase().includes(query.toLowerCase())), [query]);
  const time = n => `${Math.floor((n || 0) / 60)}:${String(Math.floor((n || 0) % 60)).padStart(2, '0')}`;

  useEffect(() => { if (!audio.current) return; audio.current.volume = volume / 100; if (playing) audio.current.play().catch(() => { setPlaying(false); setNote('Audio preview unavailable. Please try again.'); }); else audio.current.pause(); }, [playing, track, volume]);
  useEffect(() => { const el = audio.current; if (!el) return; const tick = () => setProgress(el.currentTime || 0); const meta = () => setDuration(el.duration || 0); const end = () => next(1); el.addEventListener('timeupdate', tick); el.addEventListener('loadedmetadata', meta); el.addEventListener('ended', end); return () => { el.removeEventListener('timeupdate', tick); el.removeEventListener('loadedmetadata', meta); el.removeEventListener('ended', end); }; }, [track]);
  const play = t => { if (track.id === t.id) setPlaying(v => !v); else { setTrack(t); setProgress(0); setPlaying(true); } setNote(''); };
  const next = step => { const i = tracks.findIndex(t => t.id === track.id); setTrack(tracks[(i + step + tracks.length) % tracks.length]); setProgress(0); setPlaying(true); };
  const like = id => setLiked(a => a.includes(id) ? a.filter(x => x !== id) : [...a, id]);
  const msg = s => setNote(s);

  return <div className="app">
    <audio ref={audio} src={track.audio} preload="metadata" />
    <aside className={`sidebar ${menu ? 'open' : ''}`}>
      <div className="brand"><span className="brand-icon"><AudioLines size={20}/></span><b>demo<span>music</span><i>.</i></b><button className="mobile-close" onClick={() => setMenu(false)}><X/></button></div>
      <small className="side-label">MENU</small>
      <nav>{[[Home,'Home'],[Sparkles,'Discover'],[Radio,'Radio']].map(([I,n],i)=><button key={n} className={`nav ${i===0?'selected':''}`} onClick={()=>msg(`${n} is ready to explore.`)}><I size={18}/>{n}{n==='Discover'&&<i className="dot"/>}</button>)}</nav>
      <div className="rule"/><div className="side-label row-label"><small>YOUR LIBRARY</small><Plus size={15}/></div>
      <nav>{[[Heart,'Liked songs'],[ListMusic,'Playlists'],[Disc3,'Albums'],[Mic2,'Artists']].map(([I,n])=><button key={n} className="nav" onClick={()=>msg(`${n} will appear here.`)}><I size={18}/>{n}{n==='Liked songs'&&<span className="count">{liked.length}</span>}</button>)}</nav>
      <div className="side-push"/><div className="promo"><div className="promo-icon">♫</div><b>Your sound, without limits.</b><p>Make every moment sound better.</p><button onClick={()=>msg('You are already listening in Demo Music.')}>Explore premium ↗</button></div>
      <div className="profile"><span>AD</span><div><b>Avi Dubey</b><small>Free account</small></div><MoreHorizontal size={18}/></div>
    </aside>
    {menu&&<button className="scrim" onClick={()=>setMenu(false)} aria-label="Close menu"/>}
    <main>
      <header><div className="crumb"><button className="hamb" onClick={()=>setMenu(true)}><Menu/></button><span>Discover</span><i>/</i><b>Home</b></div><div className="actions"><label className="search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search songs, artists..."/><kbd>⌘ K</kbd></label><button className="bell" onClick={()=>msg('You are all caught up.')}><Bell size={18}/><i/></button><span className="user">A</span></div></header>
      <div className="page">
        <section className="hero"><div className="hero-copy"><div className="eyebrow"><i/> YOUR DAILY DOSE OF SOUND</div><h1>Find your<br/><em>frequency.</em></h1><p>A little less ordinary. A little more you.<br/>Discover the sounds that move you.</p><div className="hero-buttons"><button className="start" onClick={()=>play(tracks[0])}><Play size={15} fill="currentColor"/> Start listening</button><button className="explore" onClick={()=>msg('Explore fresh music in your feed.')}>Explore music ↗</button></div><div className="social"><span>J</span><span>M</span><span>K</span><span>+</span><p><b>Good music.</b> Great company.</p></div></div><div className="hero-visual"><div className="glow"/><div className="orb-label">● SOUND IN MOTION</div><SoundOrb/><span className="float-note">♫ &nbsp; Now in your orbit</span><span className="float-note second">▂▅▃▇▅ &nbsp; Pure atmosphere</span><div className="visual-foot"><span>VOL. 001</span><span>∞</span><span>FEEL THE FREQUENCY</span></div></div></section>
        {note&&<div className="notice">{note}<button onClick={()=>setNote('')}><X size={15}/></button></div>}
        <section className="section"><div className="section-head"><div><small>MADE FOR YOUR MOMENT</small><h2>Pick your mood<span>.</span></h2></div><button onClick={()=>msg('Explore all your moods.')}>View all ↗</button></div><div className="moods">{playlists.map((p,i)=><button className={`mood mood-${i}`} key={p.title} onClick={()=>play(tracks[i])}><img src={p.image} alt=""/><span className="shade"/><small>{p.tag}</small><b>{p.title}</b><em>{p.subtitle}</em><i><Play size={16} fill="currentColor"/></i></button>)}</div></section>
        <section className="section radar"><div className="section-head"><div><small>THE GOOD STUFF</small><h2>On your radar<span>.</span></h2></div><button onClick={()=>msg('Showing hand-picked tracks.')}>☷ &nbsp; Filter</button></div><div className="tracks">{list.map((t,i)=><div className={`song ${track.id===t.id&&playing?'now':''}`} key={t.id}><button className="number" onClick={()=>play(t)}>{track.id===t.id&&playing?<AudioLines size={16}/>:String(i+1).padStart(2,'0')}</button><button className="cover" onClick={()=>play(t)}><img src={t.cover} alt=""/><Play size={14} fill="currentColor"/></button><button className="song-name" onClick={()=>play(t)}><b>{t.title}</b><small>{t.artist}</small></button><span className="album">{t.album}</span><button className={`heart ${liked.includes(t.id)?'liked':''}`} onClick={()=>like(t.id)}><Heart size={16} fill={liked.includes(t.id)?'currentColor':'none'}/></button><small className="length">{t.duration}</small><button className="more" onClick={()=>msg(`${t.title} by ${t.artist} is in your track list.`)}><MoreHorizontal size={18}/></button></div>)}{!list.length&&<div className="empty">No tracks found. Try another search.</div>}</div></section>
        <section className="closing"><span>✦</span><div><small>A BETTER WAY TO LISTEN</small><b>Good taste is just the beginning.</b><p>Find new favourites, save the ones you love, and let the next track surprise you.</p></div><button onClick={()=>msg('Your next favourite is one play away.')}>Find your next favourite ↗</button></section>
        <footer><span>© 2026 DEMO MUSIC</span><span>MADE FOR THE LOVE OF SOUND ♥</span><span>ALL YOURS, ALL THE TIME.</span></footer>
      </div>
    </main>
    <div className="player"><div className="now-playing"><img src={track.cover} alt=""/><div><b>{track.title}</b><small>{track.artist}</small></div><button className={`heart ${liked.includes(track.id)?'liked':''}`} onClick={()=>like(track.id)}><Heart size={16} fill={liked.includes(track.id)?'currentColor':'none'}/></button></div><div className="controls"><div><button onClick={()=>next(-1)}><SkipBack size={17} fill="currentColor"/></button><button className="play" onClick={()=>setPlaying(v=>!v)}>{playing?<Pause size={17} fill="currentColor"/>:<Play size={17} fill="currentColor"/>}</button><button onClick={()=>next(1)}><SkipForward size={17} fill="currentColor"/></button></div><label><small>{time(progress)}</small><input type="range" min="0" max={duration||1} value={Math.min(progress,duration||1)} onChange={e=>{audio.current.currentTime=Number(e.target.value);setProgress(Number(e.target.value));}}/><small>{duration?time(duration):track.duration}</small></label></div><div className="volume"><Shuffle size={15}/><Volume2 size={16}/><input type="range" min="0" max="100" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></div></div>
  </div>;
}
