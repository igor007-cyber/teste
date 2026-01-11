import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function HomeMobile() {
  const [currentFeature, setCurrentFeature] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  
  // Imagens para a seção "SouMaisAdventure é"
  const featureImages = [
    'https://www.enervon.co.id/uploads/article/2023/05/22/c0d75391f0d5.jpg',
    'https://img.freepik.com/fotos-gratis/cachorro-brincando-na-praia_611712-913.jpg',
    'https://d39l2hkdp2esp1.cloudfront.net/img/photo/141572/141572_00_2x.jpg?20180317085031',
    'https://www.sanghafte.se/wp-content/uploads/2025/04/roliga-lekar-i-bilen-for-hela-familjen.jpg',
    'https://es360.com.br/wp-content/uploads/2022/06/WhatsApp-Image-2022-06-02-at-13.28.56-1000x600.jpeg'
  ]
  
  // Vídeos para a seção "Experiências reais"
  const videos = [
    {
      id: 1,
      url: 'https://www.youtube.com/embed/AMC-zCVzXpQ',
      title: 'Aventura em Iguatu – Rope Jump',
      description: 'Emoção garantida com o grupo da SouMais Adventure em um dos passeios radicais mais buscados.'
    },
    {
      id: 2,
      url: 'https://www.youtube.com/embed/MTaFLDQUHkM',
      title: 'Passeio em Grupo – Litoral Nordestino',
      description: 'Registro de uma viagem organizada com transporte, guia e tempo livre para curtir o destino.'
    },
    {
      id: 3,
      url: 'https://www.youtube.com/embed/y4uGygQ7aTA',
      title: 'Momentos inesquecíveis',
      description: 'Vídeo cheio de boas memórias, sorrisos e paisagens incríveis para guardar pra sempre.'
    },
    {
      id: 4,
      url: 'https://www.youtube.com/embed/qQE_k0SNdZo',
      title: 'Tour pelas praias',
      description: 'Aquele passeio completão, passando por vários pontos turísticos em um único dia.'
    },
    {
      id: 5,
      url: 'https://www.youtube.com/embed/HFqPKwcauO4',
      title: 'Day Use & Conforto',
      description: 'Piscinas, lazer e muita tranquilidade para relaxar após os passeios.'
    },
    {
      id: 6,
      url: 'https://www.youtube.com/embed/rgW9L-yGtMY',
      title: 'Réveillon em Pipa – RN',
      description: 'Uma virada inesquecível com praia, música e toda organização da SouMais Adventure.'
    }
  ]
  
  // Função para navegar para o próximo vídeo
  const nextVideo = () => {
    setCurrentVideoIndex((prev) => (prev >= videos.length - 1 ? 0 : prev + 1))
  }
  
  // Função para navegar para o vídeo anterior
  const prevVideo = () => {
    setCurrentVideoIndex((prev) => (prev <= 0 ? videos.length - 1 : prev - 1))
  }
  
  const headerRef = useRef<HTMLElement>(null)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const metricsRef = useRef<HTMLDivElement>(null)
  const sectionTitleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const featureSectionRef = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLElement>(null)

  // Imagens do carrossel
  const heroImages = [
    'https://i.pinimg.com/originals/3d/76/50/3d765011997c2187283c6edc79698f39.jpg',
    'https://blog.123milhas.com/wp-content/uploads/2022/10/o-que-fazer-canoa-quebrada-pontos-turisticos-passeios-canoa-quebrada-conexao123.jpg',
    'https://www.cvc.com.br/dicas-de-viagem/wp-content/uploads/2018/05/vila-gale-cumbuco-topo.jpg'
  ]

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

  useEffect(() => {
    if (headerRef.current) {
      gsap.set(headerRef.current, { y: -100, opacity: 0 })
      gsap.to(headerRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
      })
    }

    if (heroTitleRef.current) {
      gsap.set(heroTitleRef.current, { y: 50, opacity: 0 })
      gsap.to(heroTitleRef.current, {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.3
      })
    }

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

  // Carrossel automático de imagens
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 5000) // Muda a imagem a cada 5 segundos

    return () => clearInterval(interval)
  }, [heroImages.length])

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Header Mobile */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 shadow-sm w-full" style={{ backgroundColor: '#ffa50c' }}>
        <div className="w-full px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <img 
                src="https://i.imgur.com/XXzBfGw.png" 
                alt="SouMaisAdventure Logo" 
                className="h-8 w-auto"
              />
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-white hover:bg-white/20 transition-colors"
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

      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={closeMenu}
        className={`fixed inset-0 bg-black/50 z-40 ${isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        style={{ opacity: 0 }}
      />

      {/* Sidebar Mobile */}
      <div
        ref={sidebarRef}
        className="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 transform translate-x-full"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-end p-4 border-b border-gray-200">
            <button
              onClick={closeMenu}
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            <Link
              to="/"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 font-medium rounded-lg transition-colors"
              style={{ 
                color: '#735E46',
                '--hover-bg': '#F6A32A20',
                '--hover-color': '#F6A32A'
              } as React.CSSProperties}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F6A32A20';
                e.currentTarget.style.color = '#F6A32A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#735E46';
              }}
            >
              Home
            </Link>
            <a
              href="#"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 font-medium rounded-lg transition-colors"
              style={{ 
                color: '#735E46',
                '--hover-bg': '#F6A32A20',
                '--hover-color': '#F6A32A'
              } as React.CSSProperties}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F6A32A20';
                e.currentTarget.style.color = '#F6A32A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#735E46';
              }}
            >
              Sobre
            </a>
            <a
              href="#"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 font-medium rounded-lg transition-colors"
              style={{ 
                color: '#735E46',
                '--hover-bg': '#F6A32A20',
                '--hover-color': '#F6A32A'
              } as React.CSSProperties}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F6A32A20';
                e.currentTarget.style.color = '#F6A32A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#735E46';
              }}
            >
              Viagens
            </a>
            <Link
              to="/login"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 font-medium rounded-lg transition-colors"
              style={{ 
                color: '#735E46',
                '--hover-bg': '#F6A32A20',
                '--hover-color': '#F6A32A'
              } as React.CSSProperties}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F6A32A20';
                e.currentTarget.style.color = '#F6A32A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#735E46';
              }}
            >
              Login
            </Link>
            <Link
              to="/cadastro"
              onClick={closeMenu}
              className="block py-3 px-4 text-gray-700 font-medium rounded-lg transition-colors"
              style={{ 
                color: '#735E46',
                '--hover-bg': '#F6A32A20',
                '--hover-color': '#F6A32A'
              } as React.CSSProperties}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F6A32A20';
                e.currentTarget.style.color = '#F6A32A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#735E46';
              }}
            >
              Cadastro
            </Link>
          </nav>
        </div>
      </div>

      {/* Hero Section Mobile */}
      <section 
        className="relative w-full h-screen flex items-center justify-center text-white pt-16 overflow-hidden"
      >
        {/* Carrossel de imagens */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-md mx-auto px-4 text-center">
          <h1 ref={heroTitleRef} className="text-4xl font-bold mb-4 drop-shadow-2xl">
            AVENTURAS
          </h1>
          <p className="text-base mb-6 font-light drop-shadow-lg">
            Descubra o mundo de uma forma única e emocionante
          </p>
          <button className="text-white px-6 py-3 rounded-lg text-base font-bold transition-all shadow-2xl hover:opacity-90" style={{ backgroundColor: '#F6A32A' }}>
            VER DESTINOS
          </button>
        </div>
      </section>

      {/* What Awaits You Section Mobile */}
      <section className="w-full py-12 bg-white">
        <div className="w-full px-4">
          <h2 ref={sectionTitleRef} className="text-2xl font-bold text-gray-900 mb-8 text-center">
            O que te espera nesta aventura esse Mês?
          </h2>
          <div ref={cardsRef} className="grid grid-cols-1 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-amber-100 to-amber-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-16 h-16 text-amber-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Culturas Locais</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Conheça comunidades tradicionais, experimente comidas autênticas e viva o dia a dia de culturas fascinantes.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-orange-100 to-orange-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-16 h-16 text-orange-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Aventuras Radicais</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Trilhas desafiadoras, esportes radicais e atividades emocionantes que vão acelerar seu coração.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-16 h-16 text-blue-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 002 2h2.945M11 3.055V5a2 2 0 002 2h1a2 2 0 002 2 2 2 0 002 2h2.945M15 12.945V15a2 2 0 01-2 2h-1a2 2 0 01-2-2 2 2 0 00-2-2H5.055M12 3.055V5a2 2 0 012 2v1a2 2 0 01-2 2 2 2 0 00-2 2H5.055" />
                  </svg>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Paisagens Únicas</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Explore lugares de tirar o fôlego, desde montanhas majestosas até praias paradisíacas.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-green-100 to-green-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-16 h-16 text-green-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Conexões Genuínas</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Faça amigos para a vida toda, compartilhe experiências incríveis e crie laços que vão além da viagem.
                </p>
              </div>
            </div>
          </div>
          <div className="text-center">
            <button className="text-white px-6 py-3 rounded-lg text-base font-bold transition-all shadow-lg hover:opacity-90" style={{ backgroundColor: '#F6A32A' }}>
              CONHECER PROGRAMAÇÃO
            </button>
          </div>
        </div>
      </section>

      {/* Viagens do Mês Section Mobile */}
      <section className="w-full py-12 bg-white">
        <div className="w-full px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Viagens deste Mês
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Confira nossas aventuras programadas para este mês! Destinos incríveis esperando por você.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {/* Viagem 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://tse4.mm.bing.net/th/id/OIP.3RFYKpLKB4f2B2Il9-D4jAHaDt?rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="Destino 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Praia de Canoa Quebrada</h3>
                <p className="text-gray-600 text-xs mb-2">
                  <span className="font-semibold">Local:</span> Ceará, Brasil
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Uma das praias mais famosas do litoral cearense, com dunas, falésias coloridas e um pôr do sol inesquecível. Aventura e relaxamento em um só lugar!
                </p>
              </div>
            </div>

            {/* Viagem 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://blog.maxmilhas.com.br/wp-content/uploads/2020/02/shutterstock_527144620-1536x1024.jpg"
                  alt="Destino 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Chapada Diamantina</h3>
                <p className="text-gray-600 text-xs mb-2">
                  <span className="font-semibold">Local:</span> Bahia, Brasil
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Paraíso para os amantes de trilhas e cachoeiras. Paisagens deslumbrantes, grutas misteriosas e uma natureza exuberante te esperam nesta aventura única!
                </p>
              </div>
            </div>

            {/* Viagem 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1007901/pexels-photo-1007901.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Destino 3"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Fernando de Noronha</h3>
                <p className="text-gray-600 text-xs mb-2">
                  <span className="font-semibold">Local:</span> Pernambuco, Brasil
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  O arquipélago mais desejado do Brasil! Águas cristalinas, vida marinha abundante e praias paradisíacas. Uma experiência única de mergulho e contato com a natureza.
                </p>
              </div>
            </div>

            {/* Viagem 4 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://tolongedecasa.com/wp-content/uploads/2015/07/8-destinos-para-come%C3%A7ar-uma-viagem-9.jpg"
                  alt="Destino 4"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Lençóis Maranhenses</h3>
                <p className="text-gray-600 text-xs mb-2">
                  <span className="font-semibold">Local:</span> Maranhão, Brasil
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Um verdadeiro deserto com lagoas de água doce! Paisagem única no mundo, com dunas brancas e lagoas azuis que formam um cenário de tirar o fôlego.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vídeos Section Mobile */}
      <section className="w-full py-12 bg-gray-50">
        <div className="w-full px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Experiências reais da SouMais Adventure
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Veja como foram alguns dos nossos passeios! Aventura, diversão e paisagens incríveis. Aqui você sente um pouco do clima dos nossos grupos e dos destinos que visitamos.
            </p>
          </div>
          {/* Carrossel de Vídeos Mobile */}
          <div className="relative">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentVideoIndex * 100}%)` }}
              >
                {videos.map((video) => (
                  <div 
                    key={video.id} 
                    className="w-full flex-shrink-0 px-2"
                  >
                    <div className="w-full rounded-xl overflow-hidden shadow-lg">
                      <iframe
                        width="100%"
                        height="250"
                        src={video.url}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="w-full"
                      ></iframe>
                      <div className="p-3 bg-white">
                        <h3 className="font-semibold text-base text-gray-900">{video.title}</h3>
                        <p className="text-gray-600 text-xs mt-1">
                          {video.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Setas de Navegação Mobile */}
            <button
              onClick={prevVideo}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
              aria-label="Vídeo anterior"
            >
              <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextVideo}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
              aria-label="Próximo vídeo"
            >
              <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            
            {/* Indicadores de posição Mobile */}
            <div className="flex justify-center mt-6 space-x-2">
              {videos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentVideoIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentVideoIndex === index
                      ? 'bg-orange-500 w-6'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Ir para vídeo ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SouMaisAdventure Is Section Mobile */}
      <section ref={featureSectionRef} className="w-full py-12 bg-gray-50">
        <div className="w-full px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            SouMaisAdventure é:
          </h2>
          <div className="space-y-6">
            <div>
              <div className="text-4xl font-bold mb-3" style={{ color: '#F6A32A' }}>
                {String(currentFeature + 1).padStart(2, '0')}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {features[currentFeature].title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {features[currentFeature].description}
              </p>
            </div>
            
            <div className="flex items-center justify-center space-x-2 mb-6">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentFeature(index)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all text-sm ${
                      index === currentFeature
                        ? 'text-white'
                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                    }`}
                    style={index === currentFeature ? { backgroundColor: '#F6A32A' } : {}}
                >
                  {String(index + 1).padStart(2, '0')}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => setCurrentFeature((prev) => (prev === 0 ? features.length - 1 : prev - 1))}
                className="w-12 h-12 rounded-full text-white flex items-center justify-center transition-colors shadow-lg hover:opacity-90"
                style={{ backgroundColor: '#F6A32A' }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setCurrentFeature((prev) => (prev === features.length - 1 ? 0 : prev + 1))}
                className="w-12 h-12 rounded-full text-white flex items-center justify-center transition-colors shadow-lg hover:opacity-90"
                style={{ backgroundColor: '#F6A32A' }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            {/* Imagem da seção */}
            <div className="w-full mt-6">
              <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-lg">
                {featureImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === currentFeature ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <img
                      src={image}
                      alt={features[currentFeature].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Mobile */}
      <footer ref={footerRef} className="w-full bg-gray-900 text-white py-8">
        <div className="w-full px-4">
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img 
                  src="https://i.imgur.com/XXzBfGw.png" 
                  alt="SouMaisAdventure Logo" 
                  className="h-8 w-auto"
                />
                <span className="text-lg font-bold">SouMaisAdventure</span>
              </div>
              <p className="text-sm text-gray-400">
                Transformando sonhos em aventuras inesquecíveis.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-3 text-sm">Contato</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="mailto:agenciaadventureturismo@gmail.com" className="transition-colors" style={{ color: '#F6A32A' }} onMouseEnter={(e) => e.currentTarget.style.color = '#F6A32A'} onMouseLeave={(e) => e.currentTarget.style.color = '#F6A32A'}>
                    agenciaadventureturismo@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+5588996629893" className="transition-colors" style={{ color: '#F6A32A' }} onMouseEnter={(e) => e.currentTarget.style.color = '#F6A32A'} onMouseLeave={(e) => e.currentTarget.style.color = '#F6A32A'}>
                    (88) 9 9662-9893
                  </a>
                </li>
                <li className="flex space-x-4 mt-3">
                  <a 
                    href="https://www.facebook.com/people/Ag%C3%AAncia-Soumaisadventure/61562710636690/?ref=_xav_ig_profile_page_web#" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                    style={{ color: '#F6A32A' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#F6A32A'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#F6A32A'}
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.instagram.com/soumaisadventure?igsh=bDRkaDNkdHUwZmMy" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                    style={{ color: '#F6A32A' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#F6A32A'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#F6A32A'}
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-6 text-center text-xs text-gray-400">
            <p>&copy; 2024 SouMaisAdventure. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Botão WhatsApp Mobile */}
      <a
        href="https://www.whatsapp.com/catalog/558896629893/?app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-400 hover:bg-green-500 shadow-lg transition-all duration-300 flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <img
          src="https://static.vecteezy.com/system/resources/previews/021/495/946/original/whatsapp-logo-icon-free-png.png"
          alt="WhatsApp"
          className="w-10 h-10 object-contain"
        />
      </a>
    </div>
  )
}

export default HomeMobile
