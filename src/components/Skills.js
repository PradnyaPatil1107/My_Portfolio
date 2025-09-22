import React from 'react';
import { FaReact, FaJava, FaHtml5, FaCss3Alt, FaDatabase } from 'react-icons/fa';
import { SiSpringboot, SiJavascript } from 'react-icons/si';


const skills = [
{ name: 'React', icon: <FaReact size={28} color="#61DBFB"/> },
{ name: 'JavaScript', icon: <SiJavascript size={28} color="#f7df1e"/> },
{ name: 'Spring Boot', icon: <SiSpringboot size={28} color="#6DB33F"/> },
{ name: 'Java', icon: <FaJava size={28} color="#f89820"/> },
{ name: 'SQL', icon: <FaDatabase size={28} color="#00758f"/> },
{ name: 'HTML', icon: <FaHtml5 size={28} color="#e34c26"/> },
{ name: 'CSS', icon: <FaCss3Alt size={28} color="#2965f1"/> }

];


export default function Skills(){
return (
<div id="skills">
<h2>Skills</h2>
<div className="skills-grid">
{skills.map((s, i) => (
<div key={i} className="skill-card">
{s.icon}
<span>{s.name}</span>
</div>
))}
</div>
</div>
);
}