import SmoothScroll from '@/components/SmoothScroll';
// import Intro from '@/components/Intro'; // Retiré pour éviter le faux écran de chargement de 3,5 s
import Hero from '@/components/Hero';
import Portal from '@/components/Portal';
import Work from '@/components/Work';
import Interests from '@/components/Interests';
// import FilmStrip from '@/components/FilmStrip'; // Masqué momentanément en attendant les vrais tirages photo (voir src/content/photos.ts)
import Contact from '@/components/Contact';
// import LoopEnd from '@/components/LoopEnd'; // Retiré pour éviter la téléportation en haut de page en bas du footer
import PlayerProvider from '@/components/player/PlayerProvider';
import Playlist from '@/components/player/Playlist';
import NowPlaying from '@/components/player/NowPlaying';

export default function Home() {
  return (
    <PlayerProvider>
      <SmoothScroll>
        <main>
          <Hero />
          <Portal />
          <Work />
          <Interests />
          {/* Section Photos masquée momentanément — en attente des vrais tirages (voir src/content/photos.ts) */}
          {/* <FilmStrip /> */}
          <Playlist />
          <Contact />
        </main>
        <NowPlaying />
      </SmoothScroll>
    </PlayerProvider>
  );
}
