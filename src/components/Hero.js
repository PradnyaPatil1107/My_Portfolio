import React from 'react';


export default function Hero() {
return (
<section className="hero">
<div className="container">
<h2>Hello, I’m Pradnya Patil</h2>
<p>Full Stack Developer • React • Spring Boot • Java</p>
<div className="buttons">
<a href="#projects" className="btn btn-primary">See My Work</a>
<a href="/resume.pdf" className="btn btn-ghost" download>Download Resume</a>
</div>
</div>
</section>
);
}