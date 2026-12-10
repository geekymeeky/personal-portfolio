import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Work } from './sections/Work';
import { Experience } from './sections/Experience';
import { Credentials } from './sections/Credentials';
import { Contact } from './sections/Contact';

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
