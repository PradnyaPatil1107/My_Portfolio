import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';


function App() {
return (
<div className="App">
<Header />
<Hero />


<section className="section alt">
<div className="container">
<Projects />
</div>
</section>


<section className="section">
<div className="container">
<Skills />
</div>
</section>


<section className="section alt2">
<div className="container">
<Resume />
</div>
</section>


<section className="section alt3">
<div className="container">
<Contact />
</div>
</section>


<Footer />
</div>
);
}


export default App;