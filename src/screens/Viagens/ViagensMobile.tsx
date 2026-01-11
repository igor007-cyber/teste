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
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 shadow-sm w-full" style={{ backgroundColor: '#F6A32A' }}>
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
    </div>
  )
}

export default ViagensMobile

