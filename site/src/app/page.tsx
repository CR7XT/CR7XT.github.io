import { Hero } from '@/components/sections/Hero';
import { Introduction } from '@/components/sections/Introduction';
import { Mindset } from '@/components/sections/Mindset';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { Engineering } from '@/components/sections/Engineering';
import { Experiments } from '@/components/sections/Experiments';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Introduction />
      <Mindset />
      <SelectedWork />
      <Engineering />
      <Experiments />
      <Contact />
    </main>
  );
}
