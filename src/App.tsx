import { Header } from '@/components';
import { AboutMe, Contact, Footer, Intro, Projects, Skills } from '@/pages';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Intro />
        <AboutMe />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
