'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  const services = [
    {
      icon: "🚀",
      title: "Desarrollo Web",
      description: "Sitios web modernos y responsivos con las últimas tecnologías como Next.js, React y más."
    },
    {
      icon: "📱", 
      title: "Apps Móviles",
      description: "Aplicaciones nativas e híbridas para iOS y Android que deleitan a tus usuarios."
    },
    {
      icon: "⚡",
      title: "Optimización",
      description: "Mejoramos la velocidad y SEO de tu sitio para maximizar tu alcance y conversiones."
    }
  ];

  const testimonials = [
    { name: "María García", role: "CEO, StartupTech", text: "Increíble servicio y resultados excepcionales." },
    { name: "Carlos López", role: "Fundador, InnovaCorp", text: "Transformaron completamente nuestra presencia digital." },
    { name: "Ana Martínez", role: "Directora, TechSolutions", text: "Profesionales, creativos y muy efectivos." }
  ]

  useEffect(() => {
    setIsVisible(true)
    setIsLoaded(true)
    
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length)
    }, 4000)
    
    return () => clearInterval(interval)
  }, [testimonials.length])

  useEffect(() => {
    const handleScroll = () => {
      const header = document.getElementById('header')
      if (header) {
        if (window.scrollY > 100) {
          header.style.background = 'rgba(255, 255, 255, 0.98)'
          header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)'
        } else {
          header.style.background = 'rgba(255, 255, 255, 0.95)'
          header.style.boxShadow = 'none'
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message')
    }
    console.log('Datos del formulario:', data)
    alert('¡Gracias! Te contactaremos pronto.')
    e.target.reset()
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <div className={`${styles.container} ${isLoaded ? styles.loaded : ''}`}>
        {/* Header */}
        <header className={styles.header} id="header">
          <nav className={styles.nav}>
            <div className={styles.logo}>
              <h1>TechFlow</h1>
            </div>
            <ul className={styles.navLinks}>
              <li><a onClick={() => scrollToSection('inicio')}>Inicio</a></li>
              <li><a onClick={() => scrollToSection('servicios')}>Servicios</a></li>
              <li><a onClick={() => scrollToSection('testimonios')}>Testimonios</a></li>
              <li><a onClick={() => scrollToSection('contacto')}>Contacto</a></li>
            </ul>
            <button className={styles.ctaButton} onClick={() => scrollToSection('contacto')}>
              Comenzar Ahora
            </button>
            <div className={styles.mobileMenu}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className={`${styles.hero} ${isVisible ? styles.fadeIn : ''}`} id="inicio">
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>
                Transformamos Ideas en
                <span className={styles.gradient}> Experiencias Digitales</span>
              </h1>
              <p className={styles.heroDescription}>
                Desarrollamos sitios web modernos, aplicaciones innovadoras y soluciones 
                digitales que impulsan el crecimiento de tu negocio.
              </p>
              <div className={styles.heroButtons}>
                <button className={styles.primaryButton} onClick={() => scrollToSection('servicios')}>
                  Ver Nuestro Trabajo
                </button>
                <button className={styles.secondaryButton} onClick={() => scrollToSection('contacto')}>
                  Agendar Consulta
                </button>
              </div>
            </div>
            <div className={styles.heroImage}>
              <div className={styles.floatingCard}>
                <div className={styles.cardHeader}></div>
                <div className={styles.cardContent}>
                  <div className={styles.cardLine}></div>
                  <div className={styles.cardLine}></div>
                  <div className={styles.cardLine}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className={styles.services} id="servicios">
          <div className={styles.sectionHeader}>
            <h2>Nuestros Servicios</h2>
            <p>Soluciones completas para todas tus necesidades digitales</p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className={styles.testimonials} id="testimonios">
          <h2>Lo Que Dicen Nuestros Clientes</h2>
          <div className={styles.testimonialsContainer}>
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className={`${styles.testimonialCard} ${index === currentTestimonial ? styles.active : ''}`}
              >
                <p>&quot;{testimonial.text}&quot;</p>
                <div className={styles.testimonialAuthor}>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.testimonialDots}>
            {testimonials.map((_, index) => (
              <button 
                key={index}
                className={`${styles.dot} ${index === currentTestimonial ? styles.active : ''}`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section className={styles.contact} id="contacto">
          <h2>¿Listo para Comenzar?</h2>
          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="name" 
              placeholder="Tu nombre" 
              required 
            />
            <input 
              type="email" 
              name="email" 
              placeholder="Tu email" 
              required 
            />
            <textarea 
              name="message" 
              placeholder="Cuéntanos sobre tu proyecto" 
              rows="4" 
              required
            />
            <button type="submit" className={styles.submitButton}>
              Enviar Mensaje
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <p>&copy; 2024 TechFlow. Todos los derechos reservados.</p>
        </footer>
      </div>
    </>
  )
}