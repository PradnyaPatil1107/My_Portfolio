import React from 'react';
import ProjectCard from './ProjectCard';


const projects = [
{
id:1,
title: 'Food Ordering System',
description: 'Full-stack  web app using Spring Boot and React.',
tech: ['Java', 'Spring Boot', 'React', 'MySQL'],
link: 'https://github.com/PradnyaPatil1107/VyanjanVibes-FoodOrderingSystem.git'
},
{
id:2,
title: 'Sport Scheduling System',
description: 'Built using PHP, HTML, CSS, JavaScript, and XAMPP, featuring Round Robin scheduling to automate sports tournament and team match management.',
tech: ['PHP', 'HTML', 'CSS', 'JS'],
link: 'https://github.com/PradnyaPatil1107/Project_Sport-Scheduling-System.git'
}
];


export default function Projects(){
return (
<div id="projects">
<h2>Projects</h2>
<div className="projects-grid">
{projects.map(p => <ProjectCard key={p.id} project={p} />)}
</div>
</div>
);
}