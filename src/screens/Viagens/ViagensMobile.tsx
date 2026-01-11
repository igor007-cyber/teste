import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Viagem {
  id: number
  titulo: string
  destino: string
  dataInicio: string
  dataFim: string
  valor: number
  imagem: string
  descricao: string
  duracao: string
}

// Função para criar slug a partir do destino
const createSlug = (destino: string): string => {
  return destino
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove acentos
    .replace(/[^a-z0-9]+/g, '-') // Substitui espaços e caracteres especiais por hífen
    .replace(/^-+|-+$/g, '') // Remove hífens do início e fim
}

function ViagensMobile() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedDestino, setSelectedDestino] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const viagensRef = useRef<HTMLDivElement>(null)
  
  // Dados das viagens
  const viagens: Viagem[] = [
    {
      id: 1,
      titulo: 'Aventura em São Paulo',
      destino: 'São Paulo',
      dataInicio: '2024-03-15',
      dataFim: '2024-03-18',
      valor: 850,
      imagem: 'https://th.bing.com/th/id/R.fdc9fbd9f681be1c2ef5026005d956b2?rik=4t3ypzKif14jGA&riu=http%3a%2f%2ffoundtheworld.com%2fwp-content%2fuploads%2f2016%2f09%2fSao-Paulo-Brazil-4.jpg&ehk=a%2b%2bpVHfIm%2f4ij7593rvBSVYV3LnjuZYhbDsBmN7LWEs%3d&risl=&pid=ImgRaw&r=0',
      descricao: 'Explore a maior cidade do Brasil com passeios culturais, gastronomia e aventuras urbanas.',
      duracao: '4 dias / 3 noites'
    },
    {
      id: 2,
      titulo: 'Paraíso nas Praias',
      destino: 'Litoral Nordestino',
      dataInicio: '2024-04-10',
      dataFim: '2024-04-15',
      valor: 1200,
      imagem: 'https://tse3.mm.bing.net/th/id/OIP.y4gjB8aqLcMbz0LItdNeDQHaEo?w=1920&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3',
      descricao: 'Desfrute de praias paradisíacas com águas cristalinas e areias brancas. Inclui passeios de barco e mergulho.',
      duracao: '6 dias / 5 noites'
    },
    {
      id: 3,
      titulo: 'Fortaleza e Cumbuco',
      destino: 'Fortaleza',
      dataInicio: '2024-05-20',
      dataFim: '2024-05-25',
      valor: 1100,
      imagem: 'https://www.infoescola.com/wp-content/uploads/2022/09/fortaleza.jpg',
      descricao: 'Conheça a capital cearense e as dunas de Cumbuco. Aventuras com buggy, kitesurf e muito mais.',
      duracao: '6 dias / 5 noites'
    },
    {
      id: 4,
      titulo: 'Serra de Guaramiranga',
      destino: 'Guaramiranga',
      dataInicio: '2024-06-15',
      dataFim: '2024-06-18',
      valor: 750,
      imagem: 'https://blogdeviagemeturismo.com.br/wp-content/uploads/2023/05/Guaramiranga-CE.jpg',
      descricao: 'Trilhas ecológicas na serra cearense com clima ameno, cachoeiras e contato com a natureza.',
      duracao: '4 dias / 3 noites'
    },
    {
      id: 5,
      titulo: 'Recife e Olinda',
      destino: 'Recife',
      dataInicio: '2024-07-10',
      dataFim: '2024-07-14',
      valor: 980,
      imagem: 'https://conteudo.imguol.com.br/c/entretenimento/d9/2020/02/14/vista-aerea-de-recife-pernambuco-1581687065478_v2_1920x1383.jpg',
      descricao: 'História, cultura e praias em Recife e Olinda. Conheça o centro histórico e as belezas naturais.',
      duracao: '5 dias / 4 noites'
    }
  ]
  
  // Destinos únicos para filtro
  const destinos = Array.from(new Set(viagens.map(v => v.destino)))
  
  // Filtrar viagens
  const viagensFiltradas = viagens.filter(viagem => {
    const matchSearch = viagem.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       viagem.destino.toLowerCase().includes(searchTerm.toLowerCase())
    const matchDate = !selectedDate || (viagem.dataInicio >= selectedDate)
    const matchDestino = !selectedDestino || viagem.destino === selectedDestino
    
    return matchSearch && matchDate && matchDestino
  })

  // Animações GSAP
  useEffect(() => {
    // Animação do Header
    if (headerRef.current) {
      gsap.set(headerRef.current, { y: -100, opacity: 0 })
      gsap.to(headerRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
      })
    }

    // Animação da Imagem
    if (imageRef.current) {
      gsap.set(imageRef.current, { y: 50, opacity: 0 })
      gsap.to(imageRef.current, {
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
      })
    }

    // Animação do Título
    if (titleRef.current) {
      gsap.set(titleRef.current, { y: 50, opacity: 0 })
      gsap.to(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
      })
    }

    // Animação das Viagens
    if (viagensRef.current) {
      const cards = viagensRef.current.querySelectorAll('.viagem-card')
      cards.forEach((card, index) => {
        gsap.set(card, { y: 50, opacity: 0 })
        gsap.to(card, {
          scrollTrigger: {
            trigger: card as Element,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: index * 0.1,
          ease: "power3.out"
        })
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [viagensFiltradas])

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Header Mobile */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 shadow-sm w-full" style={{ backgroundColor: '#ffa50c' }}>
        <div className="w-full px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <img 
                src="https://i.imgur.com/XXzBfGw.png" 
                alt="SouMaisAdventure Logo" 
                className="h-12 w-auto"
              />
              <span className="text-lg font-bold text-white">SouMaisAdventure</span>
            </div>

            {/* Menu Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white p-2"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Menu Mobile Dropdown */}
          {menuOpen && (
            <nav className="mt-4 pb-4 space-y-3">
              <Link to="/" className="block text-white hover:text-gray-200 font-medium transition-colors py-2" onClick={() => setMenuOpen(false)}>Home</Link>
              <a href="#" className="block text-white hover:text-gray-200 font-medium transition-colors py-2" onClick={() => setMenuOpen(false)}>Sobre</a>
              <Link to="/viagens" className="block text-white hover:text-gray-200 font-medium transition-colors py-2" onClick={() => setMenuOpen(false)}>Viagens</Link>
              <Link to="/login" className="block text-white hover:text-gray-200 font-medium transition-colors py-2" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/cadastro" className="block text-white hover:text-gray-200 font-medium transition-colors py-2" onClick={() => setMenuOpen(false)}>Cadastro</Link>
            </nav>
          )}
        </div>
      </header>

      {/* Conteúdo Principal */}
      <div className="pt-20">
        {/* Imagem abaixo do menu */}
        <div className="w-full">
          <img 
            ref={imageRef}
            src="https://i.imgur.com/iPkCEvt.png" 
            alt="Estatísticas SouMais Adventure" 
            className="w-full h-auto block"
          />
        </div>

        {/* Seção de Viagens */}
        <section className="w-full py-12 bg-gradient-to-b from-white to-gray-50">
          <div className="w-full px-4">
            {/* Título */}
            <div className="text-center mb-8">
              <h2 
                ref={titleRef}
                className="text-3xl font-bold text-gray-900 mb-4"
                style={{ color: '#1F2937' }}
              >
                Nossas Viagens esse ano, vem você participar
              </h2>
            </div>

            {/* Botão para mostrar/ocultar filtros */}
            <div className="mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="w-full px-4 py-3 rounded-lg font-semibold text-white flex items-center justify-center"
                style={{ backgroundColor: '#F6A32A' }}
              >
                {showFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}
                <svg className={`w-5 h-5 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Filtros - Colapsável */}
            {showFilters && (
              <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
                {/* Buscador */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-black mb-2">
                    Buscar
                  </label>
                  <input
                    type="text"
                    placeholder="Digite o destino ou viagem..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-black"
                  />
                </div>

                {/* Filtro de Data */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-black mb-2">
                    Data Mínima
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-black"
                  />
                </div>

                {/* Filtro de Destino */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-black mb-2">
                    Destino
                  </label>
                  <select
                    value={selectedDestino}
                    onChange={(e) => setSelectedDestino(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-black"
                  >
                    <option value="">Todos os destinos</option>
                    {destinos.map(destino => (
                      <option key={destino} value={destino}>{destino}</option>
                    ))}
                  </select>
                </div>

                {/* Botão Limpar Filtros */}
                {(searchTerm || selectedDate || selectedDestino) && (
                  <button
                    onClick={() => {
                      setSearchTerm('')
                      setSelectedDate('')
                      setSelectedDestino('')
                    }}
                    className="w-full px-4 py-2 bg-gray-200 text-black rounded-lg hover:bg-gray-300 transition-colors font-medium"
                  >
                    Limpar Filtros
                  </button>
                )}
              </div>
            )}

            {/* Lista de Viagens */}
            <div ref={viagensRef} className="space-y-6">
              {viagensFiltradas.length > 0 ? (
                viagensFiltradas.map(viagem => (
                   <Link
                     key={viagem.id}
                     to={`/viagens/${createSlug(viagem.destino)}`}
                     className="viagem-card bg-white rounded-lg shadow-lg overflow-hidden block"
                   >
                    {/* Imagem */}
                    <div className="w-full h-48">
                      <img
                        src={viagem.imagem}
                        alt={viagem.titulo}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Informações */}
                    <div className="p-4">
                      <h3 className="text-xl font-bold text-black mb-2">
                        {viagem.titulo}
                      </h3>
                      <p className="text-black mb-4 text-sm">
                        {viagem.descricao}
                      </p>
                      
                      {/* Detalhes */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-black text-sm">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="font-medium">{viagem.destino}</span>
                        </div>
                        <div className="flex items-center text-black text-sm">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span>{new Date(viagem.dataInicio).toLocaleDateString('pt-BR')} - {new Date(viagem.dataFim).toLocaleDateString('pt-BR')}</span>
                        </div>
                        <div className="flex items-center text-black text-sm">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{viagem.duracao}</span>
                        </div>
                      </div>

                      {/* Preço e Botão */}
                      <div className="pt-4 border-t border-gray-200">
                        <div className="mb-3">
                          <span className="text-2xl font-bold" style={{ color: '#F6A32A' }}>
                            R$ {viagem.valor.toFixed(2)}
                          </span>
                          <span className="text-black text-xs ml-2">por pessoa</span>
                        </div>
                         <Link
                           to={`/viagens/${createSlug(viagem.destino)}`}
                           className="w-full px-4 py-2 rounded-lg font-semibold text-white transition-colors text-center block"
                           style={{ backgroundColor: '#F6A32A' }}
                         >
                           Ver Detalhes
                         </Link>
                       </div>
                     </div>
                   </Link>
                ))
              ) : (
                <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                  <p className="text-black">
                    Nenhuma viagem encontrada com os filtros selecionados.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="w-full bg-gray-900 text-white py-12">
        <div className="w-full px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img 
                  src="https://i.imgur.com/XXzBfGw.png" 
                  alt="SouMaisAdventure Logo" 
                  className="h-10 w-auto"
                />
                <span className="text-xl font-bold">SouMaisAdventure</span>
              </div>
              <p className="text-gray-400 text-sm">
                Transformando sonhos em aventuras inesquecíveis ao redor do mundo.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/" className="transition-colors" style={{ color: '#F6A32A' }}>Home</Link></li>
                <li><a href="#" className="transition-colors" style={{ color: '#F6A32A' }}>Sobre</a></li>
                <li><Link to="/viagens" className="transition-colors" style={{ color: '#F6A32A' }}>Viagens</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Conta</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/login" className="transition-colors" style={{ color: '#F6A32A' }}>Login</Link></li>
                <li><Link to="/cadastro" className="transition-colors" style={{ color: '#F6A32A' }}>Cadastro</Link></li>
                <li><a href="#" className="transition-colors" style={{ color: '#F6A32A' }}>Minhas Viagens</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="mailto:agenciaadventureturismo@gmail.com" className="transition-colors" style={{ color: '#F6A32A' }}>
                    agenciaadventureturismo@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+5588996629893" className="transition-colors" style={{ color: '#F6A32A' }}>
                    (88) 9 9662-9893
                  </a>
                </li>
                <li className="flex space-x-4 mt-4">
                  <a 
                    href="https://www.facebook.com/people/Ag%C3%AAncia-Soumaisadventure/61562710636690/?ref=_xav_ig_profile_page_web#" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                    style={{ color: '#F6A32A' }}
                    aria-label="Curta nossa página no Facebook"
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
                    aria-label="Siga-nos no Instagram"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 SouMaisAdventure. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Botão Fixo do WhatsApp */}
      <a
        href="https://www.whatsapp.com/catalog/558896629893/?app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-green-400 hover:bg-green-400 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group animate-bounce hover:animate-none"
        aria-label="Fale conosco no WhatsApp"
      >
        <img
          src="https://static.vecteezy.com/system/resources/previews/021/495/946/original/whatsapp-logo-icon-free-png.png"
          alt="WhatsApp"
          className="w-12 h-12 object-contain"
        />
      </a>
    </div>
  )
}

export default ViagensMobile

