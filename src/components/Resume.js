import React from 'react';


export default function Resume(){
return (
<div id="resume">
<h2>Resume</h2>
<div className="contact-card">
<p>Download my resume to see experience, education and projects.</p>
<a href="/resume.pdf" download className="btn btn-primary">Download Resume (PDF)</a>
</div>
</div>
);
}