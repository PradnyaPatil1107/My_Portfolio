import React from 'react';


export default function ProjectCard({ project }){
return (
<div className="project-card">
<h3>{project.title}</h3>
<p>{project.description}</p>
<div className="project-meta">
{project.tech.map(t => <div key={t} className="tag">{t}</div>)}
</div>
<div style={{marginTop:12}}>
<a href={project.link} target="_blank" rel="noreferrer" className="btn">View</a>
</div>
</div>
);
}