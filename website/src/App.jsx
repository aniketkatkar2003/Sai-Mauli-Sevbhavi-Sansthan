import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Leaf, 
  Users, 
  Droplet, 
  BookOpen, 
  Award, 
  MapPin, 
  Mail, 
  Phone,
  Menu,
  X,
  Target,
  ArrowRight
} from 'lucide-react';
import './index.css';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showDonateModal, setShowDonateModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const campaigns = [
    { title: "Swachta Abhiyan 2016", img: "/photo/SWACHA.jpeg", tag: "Public Service" },
    { title: "Cancer Awareness Campaign", img: "/photo/CancerCamp.jpeg", tag: "Health" },
    { title: "Water Distribution in Drought Areas", img: "/photo/Water Distribution.jpeg", tag: "Water" },
    { title: "Food Distribution", img: "/photo/Food2.jpeg", tag: "Community" },
    { title: "Tree Plantation", img: "/photo/Treeplant.jpeg", tag: "Environment" },
    { title: "Green Initiatives", img: "/photo/Green.jpeg", tag: "Environment" },
  ];

  const members = [
    { name: "MAHENDRA BABURAO KATKAR", role: "PRESIDENT" },
    { name: "RAM BADRINARAYAN UCHIT", role: "SECRETARY" },
    { name: "HARISH MOHANIRAJ LALSARE", role: "JOINT SECRETARY" }
  ];

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar-container">
          <div className="top-bar-contact">
            <span className="contact-item"><Phone size={14} /> 9420405473</span>
            <span className="contact-divider">|</span>
            <span className="contact-item"><Mail size={14} /> mahendrakatkar2015@gmail.com</span>
          </div>
          <div className="top-bar-social">
            {/* Social icons can go here if needed */}
          </div>
        </div>
      </div>
      
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="logo">
            <img src="/photo/logo.png" alt="Sai Mauli Logo" style={{ height: '40px', width: 'auto' }} />
            <span style={{ fontSize: '1.25rem' }}>SAI MAULI</span>
          </div>
          
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li><a href="#vision" className="nav-link" onClick={() => setIsMenuOpen(false)}>Vision</a></li>
            <li><a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About Us</a></li>
            <li><a href="#sectors" className="nav-link" onClick={() => setIsMenuOpen(false)}>Sectors</a></li>
            <li><a href="#campaigns" className="nav-link" onClick={() => setIsMenuOpen(false)}>Campaigns</a></li>
            <li><a href="#members" className="nav-link" onClick={() => setIsMenuOpen(false)}>Members</a></li>
          </ul>

          <div className="nav-actions">
            <button className="btn btn-primary btn-donate" onClick={() => { setIsMenuOpen(false); setShowDonateModal(true); }}>Donate Now</button>
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Donate Modal */}
      {showDonateModal && (
        <div className="modal-overlay" onClick={() => setShowDonateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowDonateModal(false)}>
              <X size={24} />
            </button>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)', textAlign: 'center' }}>Bank Details for Donation</h2>
            <div className="bank-details-card">
              <div className="bank-detail-item">
                <span className="bank-detail-label">Bank Name:</span>
                <span className="bank-detail-value">State Bank of India</span>
              </div>
              <div className="bank-detail-item">
                <span className="bank-detail-label">Account No:</span>
                <span className="bank-detail-value font-mono">34942097191</span>
              </div>
              <div className="bank-detail-item">
                <span className="bank-detail-label">IFSC Code:</span>
                <span className="bank-detail-value font-mono">SBIN0003538</span>
              </div>
            </div>
            <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Thank you for your generous support! Your contribution makes a difference.
            </p>
          </div>
        </div>
      )}

      <section id="home" className="hero">
        <div className="hero-shape shape-1"></div>
        <div className="hero-shape shape-2"></div>
        <div className="hero-bg"></div>
        <div className="container hero-content">
          <div className="hero-text animate-fade-in">
            <h1 className="hero-title">
              Empowering Communities, <span>Transforming Lives</span>
            </h1>
            <p className="hero-subtitle">
              SAI MAULI BHAUUDDESHIYA SEVABHAVI SANSTHAN works relentlessly towards Education, Environment, Health, and Social Impact in Maharashtra since 2015.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#about" className="btn btn-primary">
                Discover Our Work <ArrowRight size={20} />
              </a>
              <a href="#campaigns" className="btn btn-outline">
                View Campaigns
              </a>
            </div>
          </div>
          <div className="hero-media animate-fade-in delay-200">
            <img 
              src="/photo/Plant.jpeg" 
              alt="Social Work" 
              className="hero-image"
            />
            <div className="floating-card">
              <div className="stat-icon">
                <Target size={24} />
              </div>
              <div>
                <div style={{ fontWeight: '700', fontSize: '1.25rem', color: 'var(--text-primary)' }}>10+ Years</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Of Dedicated Service</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="section bg-light" style={{ padding: '6rem 0', backgroundColor: '#fdfbfb' }}>
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '4rem' }}>
            <h2 className="section-title">Our Vision</h2>
            <div className="section-line"></div>
          </div>
          <div className="vision-content" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', backgroundColor: '#ffffff', padding: '3rem', borderRadius: '1rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
            <p className="vision-text" style={{ fontSize: '1.25rem', lineHeight: '1.8', color: '#4a5568', marginBottom: '2rem', fontStyle: 'italic' }}>
              "Our vision is to strengthen the community in a sustainable manner to support unprivileged children and families leading towards human development with equity, dignity and justice."
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
              <div style={{ height: '2px', width: '50px', backgroundColor: '#10b981' }}></div>
              <Leaf size={24} color="#10b981" style={{ margin: '0 1rem' }} />
              <div style={{ height: '2px', width: '50px', backgroundColor: '#10b981' }}></div>
            </div>
            <p className="vision-subtext" style={{ fontSize: '1.1rem', color: '#718096' }}>
              We have various sponsorship programmes to empower children, families and communities through participation and advocacy.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <div className="text-center mb-6">
            <h2 className="section-title">About the Organization</h2>
            <p className="section-subtitle">
              Registered under the Societies Act (1860, 1950) in Aurangabad, Maharashtra, we aim for holistic development of society.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="stat-card">
              <div className="stat-value">2015</div>
              <div className="stat-label">Established Year</div>
            </div>
            <div className="stat-card">
              <div className="stat-value text-primary">MH</div>
              <div className="stat-label">Maharashtra state operations</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">30+</div>
              <div className="stat-label">Sector Initiatives</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">100k+</div>
              <div className="stat-label">Lives Impacted</div>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <div className="info-icon"><Award /></div>
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Registration Number</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>MAHA 82/15 F 22153</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>NGO ID: MH/2022/0334245</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon"><Heart /></div>
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Core Operations</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Health, Environment, Education, Welfare.</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon"><Users /></div>
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>NGO Entity</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Registered Societies (Non-Government)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sectors" className="sectors">
        <div className="container">
          <div className="text-center mb-6">
            <h2 className="section-title">Key Issues & Sectors</h2>
            <p className="section-subtitle">
              Our multifaceted approach tackles real-world problems and champions causes that create lasting impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="sector-card">
              <div className="icon-wrapper"><Heart /></div>
              <h3 className="sector-title">Social Impact</h3>
              <p className="sector-desc">Driving initiatives focusing on civic issues, Dalit upliftment, tribal affairs, and women's empowerment.</p>
            </div>
            <div className="sector-card">
              <div className="icon-wrapper"><Users /></div>
              <h3 className="sector-title">Community Welfare</h3>
              <p className="sector-desc">Providing housing, human rights awareness, micro-finance resources, and support for the elderly and differently-abled.</p>
            </div>
            <div className="sector-card">
              <div className="icon-wrapper"><Leaf /></div>
              <h3 className="sector-title">Green & Health</h3>
              <p className="sector-desc">Agriculture, animal husbandry, environment, health, HIV/AIDS awareness, and drinking water provisions.</p>
            </div>
            <div className="sector-card">
              <div className="icon-wrapper"><BookOpen /></div>
              <h3 className="sector-title">Public Service</h3>
              <p className="sector-desc">Advancing education, youth affairs, vocational training, legal awareness, and rural development strategies.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="campaigns" className="campaigns">
        <div className="container">
          <div className="text-center mb-6">
            <h2 className="section-title">Recent Campaigns & Actions</h2>
            <p className="section-subtitle">
              Glimpses into our on-ground efforts and social activities that bring hope and help to communities.
            </p>
          </div>

          <div className="gallery-grid">
            {campaigns.map((camp, index) => (
              <div className="gallery-item" key={index}>
                <img src={camp.img} alt={camp.title} className="gallery-img" />
                <div className="gallery-overlay">
                  <span className="gallery-tag mb-1">{camp.tag}</span>
                  <h3 className="gallery-title">{camp.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="members" className="members">
        <div className="container">
          <div className="text-center mb-6">
            <h2 className="section-title">Leadership & Members</h2>
            <p className="section-subtitle">
              The driving force and vision behind our initiatives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {members.map((member, i) => (
              <div className="member-card" key={i}>
                <div className="member-avatar">
                  {member.name.charAt(0)}
                </div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">SAI MAULI SANSTHAN</div>
              <p className="footer-desc">
                Serving the people and the planet through integrated approaches and tireless dedication.
              </p>
            </div>
            
            <div>
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#about">About NGO</a></li>
                <li><a href="#sectors">Key Sectors</a></li>
                <li><a href="#campaigns">Our Campaigns</a></li>
                <li><a href="#members">Committee Members</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="footer-title">Contact Information</h4>
              <div className="footer-contact">
                <MapPin className="footer-contact-icon" size={18} />
                <div>
                  Vaijapur, Tq Vaijapur<br />
                  Dist. Chhatrapati Sambhajinagar, Maharashtra
                </div>
              </div>
              <div className="footer-contact">
                <Mail className="footer-contact-icon" size={18} />
                <div>mahendrakatkar2015@gmail.com</div>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()}  BHAUUDDESHIYA SEVABHAVI SANSTHAN. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
