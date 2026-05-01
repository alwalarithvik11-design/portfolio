import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <header className="hero">
        <div className="hero-content">
          <div className="profile-section">
            <div className="profile-img-container">
              <div className="profile-img">
                <span className="profile-initials">RA</span>
              </div>
            </div>
            <div className="hero-text">
              <h1 className="name">Alwala Rithvik Naidu</h1>
              <p className="title">Computer Science Student</p>
              <p className="tagline">B.Tech CSE @ Mahindra University | Problem Solver | Tech Enthusiast</p>
            </div>
          </div>
        </div>
      </header>

      <section className="section about-section">
        <h2 className="section-title">About Me</h2>
        <div className="section-content">
          <p>
            I am a passionate Computer Science undergraduate at Mahindra University with a strong
            interest in software development, problem-solving, and leveraging technology for real-world impact.
            My journey in tech is driven by curiosity and a desire to build solutions that matter.
          </p>
        </div>
      </section>

      <section className="section research-section">
        <h2 className="section-title">Research Interests</h2>
        <div className="section-content">
          <ul className="interest-list">
            <li>Artificial Intelligence & Machine Learning</li>
            <li>Robotics & Embedded Systems</li>
            <li>Data Structures & Algorithms</li>
            <li>Database Management Systems</li>
            <li>Full-Stack Development</li>
          </ul>
        </div>
      </section>

      <section className="section details-section">
        <h2 className="section-title">Personal Details</h2>
        <div className="section-content">
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Name:</span>
              <span className="detail-value">Alwala Rithvik Naidu</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Room No:</span>
              <span className="detail-value">124, Block-Phase 2</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Address:</span>
              <span className="detail-value">
                Mahindra University, Bahadurpally, Hyderabad, Telangana - 500043, India
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone:</span>
              <span className="detail-value">+91 7386606269</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">College Email:</span>
              <a href="mailto:se23ucse016@mahindrauniversity.edu.in" className="detail-value email-link">
                se23ucse016@mahindrauniversity.edu.in
              </a>
            </div>
            <div className="detail-item">
              <span className="detail-label">Personal Email:</span>
              <a href="mailto:alwala.rithvik11@gmail.com" className="detail-value email-link">
                alwala.rithvik11@gmail.com
              </a>
            </div>
            <div className="detail-item">
              <span className="detail-label">LinkedIn:</span>
              <a href="https://www.linkedin.com/in/alwala-rithvik" target="_blank" rel="noopener noreferrer" className="detail-value email-link">
                Alwala-rithvik
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section education-section">
        <h2 className="section-title">Education</h2>
        <div className="section-content">
          <div className="education-item">
            <div className="education-header">
              <h3>Bachelor of Technology (Computer Science)</h3>
              <span className="education-year">Aug 2023 – Present</span>
            </div>
            <p className="education-institute">Mahindra University</p>
            <p className="education-details">
              Relevant Coursework: Data Structures and Algorithms, Object-Oriented Programming,
              Database Management systems
            </p>
            <p className="education-cgpa">CGPA: 5.7/10 (till 3rd semester)</p>
          </div>
          <div className="education-item">
            <div className="education-header">
              <h3>Intermediate (TGBIE)</h3>
              <span className="education-year">June 2021 - May 2023</span>
            </div>
            <p className="education-institute">Narayana Junior College, Nallakunta</p>
            <p className="education-percentage">Percentage: 94.5%</p>
          </div>
          <div className="education-item">
            <div className="education-header">
              <h3>SSC (10th Grade)</h3>
              <span className="education-year">May 2020 - June 2021</span>
            </div>
            <p className="education-institute">Narayana School, Nalgonda</p>
            <p className="education-cgpa">CGPA: 10/10</p>
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <h2 className="section-title">Skills</h2>
        <div className="section-content">
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Programming Languages</h3>
              <div className="skill-tags">
                <span className="skill-tag">C</span>
                <span className="skill-tag">Java</span>
                <span className="skill-tag">MATLAB</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Concepts</h3>
              <div className="skill-tags">
                <span className="skill-tag">Data Structures & Algorithms</span>
                <span className="skill-tag">OOP</span>
                <span className="skill-tag">Database Management</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Data & Analysis</h3>
              <div className="skill-tags">
                <span className="skill-tag">SQL</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Soft Skills</h3>
              <div className="skill-tags">
                <span className="skill-tag">Leadership</span>
                <span className="skill-tag">Communication</span>
                <span className="skill-tag">Collaboration</span>
                <span className="skill-tag">Public Speaking</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section interests-section">
        <h2 className="section-title">Interests & Activities</h2>
        <div className="section-content">
          <div className="interests-grid">
            <div className="interest-category">
              <h3>Sports</h3>
              <div className="skill-tags">
                <span className="skill-tag">Basketball</span>
                <span className="skill-tag">Swimming</span>
                <span className="skill-tag">Snooker</span>
              </div>
            </div>
            <div className="interest-category">
              <h3>Interests</h3>
              <div className="skill-tags">
                <span className="skill-tag">Problem Solving</span>
                <span className="skill-tag">Travelling</span>
                <span className="skill-tag">Creative Tech Ideas</span>
              </div>
            </div>
            <div className="interest-category">
              <h3>Social Service</h3>
              <p className="social-desc">
                Actively involved in community initiatives and committed to leveraging technology
                for social good, accessibility, sustainability, and inclusive student engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section internship-section">
        <h2 className="section-title">Internship / Training</h2>
        <div className="section-content">
          <div className="internship-item">
            <div className="internship-header">
              <h3>Advanced Transdisciplinary Immersion Program</h3>
              <span className="internship-year">Jan 2026</span>
            </div>
            <p className="internship-org">Hiroshima University, Japan</p>
            <p className="internship-details">
              Highlights of the learning:
            </p>
            <ul className="internship-highlights">
              <li> participated in machine learning workshops and embedded systems training.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
