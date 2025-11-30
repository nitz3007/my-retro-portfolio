import './App.css';
import ProfileCard from './components/ProfileCard/ProfileCard';
import RetroBackground from './components/RetroBackground/RetroBackground';

function App() {

  return (
    <>
      <RetroBackground/>
      <div className="app-container">
        <ProfileCard/>
        {/* <Navigation />
        <main>
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main> */}
      </div>
    </>
  )
}

export default App
