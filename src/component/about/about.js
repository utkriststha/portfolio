import React from "react";
import "./about.css";

function About() {
    return (
        <div id="about" className="container about">
            <h2>/ about me</h2>
            <div className="block">
                <p>
                    I'm a <strong>Software Engineer</strong> based in Sydney, passionate about building intelligent, scalable, and efficient solutions that combine cutting-edge AI technologies with practical, real-world applications.
                    Currently, I work at <a className="text_link" href="https://www.creativevirtual.com/" target="_blank" rel="noreferrer">Creative Virtual</a>, where I have gained hands-on experience in <strong>AI Engineering, Machine Learning, and Full-Stack Development</strong>, delivering solutions for multiple enterprise clients. My work includes developing <strong>AI chatbots, Agentic AI systems, RAG pipelines, LLM-powered applications, and intelligent AI recommendation engines</strong>, alongside automation systems and scalable backend services.
                    <br/>I enjoy transforming complex business challenges into practical AI-driven solutions, exploring emerging technologies, and building products that make a meaningful impact. I'm always excited to take on new challenges and push the boundaries of AI and software engineering.
                </p>
            </div>
        </div>
    );
}

export default About;
