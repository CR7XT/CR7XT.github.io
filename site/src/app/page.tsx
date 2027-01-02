import { Hero } from '@/components/sections/Hero';
import { Introduction } from '@/components/sections/Introduction';
import { Mindset } from '@/components/sections/Mindset';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { Plain } from '@/components/sections/Plain';
import { Demos } from '@/components/sections/Demos';
import { Engineering } from '@/components/sections/Engineering';
import { Experiments } from '@/components/sections/Experiments';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Plain />
      <Introduction />
      <Mindset />
      <SelectedWork />
      <Demos />
      <Engineering />
      <Experiments />
      <Contact />
    </main>
  );
}
