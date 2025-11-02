import React from 'react';
import ProposalHero from './components/ProposalHero';
import OurStory from './components/OurStory';
import ReasonsWhy from './components/ReasonsWhy';
import TheQuestion from './components/TheQuestion';

function App() {
  return (
    <div className="min-h-screen">
      <ProposalHero />
      <OurStory />
      <ReasonsWhy />
      <TheQuestion />
    </div>
  );
}

export default App;