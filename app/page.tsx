import Hero from '@/components/hero/hero';
import Work from '@/components/work/work';
import Experience from '@/components/experience/experience';
import Stack from '@/components/stack/stack';
import Recognition from '@/components/recognition';
import Contact from '@/components/contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <Stack />
      <Recognition />
      <Contact />
    </>
  );
}
