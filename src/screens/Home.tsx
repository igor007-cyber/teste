import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function Home() {
  const [currentFeature, setCurrentFeature] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  // Refs para animações
  const headerRef = useRef<HTMLElement>(null)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const heroSubtitleRef = useRef<HTMLHeadingElement>(null)
  const heroTextRef = useRef<HTMLParagraphElement>(null)
  const heroButtonRef = useRef<HTMLButtonElement>(null)
  const metricsRef = useRef<HTMLDivElement>(null)
  const sectionTitleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const featureSectionRef = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLElement>(null)

  const features = [
    {
      title: "BALANÇO ENTRE AVENTURA E CONFORTO",
      description: "Nossas viagens combinam atividades emocionantes como trilhas, esportes radicais e explorações com momentos de relaxamento em acomodações confortáveis. Você terá tempo dedicado para descansar e absorver cada experiência única."
    },
    {
      title: "DESTINOS ÚNICOS E AUTÊNTICOS",
      description: "Exploramos lugares fora do comum, onde você vivencia culturas locais, saboreia comidas tradicionais e conhece pessoas incríveis. Cada destino é cuidadosamente selecionado para oferecer experiências verdadeiramente memoráveis."
    },
    {
      title: "GUIAS ESPECIALIZADOS",
      description: "Nossos guias são apaixonados por aventura e conhecem profundamente cada destino. Eles garantem sua segurança enquanto compartilham histórias fascinantes e garantem que você aproveite ao máximo cada momento."
    },
    {
      title: "GRUPOS PEQUENOS E PERSONALIZADOS",
      description: "Acreditamos em viagens íntimas e personalizadas. Nossos grupos são pequenos, permitindo atenção individualizada e criando conexões genuínas entre os viajantes."
    },
    {
      title: "SUSTENTABILIDADE E RESPONSABILIDADE",
      description: "Respeitamos os destinos que visitamos. Trabalhamos com comunidades locais, apoiamos o turismo sustentável e garantimos que nossas aventuras deixem apenas memórias positivas."
    }
  ]

  // Animações GSAP
  useEffect(() => {
    // Definir estado inicial dos elementos
    if (headerRef.current) {
      gsap.set(headerRef.current, { y: -100, opacity: 0 })
    }
    
    if (heroTitleRef.current) {
      gsap.set(heroTitleRef.current, { y: 100, opacity: 0 })
    }
    
    if (heroSubtitleRef.current) {
      gsap.set(heroSubtitleRef.current, { y: 50, opacity: 0 })
    }
    
    if (heroTextRef.current) {
      gsap.set(heroTextRef.current, { y: 30, opacity: 0 })
    }
    
    if (heroButtonRef.current) {
      gsap.set(heroButtonRef.current, { scale: 0.8, opacity: 0 })
    }

    // Animação do Header
    if (headerRef.current) {
      gsap.to(headerRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
      })
    }

    // Animações do Hero
    const heroTimeline = gsap.timeline({ delay: 0.3 })
    
    if (heroTitleRef.current) {
      heroTimeline.to(heroTitleRef.current, {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out"
      })
    }
    
    if (heroSubtitleRef.current) {
      heroTimeline.to(heroSubtitleRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
      }, "-=0.8")
    }
    
    if (heroTextRef.current) {
      heroTimeline.to(heroTextRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.6")
    }
    
    if (heroButtonRef.current) {
      heroTimeline.to(heroButtonRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)"
      }, "-=0.4")
    }

    // Animação das Métricas com ScrollTrigger
    if (metricsRef.current) {
      const metrics = Array.from(metricsRef.current.children)
      gsap.set(metrics, { y: 50, opacity: 0 })
      
      gsap.to(metrics, {
        scrollTrigger: {
          trigger: metricsRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
      })
    }

    // Animação do Título da Seção
    if (sectionTitleRef.current) {
      gsap.set(sectionTitleRef.current, { y: 50, opacity: 0 })
      
      gsap.to(sectionTitleRef.current, {
        scrollTrigger: {
          trigger: sectionTitleRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
      })
    }

    // Animação dos Cards
    if (cardsRef.current) {
      const cards = Array.from(cardsRef.current.children)
      gsap.set(cards, { y: 80, opacity: 0 })
      
      gsap.to(cards, {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
      })
    }

    // Animação da Seção de Features
    if (featureSectionRef.current) {
      const features = Array.from(featureSectionRef.current.children)
      gsap.set(features, { x: -50, opacity: 0 })
      
      gsap.to(features, {
        scrollTrigger: {
          trigger: featureSectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        x: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      })
    }

    // Animação do Footer
    if (footerRef.current) {
      gsap.set(footerRef.current, { y: 50, opacity: 0 })
      
      gsap.to(footerRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          toggleActions: "play none none none"
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  // Animação da Sidebar
  useEffect(() => {
    if (sidebarRef.current && overlayRef.current) {
      if (isMenuOpen) {
        gsap.to(overlayRef.current, {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out"
        })
        gsap.to(sidebarRef.current, {
          x: 0,
          duration: 0.3,
          ease: "power3.out"
        })
      } else {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out"
        })
        gsap.to(sidebarRef.current, {
          x: '100%',
          duration: 0.3,
          ease: "power3.out"
        })
      }
    }
  }, [isMenuOpen])

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Header */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm w-full">
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">SouMaisAdventure</span>
            </div>

            {/* Navigation Menu Desktop */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Home</Link>
              <a href="#" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Sobre</a>
              <a href="#" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Viagens</a>
              <Link to="/login" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Login</Link>
              <Link to="/cadastro" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Cadastro</Link>
            </nav>

            {/* Menu Hamburger Mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Overlay para fechar o menu */}
      <div
        ref={overlayRef}
        onClick={closeMenu}
        className={`fixed inset-0 bg-black/50 z-40 md:hidden ${isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        style={{ opacity: 0 }}
      ></div>

      {/* Sidebar Mobile */}
      <div
        ref={sidebarRef}
        className="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 md:hidden transform translate-x-full"
      >
        <div className="flex flex-col h-full">
          {/* Header da Sidebar */}
          <div className="flex items-center justify-end p-6 border-b border-gray-200">
            <button
              onClick={closeMenu}
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 p-6 space-y-4">
            <Link
              to="/"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium rounded-lg transition-colors"
            >
              Home
            </Link>
            <a
              href="#"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium rounded-lg transition-colors"
            >
              Sobre
            </a>
            <a
              href="#"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium rounded-lg transition-colors"
            >
              Viagens
            </a>
            <Link
              to="/login"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium rounded-lg transition-colors"
            >
              Login
            </Link>
            <Link
              to="/cadastro"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium rounded-lg transition-colors"
            >
              Cadastro
            </Link>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section 
        className="relative w-full h-screen flex items-center justify-center text-white"
        style={{
          backgroundImage: 'url(https://i.pinimg.com/originals/3d/76/50/3d765011997c2187283c6edc79698f39.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 ref={heroTitleRef} className="text-6xl md:text-8xl font-bold mb-4 drop-shadow-2xl">
            AVENTURAS
          </h1>
          <h2 ref={heroSubtitleRef} className="text-2xl md:text-3xl mb-6 font-light drop-shadow-lg">
            Descubra o mundo de uma forma única e emocionante
          </h2>
          <p ref={heroTextRef} className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Viagens cuidadosamente planejadas do início ao fim. Você só precisa se preocupar em aproveitar cada momento da sua aventura.
          </p>
          <button ref={heroButtonRef} className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:from-orange-600 hover:to-orange-700 transition-all shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105">
            VER DESTINOS DISPONÍVEIS
          </button>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="w-full py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="w-full max-w-[1920px] mx-auto px-4">
          <div ref={metricsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-orange-600 mb-2">15+</div>
              <div className="text-gray-700 font-medium">Destinos</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-orange-600 mb-2">500+</div>
              <div className="text-gray-700 font-medium">Aventureiros</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-orange-600 mb-2">50K+</div>
              <div className="text-gray-700 font-medium">Km Percorridos</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-orange-600 mb-2">∞</div>
              <div className="text-gray-700 font-medium">Experiências</div>
            </div>
          </div>
        </div>
      </section>

      {/* What Awaits You Section */}
      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[1920px] mx-auto px-4">
          <h2 ref={sectionTitleRef} className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            O que te espera nesta aventura
          </h2>
          <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-amber-100 to-amber-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-24 h-24 text-amber-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Culturas Locais</h3>
                <p className="text-gray-600 leading-relaxed">
                  Conheça comunidades tradicionais, experimente comidas autênticas e viva o dia a dia de culturas fascinantes ao redor do mundo.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-24 h-24 text-orange-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Aventuras Radicais</h3>
                <p className="text-gray-600 leading-relaxed">
                  Trilhas desafiadoras, esportes radicais e atividades emocionantes que vão acelerar seu coração e criar memórias inesquecíveis.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-24 h-24 text-blue-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 002 2h2.945M11 3.055V5a2 2 0 002 2h1a2 2 0 002 2 2 2 0 002 2h2.945M15 12.945V15a2 2 0 01-2 2h-1a2 2 0 01-2-2 2 2 0 00-2-2H5.055M12 3.055V5a2 2 0 012 2v1a2 2 0 01-2 2 2 2 0 00-2 2H5.055" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Paisagens Únicas</h3>
                <p className="text-gray-600 leading-relaxed">
                  Explore lugares de tirar o fôlego, desde montanhas majestosas até praias paradisíacas, cada uma com sua beleza única.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-24 h-24 text-green-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Conexões Genuínas</h3>
                <p className="text-gray-600 leading-relaxed">
                  Faça amigos para a vida toda, compartilhe experiências incríveis e crie laços que vão além da viagem.
                </p>
              </div>
            </div>
          </div>
          <div className="text-center">
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl">
              CONHECER PROGRAMAÇÃO
            </button>
          </div>
        </div>
      </section>

      {/* SouMaisAdventure Is Section */}
      <section ref={featureSectionRef} className="w-full py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="w-full max-w-[1920px] mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            SouMaisAdventure é:
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <div className="text-6xl font-bold text-orange-600 mb-4">
                  {String(currentFeature + 1).padStart(2, '0')}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {features[currentFeature].title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {features[currentFeature].description}
                </p>
              </div>
              
              {/* Navigation Dots */}
              <div className="flex items-center space-x-3 mb-8">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentFeature(index)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all ${
                      index === currentFeature
                        ? 'bg-orange-600 text-white'
                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setCurrentFeature((prev) => (prev === 0 ? features.length - 1 : prev - 1))}
                  className="w-14 h-14 rounded-full bg-orange-600 text-white flex items-center justify-center hover:bg-orange-700 transition-colors shadow-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setCurrentFeature((prev) => (prev === features.length - 1 ? 0 : prev + 1))}
                  className="w-14 h-14 rounded-full bg-orange-600 text-white flex items-center justify-center hover:bg-orange-700 transition-colors shadow-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Image Placeholder */}
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <svg className="w-32 h-32 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <p className="text-xl font-semibold">Imagem da Aventura</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer ref={footerRef} className="w-full bg-gray-900 text-white py-12">
        <div className="w-full max-w-[1920px] mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <span className="text-xl font-bold">SouMaisAdventure</span>
              </div>
              <p className="text-gray-400">
                Transformando sonhos em aventuras inesquecíveis ao redor do mundo.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Viagens</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Conta</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/login" className="hover:text-orange-500 transition-colors">Login</Link></li>
                <li><Link to="/cadastro" className="hover:text-orange-500 transition-colors">Cadastro</Link></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Minhas Viagens</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li>contato@soumaisadventure.com</li>
                <li>+55 (11) 9999-9999</li>
                <li className="flex space-x-4 mt-4">
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SouMaisAdventure. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home

