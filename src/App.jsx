import { useState } from 'react'
import heroImg from './assets/hero-image.jpeg'
import './App.css'

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="logo">RBS KLINIK</div>
          <ul className="nav-links">
            <li><a href="#home" className="nav-link">Home</a></li>
            <li><a href="#services" className="nav-link">Layanan</a></li>
            <li><a href="#about" className="nav-link">Tentang Kami</a></li>
            <li><a href="#contact" className="nav-link">Kontak</a></li>
          </ul>
          <button className="btn btn-primary">Daftar Sekarang</button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero-sticky-container">
        <header id="home" className="container hero-section">
          <div className="hero-content">
            <h1 className="hero-title">Kesehatan Anda Adalah <span style={{color: 'var(--primary)'}}>Prioritas Kami</span></h1>
            <p className="hero-subtitle">
              RBS Klinik memberikan layanan kesehatan syari'ah terbaik dengan tenaga medis profesional dan fasilitas modern untuk kenyamanan Anda.
            </p>
            <div className="hero-btns">
              <button className="btn btn-primary">Lihat Layanan</button>
            </div>
          </div>
          <div className="hero-image">
            <img src={heroImg} alt="RBS Klinik Hero" />
          </div>
        </header>
      </div>

      <main className="main-content">
        {/* Services Section */}
      <section id="services" className="bg-light">
        <div className="container">
          <div className="section-header">
            <h2>Layanan Unggulan Kami</h2>
            <p>Kami menyediakan berbagai layanan medis berkualitas untuk memenuhi kebutuhan kesehatan keluarga Anda.</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🏥</div>
              <h3>Poli Umum</h3>
              <p>Pemeriksaan kesehatan rutin dan konsultasi dokter umum untuk segala keluhan kesehatan Anda.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">🦷</div>
              <h3>Poli Gigi</h3>
              <p>Perawatan gigi dan mulut yang komprehensif mulai dari pembersihan hingga tindakan bedah ringan.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">💊</div>
              <h3>Farmasi</h3>
              <p>Ketersediaan obat-obatan lengkap dan layanan konsultasi apoteker yang ramah.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">🔬</div>
              <h3>Laboratorium</h3>
              <p>Pemeriksaan penunjang medis dengan hasil yang akurat dan cepat untuk diagnosis yang tepat.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container about-section">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" alt="Klinik RBS" />
        </div>
        <div className="about-content">
          <h2 style={{marginBottom: '1.5rem'}}>Tentang RBS Klinik</h2>
          <p style={{marginBottom: '1rem', color: 'var(--text-muted)'}}>
            Berdiri sejak tahun 2024, RBS Klinik berdedikasi untuk memberikan pelayanan kesehatan yang terjangkau namun tetap berkualitas tinggi bagi seluruh lapisan masyarakat.
          </p>
          <p style={{marginBottom: '2rem', color: 'var(--text-muted)'}}>
            Kami percaya bahwa setiap pasien berhak mendapatkan perhatian medis yang personal. Dengan peralatan medis modern dan sistem administrasi digital, kami memastikan pengalaman berobat Anda menjadi lebih cepat, nyaman, dan akurat.
          </p>
          <button className="btn" style={{border: '1px solid var(--primary)', color: 'var(--primary)'}}>Pelajari Selengkapnya</button>
        </div>
      </section>

      {/* Doctors Section */}
      <section id="doctors" style={{backgroundColor: 'var(--bg-light)'}}>
        <div className="container">
          <div className="section-header">
            <h2>Dokter Profesional Kami</h2>
            <p>Bertemu dengan tim medis ahli kami yang siap membantu kesehatan Anda.</p>
          </div>
          <div className="doctors-grid">
            <div className="doctor-card">
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400" alt="Dr. Andi" style={{width: '100%', height: '250px', objectFit: 'cover'}} />
              <div className="doctor-info">
                <h3 className="doctor-name">Dr. Andi Pratama</h3>
                <p className="doctor-specialty">Dokter Umum</p>
              </div>
            </div>
            <div className="doctor-card">
              <img src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=400" alt="Dr. Sarah" style={{width: '100%', height: '250px', objectFit: 'cover'}} />
              <div className="doctor-info">
                <h3 className="doctor-name">Dr. Sarah Wijaya</h3>
                <p className="doctor-specialty">Spesialis Gigi</p>
              </div>
            </div>
            <div className="doctor-card">
              <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400" alt="Dr. Budi" style={{width: '100%', height: '250px', objectFit: 'cover'}} />
              <div className="doctor-info">
                <h3 className="doctor-name">Dr. Budi Santoso</h3>
                <p className="doctor-specialty">Dokter Umum</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="testimonial-card">
            <p>"Pelayanan di RBS Klinik sangat ramah dan profesional. Fasilitasnya bersih dan dokternya sangat detail saat menjelaskan kondisi kesehatan saya. Sangat direkomendasikan!"</p>
            <div className="testimonial-author">- Ibu Ratna, Pasien Setia</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" style={{padding: '4rem 0', background: '#1e293b', color: '#fff'}}>
        <div className="container" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem'}}>
          <div>
            <h3 style={{color: '#fff', marginBottom: '1.5rem'}}>RBS KLINIK</h3>
            <p style={{color: '#94a3b8'}}>Memberikan pelayanan kesehatan sepenuh hati untuk masyarakat sejak 2024.</p>
          </div>
          <div>
            <h4 style={{color: '#fff', marginBottom: '1.5rem'}}>Alamat</h4>
            <p style={{color: '#94a3b8'}}>Jl. Contoh No. 123, Kota Anda, Indonesia</p>
          </div>
          <div>
            <h4 style={{color: '#fff', marginBottom: '1.5rem'}}>Hubungi Kami</h4>
            <p style={{color: '#94a3b8'}}>WA: +62 812-3456-7890<br/>Email: info@rbsklinik.com</p>
          </div>
        </div>
        <div className="container" style={{marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #334155', textAlign: 'center', color: '#64748b'}}>
          <p>&copy; 2024 RBS Klinik. All rights reserved.</p>
        </div>
      </footer>
      </main>
    </div>
  )
}

export default App

