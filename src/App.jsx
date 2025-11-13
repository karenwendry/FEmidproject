import { useState, useEffect } from 'react';

const App = () => {
  const [profile, setProfile] = useState({
    name: 'Loading...',
    age: '',
    hobby: [],
    photo: '',
    about: 'Sedang memuat tentang saya...',
    email: 'karen@example.com',
    phone: '+62 812-3456-7890'
  });

  useEffect(() => {
    fetch('http://localhost:5000/profile')
      .then(res => res.json())
      .then(data => {
        // Ubah hobi jadi array jika masih string
        const hobbyArray = Array.isArray(data.hobby)
          ? data.hobby
          : data.hobby.split(',').map(h => h.trim());

        setProfile({
          ...data,
          hobby: hobbyArray
        });
      });
  }, []);

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero-section">
        <img
          className="hero-photo"
          src={`/${profile.photo}`}
          alt="Foto Profil"
        />
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-title">Informatics Of Computer Science</p>
        <button className="follow-button">Jesus love you!</button>
      </section>

      {/* About Section */}
      <section className="section">
        <h2 className="section-title">About me</h2>
        <p className="section-content">
          {profile.about}
        </p>
      </section>

      {/* Profile Section */}
      <section className="section">
        <h2 className="section-title">My Profil</h2>
        <div className="section-content">
          <p><strong>Age:</strong> {profile.age} Years Old</p>
          <p><strong>Hobi:</strong></p>
          <div className="hobby-list">
            {profile.hobby.map((h, i) => (
              <span key={i} className="hobby-item">{h}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <h2 className="section-title">My Contact</h2>
        <div className="contact-info">
          <a href={`mailto:${profile.email}`} className="contact-link">
            📧 {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} className="contact-link">
            📞 {profile.phone}
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2025 Karen. All rights reserved.
      </footer>
    </div>
  );
};

export default App;