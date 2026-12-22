import { Mask, Reveal, Words } from '../components/Reveal';
import { ME } from '../data/me';

const R = ['I', 'II', 'III', 'IV'];
export default function Manifesto() {
  return (
    <section id="about" className="pad pt-32 md:pt-52 pb-16">
      <Reveal><p className="chapter">WHO I AM</p></Reveal>
      <Words text={ME.intro} className="font-display font-bold tracking-tight text-[clamp(2rem,5.4vw,6.8rem)] leading-[1.06] mt-8 max-w-[1700px]" />
      <div className="mt-28 md:mt-44">
        {ME.manifesto.map(([t, d], i) => (
          <div key={t} className="border-t border-line py-14 md:py-24">
            <Reveal><p className="chapter text-right">{R[i]} / IV</p></Reveal>
            <h2 className="mega text-[clamp(2.6rem,10vw,12rem)] mt-4"><Mask>{t}</Mask></h2>
            <Reveal delay={0.15} className="md:ml-auto max-w-md mt-8"><p className="text-lg md:text-xl text-mute leading-relaxed">{d}</p></Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
