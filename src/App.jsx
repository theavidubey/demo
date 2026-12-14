import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AudioLines, Bell, Disc3, Heart, Home, ListMusic, Menu, Mic2,
  MoreHorizontal, Pause, Play, Plus, Radio, Search, Shuffle,
  SkipBack, SkipForward, Sparkles, Volume2, X
} from 'lucide-react';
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const audioRef = useRef(null);

  const filteredTracks = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return tracks;
    return tracks.filter((item) =>
      (item.title + ' ' + item.artist + ' ' + item.album).toLowerCase().includes(term)
    );
  }, [query]);

  const formatTime = (seconds) => {
    const safeSeconds = Number.isFinite(seconds) ? seconds : 0;
    return Math.floor(safeSeconds / 60) + ':' + String(Math.floor(safeSeconds % 60)).padStart(2, '0');
  };

  const showNotice = (message) => setNotice(message);

  const nextTrack = (direction) => {
    const currentIndex = tracks.findIndex((item) => item.id === track.id);
    const nextIndex = (currentIndex + direction + tracks.length) % tracks.length;
    setTrack(tracks[nextIndex]);
    setProgress(0);
    setPlaying(true);
  };

  const selectTrack = (item) => {
    if (item.id === track.id) {
      setPlaying((current) => !current);
    } else {
      setTrack(item);
      setProgress(0);
      setPlaying(true);
    }
    setNotice('');
  };

  const toggleLike = (id) => {
    setLiked((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume / 100;
    if (playing) {
      audio.play().catch(() => {
        setPlaying(false);
        setNotice('This sample could not be played. Try another track.');
      });
    } else {
      audio.pause();
    }
  }, [playing, track, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const updateProgress = () => setProgress(audio.currentTime || 0);
    const updateDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const handleEnded = () => nextTrack(1);

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [track]);

  return (
    <div className="app">
      <audio ref={audioRef} src={track.audio} preload="metadata" />

      <aside className={'sidebar ' + (menuOpen ? 'open' : '')}>
        <div className="brand">
          <span className="brand-icon"><AudioLines size={20} /></span>
          <b>demo<span>music</span><i>.</i></b>
          <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
        </div>
        <small className="side-label">MENU</small>
        <nav>
          {[[Home, 'Home'], [Sparkles, 'Discover'], [Radio, 'Radio']].map(([Icon, label], index) => (
            <button key={label} className={'nav ' + (index === 0 ? 'selected' : '')} onClick={() => showNotice(label + ' is ready to explore.')}>
              <Icon size={18} />{label}{label === 'Discover' && <i className="dot" />}
            </button>
          ))}
        </nav>
        <div className="rule" />
        <div className="side-label row-label"><small>YOUR LIBRARY</small><Plus size={15} /></div>
        <nav>
          {[[Heart, 'Liked songs'], [ListMusic, 'Playlists'], [Disc3, 'Albums'], [Mic2, 'Artists']].map(([Icon, label]) => (
            <button key={label} className="nav" onClick={() => showNotice(label + ' will appear here.')}>
              <Icon size={18} />{label}{label === 'Liked songs' && <span className="count">{liked.length}</span>}
            </button>
          ))}
        </nav>
        <div className="side-push" />
        <div className="promo">
          <div className="promo-icon">♫</div>
          <b>Your sound, without limits.</b>
          <p>Make every moment sound better.</p>
          <button onClick={() => showNotice('You are already listening in Demo Music.')}>Explore premium ↗</button>
        </div>
        <div className="profile">
          <span>AD</span>
          <div><b>Avi Dubey</b><small>Free account</small></div>
          <MoreHorizontal size={18} />
        </div>
      </aside>

      {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}

      <main>
        <header>
          <div className="crumb">
            <button className="hamb" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></button>
            <span>Discover</span><i>/</i><b>Home</b>
          </div>
          <div className="actions">
            <label className="search">
              <Search size={16} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search songs, artists..." />
              <kbd>⌘ K</kbd>
            </label>
            <button className="bell" onClick={() => showNotice('You are all caught up.')} aria-label="Notifications"><Bell size={18} /><i /></button>
            <span className="user">A</span>
          </div>
        </header>

        <div className="page">
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><i /> YOUR DAILY DOSE OF SOUND</div>
              <h1>Find your<br /><em>frequency.</em></h1>
              <p>A little less ordinary. A little more you.<br />Discover the sounds that move you.</p>
              <div className="hero-buttons">
                <button className="start" onClick={() => selectTrack(tracks[0])}><Play size={15} fill="currentColor" /> Start listening</button>
                <button className="explore" onClick={() => showNotice('Explore fresh music in your feed.')}>Explore music ↗</button>
              </div>
              <div className="social"><span>J</span><span>M</span><span>K</span><span>+</span><p><b>Good music.</b> Great company.</p></div>
            </div>
            <div className="hero-visual">
              <div className="glow" />
              <div className="orb-label">● SOUND IN MOTION</div>
              <SoundOrb />
              <span className="float-note">♫ &nbsp; Now in your orbit</span>
              <span className="float-note second">▂▅▃▇▅ &nbsp; Pure atmosphere</span>
              <div className="visual-foot"><span>VOL. 001</span><span>∞</span><span>FEEL THE FREQUENCY</span></div>
            </div>
          </section>

          {notice && <div className="notice">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}

          <section className="section">
            <div className="section-head">
              <div><small>MADE FOR YOUR MOMENT</small><h2>Pick your mood<span>.</span></h2></div>
              <button onClick={() => showNotice('Explore all your moods.')}>View all ↗</button>
            </div>
            <div className="moods">
              {playlists.map((playlist, index) => (
                <button className={'mood mood-' + index} key={playlist.title} onClick={() => selectTrack(tracks[index % tracks.length])}>
                  <img src={playlist.image} alt="" />
                  <span className="shade" />
                  <small>{playlist.tag}</small><b>{playlist.title}</b><em>{playlist.subtitle}</em>
                  <i><Play size={16} fill="currentColor" /></i>
                </button>
              ))}
            </div>
          </section>

          <section className="section radar">
            <div className="section-head">
              <div><small>THE GOOD STUFF</small><h2>On your radar<span>.</span></h2></div>
              <button onClick={() => showNotice('Showing hand-picked tracks.')}>☷ &nbsp; Filter</button>
            </div>
            <div className="tracks">
              {filteredTracks.map((item, index) => (
                <div className={'song ' + (track.id === item.id && playing ? 'now' : '')} key={item.id}>
                  <button className="number" onClick={() => selectTrack(item)}>
                    {track.id === item.id && playing ? <AudioLines size={16} /> : String(index + 1).padStart(2, '0')}
                  </button>
                  <button className="cover" onClick={() => selectTrack(item)}><img src={item.cover} alt="" /><Play size={14} fill="currentColor" /></button>
                  <button className="song-name" onClick={() => selectTrack(item)}><b>{item.title}</b><small>{item.artist}</small></button>
                  <span className="album">{item.album}</span>
                  <button className={'heart ' + (liked.includes(item.id) ? 'liked' : '')} onClick={() => toggleLike(item.id)} aria-label="Like track"><Heart size={16} fill={liked.includes(item.id) ? 'currentColor' : 'none'} /></button>
                  <small className="length">{item.duration}</small>
                  <button className="more" onClick={() => showNotice(item.title + ' by ' + item.artist + ' is in your track list.')} aria-label="More options"><MoreHorizontal size={18} /></button>
                </div>
              ))}
              {filteredTracks.length === 0 && <div className="empty">No tracks found. Try another search.</div>}
            </div>
          </section>

          <section className="closing">
            <span>✦</span>
            <div><small>A BETTER WAY TO LISTEN</small><b>Good taste is just the beginning.</b><p>Find new favourites, save the ones you love, and let the next track surprise you.</p></div>
            <button onClick={() => showNotice('Your next favourite is one play away.')}>Find your next favourite ↗</button>
          </section>

          <footer><span>© 2026 DEMO MUSIC</span><span>MADE FOR THE LOVE OF SOUND ♥</span><span>ALL YOURS, ALL THE TIME.</span></footer>
        </div>
      </main>

      <div className="player">
        <div className="now-playing">
          <img src={track.cover} alt="" />
          <div><b>{track.title}</b><small>{track.artist}</small></div>
          <button className={'heart ' + (liked.includes(track.id) ? 'liked' : '')} onClick={() => toggleLike(track.id)} aria-label="Like current track">
            <Heart size={16} fill={liked.includes(track.id) ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="controls">
          <div>
            <button onClick={() => nextTrack(-1)} aria-label="Previous track"><SkipBack size={17} fill="currentColor" /></button>
            <button className="play" onClick={() => setPlaying((current) => !current)} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
            </button>
            <button onClick={() => nextTrack(1)} aria-label="Next track"><SkipForward size={17} fill="currentColor" /></button>
          </div>
          <label>
            <small>{formatTime(progress)}</small>
            <input type="range" min="0" max={duration || 1} value={Math.min(progress, duration || 1)} onChange={(event) => {
              const value = Number(event.target.value);
              if (audioRef.current) audioRef.current.currentTime = value;
              setProgress(value);
            }} />
            <small>{duration ? formatTime(duration) : track.duration}</small>
          </label>
        </div>
        <div className="volume"><Shuffle size={15} /><Volume2 size={16} /><input type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} /></div>
      </div>
    </div>
  );
}
