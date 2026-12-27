import AskFaiq from "./components/AskFaiq";
import GitHubGraph from "./components/GitHubGraph";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { About, Education, Experience, Footer, Impact, Overview, Projects, Socials, Stack, Work } from "./components/Sections";

export default function App() {
  return (
    <>
      <div className="mx-auto max-w-[820px] border-x border-line bg-paper">
        <Header />
        <main>
          <Hero />
          <Overview />
          <Socials />
          <Impact />
          <GitHubGraph />
          <About />
          <Work />
          <Projects />
          <Stack />
          <Experience />
          <Education />
        </main>
        <Footer />
      </div>
      <AskFaiq />
    </>
  );
}
