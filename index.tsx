import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";

// Define CSS as a string literal to inject
const styles = `
  :root {
      --primary: #0a0f24;
      --primary-light: #151e3f;
      --accent: #fcca00;
      --accent-hover: #e5b800;
      --secondary: #005f63;
      --text-dark: #333333;
      --text-light: #f4f6f8;
      --white: #ffffff;
      --gray-light: #f0f2f5;
      --border-radius: 8px;
      --transition: all 0.3s ease;
      --shadow: 0 4px 15px rgba(0,0,0,0.1);
  }

  * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }

  html { scroll-behavior: smooth; }
  body { color: var(--text-dark); line-height: 1.6; background-color: var(--white); }
  a { text-decoration: none; color: inherit; }
  ul { list-style: none; }
  img { max-width: 100%; display: block; }

  /* Utilities */
  .container { width: 90%; max-width: 1200px; margin: 0 auto; padding: 0 15px; }
  .section-padding { padding: 60px 0; }
  .text-center { text-align: center; }
  .highlight { color: var(--secondary); font-weight: bold; }
  
  .btn {
      display: inline-block;
      padding: 12px 24px;
      font-weight: 700;
      border-radius: var(--border-radius);
      cursor: pointer;
      transition: var(--transition);
      border: none;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-size: 0.95rem;
  }
  .btn-primary { background-color: var(--accent); color: var(--primary); }
  .btn-primary:hover { background-color: var(--accent-hover); transform: translateY(-2px); }
  .btn-secondary { background-color: transparent; border: 2px solid var(--accent); color: var(--accent); }
  .btn-secondary:hover { background-color: var(--accent); color: var(--primary); }
  
  /* Header */
  header {
      position: sticky; top: 0; background-color: var(--primary); color: var(--white);
      z-index: 1000; padding: 15px 0; box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  }
  .nav-container { display: flex; justify-content: space-between; align-items: center; }
  .logo { font-size: 1.5rem; font-weight: 800; color: var(--white); display: flex; flex-direction: column; line-height: 1.2; }
  .logo span { font-size: 0.75rem; color: var(--accent); font-weight: 400; letter-spacing: 1px; }
  .nav-links { display: flex; gap: 25px; align-items: center; }
  .nav-links a { color: var(--text-light); font-weight: 500; font-size: 0.95rem; transition: color 0.3s; }
  .nav-links a:hover { color: var(--accent); }
  .mobile-toggle { display: none; font-size: 1.5rem; cursor: pointer; color: var(--accent); }

  /* Hero */
  .hero {
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      color: var(--white); padding: 80px 0; position: relative; overflow: hidden;
  }
  .hero-layout { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 40px; }
  .hero-text { flex: 1; min-width: 300px; }
  .hero h1 { font-size: 3rem; font-weight: 800; margin-bottom: 20px; line-height: 1.2; }
  .hero-btns { display: flex; gap: 15px; flex-wrap: wrap; }

  /* Forms */
  .lead-form-container {
      flex: 0 0 400px; background: var(--white); padding: 30px; border-radius: var(--border-radius);
      box-shadow: 0 10px 30px rgba(0,0,0,0.3); color: var(--text-dark); border-top: 5px solid var(--accent);
  }
  .form-group { margin-bottom: 15px; }
  .form-control { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem; }
  
  /* Features Grid */
  .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; }
  .feature-card { background: var(--gray-light); padding: 30px; border-radius: var(--border-radius); border-left: 4px solid var(--secondary); transition: var(--transition); }
  .feature-card:hover { transform: translateY(-5px); box-shadow: var(--shadow); background: #fff; }
  
  /* Courses */
  .course-card { background: var(--white); border-radius: var(--border-radius); overflow: hidden; box-shadow: var(--shadow); display: flex; flex-direction: column; transition: var(--transition); }
  .course-card:hover { transform: translateY(-5px); }
  .course-header { background: var(--primary); color: var(--white); padding: 20px; text-align: center; }
  .course-body { padding: 25px; flex: 1; display: flex; flex-direction: column; }

  /* Results */
  .testimonials-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
  .testimonial-card { border: 1px solid #eee; padding: 25px; border-radius: var(--border-radius); background: #fff; position: relative; }

  /* Faculty */
  .faculty-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; }
  .faculty-card { background: var(--white); border-radius: var(--border-radius); overflow: hidden; box-shadow: var(--shadow); text-align: center; }
  .faculty-img { width: 100%; height: 280px; background-color: #ddd; object-fit: cover; object-position: top; }
  .faculty-info { padding: 20px; }
  .faculty-desc { font-style: italic; margin-top: 10px; font-size: 0.9rem; color: #555; line-height: 1.5; }

  /* FAQ */
  .faq-item { background: var(--white); margin-bottom: 15px; border-radius: var(--border-radius); overflow: hidden; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
  .faq-question { padding: 20px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-weight: 600; color: var(--primary); }
  .faq-answer { max-height: 0; overflow: hidden; transition: max-height 0.3s ease-out; padding: 0 20px; color: #555; }
  .faq-item.active .faq-answer { padding-bottom: 20px; max-height: 200px; }

  /* Footer & Floating */
  footer { background: #050813; color: #888; padding: 40px 0 20px; font-size: 0.9rem; }
  .footer-content { display: flex; flex-wrap: wrap; gap: 30px; }
  .floating-wa { position: fixed; bottom: 30px; right: 30px; background-color: #25D366; color: white; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.3); z-index: 2000; font-size: 30px; }

  @media (max-width: 768px) {
      .hero-layout { flex-direction: column; }
      .hero-text { text-align: center; }
      .hero h1 { font-size: 2.2rem; }
      .hero-btns { justify-content: center; }
      .lead-form-container { width: 100%; flex: auto; }
      .nav-links { display: none; flex-direction: column; position: absolute; top: 100%; left: 0; width: 100%; background: var(--primary); padding: 20px; }
      .nav-links.active { display: flex; }
      .mobile-toggle { display: block; }
  }
`;

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [heroFormSuccess, setHeroFormSuccess] = useState(false);
  const [footerFormSuccess, setFooterFormSuccess] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleFaq = (index: number) => setOpenFaq(openFaq === index ? null : index);

  const handleFormSubmit = (e: React.FormEvent, setSuccess: (val: boolean) => void) => {
    e.preventDefault();
    // Simulate submit
    const btn = (e.target as HTMLFormElement).querySelector('button');
    if (btn) {
       btn.disabled = true;
       btn.innerText = "Submitting...";
    }
    setTimeout(() => {
      setSuccess(true);
    }, 1500);
  };

  return (
    <>
      <style>{styles}</style>
      
      {/* Header */}
      <header>
        <div className="container nav-container">
          <div className="logo">
            Beyond Topper
            <span>NEET • JEE • FOUNDATION</span>
          </div>
          <div className="mobile-toggle" onClick={toggleMenu}>☰</div>
          <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#courses" onClick={() => setIsMenuOpen(false)}>Courses</a>
            <a href="#results" onClick={() => setIsMenuOpen(false)}>Results</a>
            <a href="#faculty" onClick={() => setIsMenuOpen(false)}>Faculty</a>
            <a href="#faq" onClick={() => setIsMenuOpen(false)}>FAQs</a>
            <a href="tel:+916350631020">📞 6350631020</a>
            <a href="#enquiry" className="btn btn-primary" style={{padding: '8px 16px', color: 'var(--primary)'}}>Book Free Demo</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="container hero-layout">
          <div className="hero-text">
            <h1>Crack NEET & JEE With Smart, <span style={{color:'var(--accent)'}}>Result-Oriented</span> Coaching</h1>
            <p style={{fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9}}>
              NCERT-focused notes, personalized exam strategy, daily practice, and 24/7 doubt support for serious aspirants.
            </p>
            <div className="hero-btns">
              <a href="#enquiry" className="btn btn-primary">Book Free Demo Class</a>
              <a href="https://wa.me/916350631020?text=Hi%20Beyond%20Topper%2C%20I%20want%20details%20about%20your%20courses" className="btn btn-secondary">Chat on WhatsApp</a>
            </div>
            <div style={{marginTop: '30px', fontStyle: 'italic', opacity: 0.8}}>
              "NEET 2025: वो Secret Strategy जो Toppers छुपाते हैं"
            </div>
          </div>

          {/* Lead Form */}
          <div className="lead-form-container" id="enquiry">
            {!heroFormSuccess ? (
              <>
                <h3>Get Free Counselling</h3>
                <p style={{textAlign: 'center', color: '#666', marginBottom: '20px'}}>Fill the form to book your demo class.</p>
                <form onSubmit={(e) => handleFormSubmit(e, setHeroFormSuccess)}>
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" className="form-control" required placeholder="Student Name" />
                  </div>
                  <div className="form-group">
                    <label>Student Mobile Number *</label>
                    <input type="tel" className="form-control" required pattern="[0-9]{10}" placeholder="10-digit number" />
                  </div>
                  <div className="form-group">
                    <label>Class</label>
                    <select className="form-control" defaultValue="Class 12">
                      <option>Class 12</option>
                      <option>Class 11</option>
                      <option>Class 10</option>
                      <option>Class 9</option>
                      <option>Dropper</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Target Exam</label>
                    <select className="form-control" defaultValue="NEET">
                      <option>NEET</option>
                      <option>JEE Main/Adv</option>
                      <option>Foundation</option>
                    </select>
                  </div>
                  <div className="form-group">
                     <input type="checkbox" id="wa-check" defaultChecked /> 
                     <label htmlFor="wa-check" style={{marginLeft: '10px', fontWeight: 'normal'}}>Contact me on WhatsApp</label>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Submit & Get Free Counselling</button>
                </form>
              </>
            ) : (
              <div style={{textAlign: 'center', background: '#d4edda', color: '#155724', padding: '20px', borderRadius: '8px'}}>
                <strong>Thank you!</strong><br/>Our academic counsellor will contact you within 24 hours via WhatsApp or Call.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding" style={{background: '#fff'}}>
        <div className="container">
            <h2 className="section-title text-center" style={{fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '15px'}}>
              Why <span className="highlight">Beyond Topper</span> Works
            </h2>
            <p className="text-center" style={{color: '#666', marginBottom: '50px', maxWidth: '700px', marginInline: 'auto'}}>
              We don't just teach syllabus; we build exam temperament. <em>(Time-table jo actually follow ho sake!)</em>
            </p>
            <div className="features-grid">
                {[
                  {icon: "📚", title: "NCERT-Centric Approach", text: "Direct line-by-line decoding of NCERT for Biology & Inorganic Chemistry. No extra clutter."},
                  {icon: "🎯", title: "Error Analysis", text: 'Focus on reducing silly mistakes. "90% Students ye गलत करते हैं! सही तरीका यहाँ है."'},
                  {icon: "📝", title: "Daily Practice (DPP)", text: "Topic-wise rigorous practice sheets everyday to ensure concept retention."},
                  {icon: "💬", title: "Mentor Support", text: "Direct WhatsApp access to mentors for instant doubt solving and motivation."}
                ].map((f, i) => (
                  <div key={i} className="feature-card">
                    <div style={{fontSize: '2rem', marginBottom: '15px'}}>{f.icon}</div>
                    <h4 style={{color: 'var(--primary)', marginBottom: '10px'}}>{f.title}</h4>
                    <p>{f.text}</p>
                  </div>
                ))}
            </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="section-padding" style={{background: 'var(--gray-light)'}}>
        <div className="container">
          <h2 className="section-title text-center" style={{fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '40px'}}>Our Batches</h2>
          <div className="features-grid">
            {[
              {title: "NEET Dropper", sub: "For 12th Pass Students", target: "NEET 2025", list: ["Daily 6 Hours Classes", "Weekly Part & Full Syllabus Tests", "Personal Mentorship"]},
              {title: "Integrated 11th + 12th", sub: "For Class 10th to 11th Moving", target: "NEET/JEE 2026/27", list: ["School + Coaching coverage", "Foundation to Advanced Level", "Boards Preparation Included"]},
              {title: "JEE Main & Advanced", sub: "For Math Aspirants", target: "IITs & NITs", list: ["Focus on Problem Solving", "Previous Year Question Analysis", "Computer Based Test Series"]},
              {title: "Foundation", sub: "Class 9th & 10th", target: "Early Start", list: ["Olympiad / NTSE Prep", "Strong Science & Math Base", "Analytical Thinking Development"]}
            ].map((c, i) => (
              <div key={i} className="course-card">
                 <div className="course-header">
                    <h3>{c.title}</h3>
                    <span>{c.sub}</span>
                 </div>
                 <div className="course-body">
                    <h4 style={{color: 'var(--secondary)', marginBottom: '10px'}}>{c.target}</h4>
                    <ul style={{listStyle: 'disc', paddingLeft: '20px', color: '#555', marginBottom: '20px'}}>
                      {c.list.map((l, j) => <li key={j}>{l}</li>)}
                    </ul>
                    <div style={{marginTop: 'auto', textAlign: 'center', width: '100%'}}>
                        <a href="#enquiry" className="btn btn-secondary" style={{width: '100%'}}>Know More</a>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="section-padding" style={{background: '#fff'}}>
         <div className="container">
            <h2 className="section-title text-center" style={{fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '40px'}}>Results & Student Wins</h2>
            <div className="testimonials-grid">
              {[
                {text: "The error analysis sessions changed my game. I went from scoring 450 to 650+ in mocks within 4 months. The Physics faculty is amazing!", name: "Rahul Sharma", score: "NEET Score: 680 (Dropper)", color: "#0a0f24"},
                {text: "My concepts in Organic Chemistry were weak. Beyond Topper's NCERT decoding method made it my strongest subject. Highly recommended.", name: "Priya Patel", score: "JEE Main: 98.5%ile", color: "#fcca00"},
                {text: "Teachers yahan actually care karte hain. Even at 10 PM, if I send a doubt on WhatsApp, I get a reply. That support is crucial.", name: "Amit Singh", score: "Foundation Student", color: "#005f63"}
              ].map((t, i) => (
                <div key={i} className="testimonial-card">
                   <div style={{position: 'absolute', top: '-10px', left: '20px', fontSize: '4rem', color: 'var(--accent)', opacity: 0.5}}>“</div>
                   <p>{t.text}</p>
                   <div style={{display: 'flex', alignItems: 'center', marginTop: '15px'}}>
                      <div style={{width: '50px', height: '50px', borderRadius: '50%', background: t.color, marginRight: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold'}}>{t.name[0]}</div>
                      <div>
                        <h5 style={{color: 'var(--primary)', fontWeight: 700}}>{t.name}</h5>
                        <span style={{fontSize: '0.85rem', color: 'var(--secondary)', fontWeight: 600}}>{t.score}</span>
                      </div>
                   </div>
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* Faculty */}
      <section id="faculty" className="section-padding" style={{background: '#f9f9f9'}}>
         <div className="container">
            <h2 className="section-title text-center" style={{fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '40px'}}>Learn from the Masters</h2>
            <div className="faculty-grid">
               <div className="faculty-card">
                  <img src="https://placehold.co/300x350/0a0f24/fff?text=Physics+Mr+Verma" alt="Physics Faculty" className="faculty-img" />
                  <div className="faculty-info">
                     <h4 style={{color: 'var(--primary)'}}>Mr. Verma</h4>
                     <p style={{color: 'var(--secondary)', fontWeight: 'bold', fontSize: '0.85rem'}}>15+ Years Exp. | Physics HOD</p>
                     <p className="faculty-desc">
                        Known for his "Concept-First" approach that simplifies complex mechanics for JEE Advanced. He helps students visualize problems before solving them.
                     </p>
                  </div>
               </div>
               <div className="faculty-card">
                  <img src="https://placehold.co/300x350/005f63/fff?text=Chemistry+Dr+Gupta" alt="Chemistry Faculty" className="faculty-img" />
                  <div className="faculty-info">
                     <h4 style={{color: 'var(--primary)'}}>Dr. R.K. Gupta</h4>
                     <p style={{color: 'var(--secondary)', fontWeight: 'bold', fontSize: '0.85rem'}}>12+ Years Exp. | Chemistry Wizard</p>
                     <p className="faculty-desc">
                        His unique "Reaction Maps" technique makes memorizing organic conversions effortless for NEET aspirants, ensuring high retention.
                     </p>
                  </div>
               </div>
               <div className="faculty-card">
                  <img src="https://placehold.co/300x350/fcca00/000?text=Biology+Dr+Mishra" alt="Biology Faculty" className="faculty-img" />
                  <div className="faculty-info">
                     <h4 style={{color: 'var(--primary)'}}>Dr. A. Mishra</h4>
                     <p style={{color: 'var(--secondary)', fontWeight: 'bold', fontSize: '0.85rem'}}>10+ Years Exp. | Botany Expert</p>
                     <p className="faculty-desc">
                        Gold Medalist who uses 3D models and real-life examples to master NCERT Biology line-by-line, crucial for scoring 360/360.
                     </p>
                  </div>
               </div>
               <div className="faculty-card">
                  <img src="https://placehold.co/300x350/333/fff?text=Maths+Mr+Das" alt="Maths Faculty" className="faculty-img" />
                  <div className="faculty-info">
                     <h4 style={{color: 'var(--primary)'}}>Mr. S. Das</h4>
                     <p style={{color: 'var(--secondary)', fontWeight: 'bold', fontSize: '0.85rem'}}>18+ Years Exp. | JEE Specialist</p>
                     <p className="faculty-desc">
                         Specialist in shortcut methods and time-management strategies for high-scoring Math papers. Focuses on speed with accuracy.
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* How It Works */}
      <section className="section-padding" style={{background: '#fff'}}>
         <div className="container">
            <h2 className="section-title text-center" style={{fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '40px'}}>How to Join?</h2>
            <div style={{display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '30px', textAlign: 'center'}}>
               {[
                 {step: 1, title: "Fill Enquiry Form", desc: "Share your details so we can understand your current level."},
                 {step: 2, title: "Free Counselling", desc: "Get a call from our expert to design your study plan."},
                 {step: 3, title: "Start Learning", desc: "Attend demo classes and finalize your batch."}
               ].map((s, i) => (
                 <div key={i} style={{flex: 1, minWidth: '250px'}}>
                    <div style={{width: '80px', height: '80px', background: 'var(--primary-light)', color: 'var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold', margin: '0 auto 20px'}}>{s.step}</div>
                    <h4 style={{marginBottom: '10px', color: 'var(--primary)'}}>{s.title}</h4>
                    <p>{s.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-padding" style={{background: 'var(--gray-light)'}}>
         <div className="container">
            <h2 className="section-title text-center" style={{fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '40px'}}>Frequently Asked Questions</h2>
            <div style={{maxWidth: '800px', margin: '0 auto'}}>
               {[
                 {q: "Do you offer Online or Offline classes?", a: "We offer both! You can choose purely offline classes at our center, purely online live classes, or a Hybrid model (Offline + App support)."},
                 {q: "What is the language of teaching?", a: "We use a mix of English and Hindi (Hinglish) to ensure concepts are 100% clear. Study material is provided in English."},
                 {q: "How are doubts solved?", a: "We have daily doubt counters offline. For online/home students, we have a dedicated WhatsApp group where mentors reply instantly."},
                 {q: "Is there any scholarship test?", a: "Yes, we conduct a scholarship test every Sunday. You can get up to 50% fee waiver based on your performance. Fill the form to apply."},
                 {q: "What is the batch size?", a: "We keep batch sizes small (approx 30-40 students) to ensure every student gets personal attention from the teacher."}
               ].map((qa, i) => (
                 <div key={i} className={`faq-item ${openFaq === i ? 'active' : ''}`}>
                    <div className="faq-question" onClick={() => toggleFaq(i)}>
                       {qa.q}
                       <span>{openFaq === i ? '-' : '+'}</span>
                    </div>
                    <div className="faq-answer">
                       {qa.a}
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Final CTA */}
      <section style={{background: 'var(--primary)', color: '#fff', padding: '80px 0', textAlign: 'center'}}>
         <div className="container">
            <h2 style={{fontSize: '2.5rem', marginBottom: '20px'}}>Next NEET/JEE won't wait.</h2>
            <p style={{fontSize: '1.2rem', marginBottom: '30px', color: '#ccc'}}>Start your preparation properly today.</p>
            <a href="#enquiry" className="btn btn-primary" style={{marginRight: '15px'}}>Book Free Demo Class</a>
            <a href="https://wa.me/916350631020?text=Hi%20Beyond%20Topper%2C%20I%20want%20details%20about%20your%20courses" className="btn btn-secondary">Chat on WhatsApp</a>
         </div>
      </section>

      {/* Footer */}
      <footer>
         <div className="container">
            <div className="footer-content">
               <div style={{flex: 2, minWidth: '250px'}}>
                  <h4 style={{color: 'var(--accent)', marginBottom: '15px'}}>Beyond Topper</h4>
                  <p>Premier coaching institute for NEET, JEE & Foundation. We are committed to results through disciplined guidance.</p>
               </div>
               <div style={{flex: 1, minWidth: '150px'}}>
                  <h4 style={{color: '#fff', marginBottom: '15px'}}>Quick Links</h4>
                  <ul style={{lineHeight: 2}}>
                     <li><a href="#home">Home</a></li>
                     <li><a href="#courses">Courses</a></li>
                     <li><a href="#faculty">Faculty</a></li>
                     <li><a href="#enquiry">Enquiry</a></li>
                  </ul>
               </div>
               <div style={{flex: 1, minWidth: '200px'}}>
                  <h4 style={{color: '#fff', marginBottom: '15px'}}>Contact Us</h4>
                  <ul style={{lineHeight: 2}}>
                     <li><a href="tel:+916350631020">📞 +91 6350631020</a></li>
                     <li>✉️ admissions@beyondtopper.com</li>
                     <li>📍 Coaching Center Area, City</li>
                  </ul>
               </div>
            </div>
            <div style={{textAlign: 'center', borderTop: '1px solid #222', paddingTop: '20px', marginTop: '30px'}}>
               &copy; 2024 Beyond Topper. All Rights Reserved.
            </div>
         </div>
      </footer>

      {/* Floating WA */}
      <a href="https://wa.me/916350631020?text=Hi%20Beyond%20Topper%2C%20I%20want%20details%20about%20your%20courses" target="_blank" className="floating-wa">
        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" fill="currentColor" viewBox="0 0 16 16">
            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
        </svg>
      </a>
    </>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
