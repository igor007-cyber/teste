import { useState, useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ViagemDetalhesMobile from './ViagemDetalhesMobile'

gsap.registerPlugin(ScrollTrigger)

interface Viagem {
  id: number
  titulo: string
  destino: string
  dataInicio: string
  dataFim: string
  valor: number
  imagem: string
  imagens?: string[]
  descricao: string
  descricaoCompleta?: string
  duracao: string
  grupo?: string
  saida?: string
  inclusoes?: string[]
  pacoteOpcional?: {
    valor: number
    itens: string[]
  }
  parcelamento?: string
  formaPagamento?: string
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

// Dados das viagens (mesmos dados da página de listagem)
const viagens: Viagem[] = [
  {
    id: 1,
    titulo: 'Aventura em São Paulo',
    destino: 'São Paulo',
    dataInicio: '2024-03-15',
    dataFim: '2024-03-18',
    valor: 850,
    imagem: 'https://th.bing.com/th/id/R.fdc9fbd9f681be1c2ef5026005d956b2?rik=4t3ypzKif14jGA&riu=http%3a%2f%2ffoundtheworld.com%2fwp-content%2fuploads%2f2016%2f09%2fSao-Paulo-Brazil-4.jpg&ehk=a%2b%2bpVHfIm%2f4ij7593rvBSVYV3LnjuZYhbDsBmN7LWEs%3d&risl=&pid=ImgRaw&r=0',
    imagens: [
      'https://th.bing.com/th/id/R.fdc9fbd9f681be1c2ef5026005d956b2?rik=4t3ypzKif14jGA&riu=http%3a%2f%2ffoundtheworld.com%2fwp-content%2fuploads%2f2016%2f09%2fSao-Paulo-Brazil-4.jpg&ehk=a%2b%2bpVHfIm%2f4ij7593rvBSVYV3LnjuZYhbDsBmN7LWEs%3d&risl=&pid=ImgRaw&r=0',
      'https://tse3.mm.bing.net/th/id/OIP.y4gjB8aqLcMbz0LItdNeDQHaEo?w=1920&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3'
    ],
    descricao: 'Explore a maior cidade do Brasil com passeios culturais, gastronomia e aventuras urbanas.',
    descricaoCompleta: 'Hora de realizar o sonho de visitar a maior metrópole da América Latina. Conheceremos os principais pontos turísticos de São Paulo, incluindo parques, museus, gastronomia de classe mundial e a vibrante vida noturna paulistana.',
    duracao: '4 dias / 3 noites',
    grupo: 'Viagens Nacionais',
    saida: 'Fortaleza',
    inclusoes: [
      'Passagem aérea e taxas de embarque (Fortaleza - São Paulo - Fortaleza)',
      'Transporte privativo ida e volta (Aeroporto de São Paulo - Hotel - Aeroporto)',
      'Hospedagem em hotel turístico padrão com café da manhã em São Paulo',
      'City Tour privativo de 1 dia pelos principais pontos turísticos',
      'Ingresso para o Museu de Arte de São Paulo (MASP)',
      'Seguro Viagem Nacional',
      'Fotos digitais não profissionais durante a viagem sem custo adicional',
      'Camiseta personalizada',
      'Reunião pré-viagem online com dicas/consultoria',
      'Suporte antes e durante a viagem'
    ],
    pacoteOpcional: {
      valor: 250,
      itens: [
        'Ingresso para o Aquário de São Paulo',
        'Almoço em restaurante típico paulistano durante o City Tour'
      ]
    },
    parcelamento: 'Em até 06x sem juros',
    formaPagamento: 'Via PIX ou boleto bancário concomitante à assinatura do contrato'
  },
  {
    id: 2,
    titulo: 'Paraíso nas Praias',
    destino: 'Litoral Nordestino',
    dataInicio: '2024-04-10',
    dataFim: '2024-04-15',
    valor: 1200,
    imagem: 'https://tse3.mm.bing.net/th/id/OIP.y4gjB8aqLcMbz0LItdNeDQHaEo?w=1920&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3',
    imagens: [
      'https://tse3.mm.bing.net/th/id/OIP.y4gjB8aqLcMbz0LItdNeDQHaEo?w=1920&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3',
      'https://www.infoescola.com/wp-content/uploads/2022/09/fortaleza.jpg'
    ],
    descricao: 'Desfrute de praias paradisíacas com águas cristalinas e areias brancas. Inclui passeios de barco e mergulho.',
    descricaoCompleta: 'Uma experiência única nas mais belas praias do Nordeste brasileiro. Águas cristalinas, areias brancas e muito sol. Inclui passeios de barco, mergulho e momentos de relaxamento em um dos litorais mais bonitos do Brasil.',
    duracao: '6 dias / 5 noites',
    grupo: 'Viagens Nacionais',
    saida: 'Fortaleza',
    inclusoes: [
      'Transporte ida e volta (Fortaleza - Destino - Fortaleza)',
      'Hospedagem em pousada à beira-mar com café da manhã',
      'Passeio de barco com mergulho',
      'Trilha ecológica pelas dunas',
      'Seguro Viagem Nacional',
      'Fotos digitais durante a viagem',
      'Camiseta personalizada',
      'Reunião pré-viagem online',
      'Suporte durante toda a viagem'
    ],
    pacoteOpcional: {
      valor: 300,
      itens: [
        'Passeio de buggy pelas dunas',
        'Almoço em restaurante à beira-mar'
      ]
    },
    parcelamento: 'Em até 06x sem juros',
    formaPagamento: 'Via PIX ou boleto bancário'
  },
  {
    id: 3,
    titulo: 'Fortaleza e Cumbuco',
    destino: 'Fortaleza',
    dataInicio: '2024-05-20',
    dataFim: '2024-05-25',
    valor: 1100,
    imagem: 'https://www.infoescola.com/wp-content/uploads/2022/09/fortaleza.jpg',
    imagens: [
      'https://www.infoescola.com/wp-content/uploads/2022/09/fortaleza.jpg',
      'https://blogdeviagemeturismo.com.br/wp-content/uploads/2023/05/Guaramiranga-CE.jpg'
    ],
    descricao: 'Conheça a capital cearense e as dunas de Cumbuco. Aventuras com buggy, kitesurf e muito mais.',
    descricaoCompleta: 'Explore Fortaleza e as famosas dunas de Cumbuco. Aventuras radicais com buggy, kitesurf e muito mais. Conheça a cultura cearense, a gastronomia local e as praias mais bonitas do estado.',
    duracao: '6 dias / 5 noites',
    grupo: 'Viagens Nacionais',
    saida: 'Fortaleza',
    inclusoes: [
      'Hospedagem em hotel turístico com café da manhã',
      'Transporte para todas as atividades',
      'Passeio de buggy nas dunas de Cumbuco',
      'Aula de kitesurf (iniciantes)',
      'City Tour por Fortaleza',
      'Seguro Viagem Nacional',
      'Fotos digitais',
      'Camiseta personalizada',
      'Reunião pré-viagem',
      'Suporte durante a viagem'
    ],
    pacoteOpcional: {
      valor: 350,
      itens: [
        'Passeio de lancha',
        'Almoço em restaurante típico cearense'
      ]
    },
    parcelamento: 'Em até 06x sem juros',
    formaPagamento: 'Via PIX ou boleto bancário'
  },
  {
    id: 4,
    titulo: 'Serra de Guaramiranga',
    destino: 'Guaramiranga',
    dataInicio: '2024-06-15',
    dataFim: '2024-06-18',
    valor: 750,
    imagem: 'https://blogdeviagemeturismo.com.br/wp-content/uploads/2023/05/Guaramiranga-CE.jpg',
    imagens: [
      'https://blogdeviagemeturismo.com.br/wp-content/uploads/2023/05/Guaramiranga-CE.jpg',
      'https://conteudo.imguol.com.br/c/entretenimento/d9/2020/02/14/vista-aerea-de-recife-pernambuco-1581687065478_v2_1920x1383.jpg'
    ],
    descricao: 'Trilhas ecológicas na serra cearense com clima ameno, cachoeiras e contato com a natureza.',
    descricaoCompleta: 'Fuja do calor e desfrute do clima ameno da serra cearense. Trilhas ecológicas, cachoeiras, contato com a natureza e muito ar puro. Uma experiência única de ecoturismo e relaxamento.',
    duracao: '4 dias / 3 noites',
    grupo: 'Viagens Nacionais',
    saida: 'Fortaleza',
    inclusoes: [
      'Transporte ida e volta (Fortaleza - Guaramiranga - Fortaleza)',
      'Hospedagem em pousada ecológica com café da manhã',
      'Trilhas guiadas pela serra',
      'Visita a cachoeiras',
      'Seguro Viagem Nacional',
      'Fotos digitais',
      'Camiseta personalizada',
      'Reunião pré-viagem',
      'Suporte durante a viagem'
    ],
    pacoteOpcional: {
      valor: 200,
      itens: [
        'Almoço em restaurante típico da serra',
        'Visita a fazenda de café'
      ]
    },
    parcelamento: 'Em até 06x sem juros',
    formaPagamento: 'Via PIX ou boleto bancário'
  },
  {
    id: 5,
    titulo: 'Recife e Olinda',
    destino: 'Recife',
    dataInicio: '2024-07-10',
    dataFim: '2024-07-14',
    valor: 980,
    imagem: 'https://conteudo.imguol.com.br/c/entretenimento/d9/2020/02/14/vista-aerea-de-recife-pernambuco-1581687065478_v2_1920x1383.jpg',
    imagens: [
      'https://conteudo.imguol.com.br/c/entretenimento/d9/2020/02/14/vista-aerea-de-recife-pernambuco-1581687065478_v2_1920x1383.jpg',
      'https://th.bing.com/th/id/R.fdc9fbd9f681be1c2ef5026005d956b2?rik=4t3ypzKif14jGA&riu=http%3a%2f%2ffoundtheworld.com%2fwp-content%2fuploads%2f2016%2f09%2fSao-Paulo-Brazil-4.jpg&ehk=a%2b%2bpVHfIm%2f4ij7593rvBSVYV3LnjuZYhbDsBmN7LWEs%3d&risl=&pid=ImgRaw&r=0'
    ],
    descricao: 'História, cultura e praias em Recife e Olinda. Conheça o centro histórico e as belezas naturais.',
    descricaoCompleta: 'História, cultura e praias em Recife e Olinda. Conheça o centro histórico de Olinda, patrimônio da humanidade, as praias de Recife e a rica cultura pernambucana.',
    duracao: '5 dias / 4 noites',
    grupo: 'Viagens Nacionais',
    saida: 'Fortaleza',
    inclusoes: [
      'Passagem aérea e taxas (Fortaleza - Recife - Fortaleza)',
      'Transporte privativo (Aeroporto - Hotel - Aeroporto)',
      'Hospedagem em hotel turístico com café da manhã',
      'City Tour por Recife e Olinda',
      'Ingresso para o Instituto Ricardo Brennand',
      'Seguro Viagem Nacional',
      'Fotos digitais',
      'Camiseta personalizada',
      'Reunião pré-viagem',
      'Suporte durante a viagem'
    ],
    pacoteOpcional: {
      valor: 280,
      itens: [
        'Almoço em restaurante típico pernambucano',
        'Show de frevo'
      ]
    },
    parcelamento: 'Em até 06x sem juros',
    formaPagamento: 'Via PIX ou boleto bancário'
  }
]

function ViagemDetalhes() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [isMobile, setIsMobile] = useState(false)
  const [imagemAtual, setImagemAtual] = useState(0)
  
  const headerRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  
  // Buscar viagem pelo slug do destino
  const viagem = viagens.find(v => createSlug(v.destino) === id)
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  useEffect(() => {
    if (!viagem) {
      navigate('/viagens')
      return
    }
    
    // Animações GSAP
    if (headerRef.current) {
      gsap.set(headerRef.current, { y: -100, opacity: 0 })
      gsap.to(headerRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
      })
    }
    
    if (contentRef.current) {
      gsap.set(contentRef.current, { opacity: 0 })
      gsap.to(contentRef.current, {
        opacity: 1,
        duration: 0.8,
        delay: 0.3,
        ease: "power2.out"
      })
    }
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [viagem, navigate])
  
  if (isMobile) {
    return <ViagemDetalhesMobile />
  }
  
  if (!viagem) {
    return null
  }
  
  const imagens = viagem.imagens || [viagem.imagem]
  
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Header - Mesmo estilo da Home */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 shadow-sm w-full" style={{ backgroundColor: '#F6A32A' }}>
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src="https://i.imgur.com/XXzBfGw.png" 
                alt="SouMaisAdventure Logo" 
                className="h-20 w-auto"
              />
              <span className="text-2xl font-bold text-white">SouMaisAdventure</span>
            </Link>

            {/* Navigation Menu Desktop */}
            <nav className="flex items-center space-x-8">
              <Link to="/" className="text-white hover:text-gray-200 font-medium transition-colors">Home</Link>
              <a href="#" className="text-white hover:text-gray-200 font-medium transition-colors">Sobre</a>
              <Link to="/viagens" className="text-white hover:text-gray-200 font-medium transition-colors">Viagens</Link>
              <Link to="/login" className="text-white hover:text-gray-200 font-medium transition-colors">Login</Link>
              <Link to="/cadastro" className="text-white hover:text-gray-200 font-medium transition-colors">Cadastro</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <div className="pt-20" ref={contentRef}>
        {/* Header da Viagem */}
        <div className="w-full py-8 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#1E40AF' }}>
          <div className="w-full max-w-[1920px] mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white uppercase mb-2 text-center">
              {viagem.titulo}
            </h1>
            {viagem.grupo && viagem.saida && (
              <p className="text-white text-center">
                GRUPO: {viagem.grupo} | SAÍDA: {viagem.saida}
              </p>
            )}
          </div>
        </div>

        {/* Conteúdo da Viagem */}
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Lado Esquerdo - Detalhes */}
            <div className="lg:w-2/3">
              {/* Galeria de Imagens */}
              {imagens.length > 0 && (
                <div className="mb-8">
                  <div className="relative w-full h-96 rounded-lg overflow-hidden mb-4">
                    <img
                      src={imagens[imagemAtual]}
                      alt={viagem.titulo}
                      className="w-full h-full object-cover"
                    />
                    {imagens.length > 1 && (
                      <>
                        <button
                          onClick={() => setImagemAtual((prev) => (prev === 0 ? imagens.length - 1 : prev - 1))}
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={() => setImagemAtual((prev) => (prev === imagens.length - 1 ? 0 : prev + 1))}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </>
                    )}
                  </div>
                  {imagens.length > 1 && (
                    <div className="flex gap-2 justify-center">
                      {imagens.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setImagemAtual(index)}
                          className={`h-3 rounded-full transition-all ${
                            index === imagemAtual ? 'bg-orange-500 w-8' : 'bg-gray-300 w-3'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Descrição */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-black mb-4">
                  {viagem.duracao}
                </h2>
                <p className="text-black text-lg leading-relaxed">
                  {viagem.descricaoCompleta || viagem.descricao}
                </p>
              </div>

              {/* Inclusões */}
              {viagem.inclusoes && viagem.inclusoes.length > 0 && (
                <div className="mb-8">
                  <div className="py-4 px-6 mb-4 rounded-lg" style={{ backgroundColor: '#F6A32A' }}>
                    <h3 className="text-2xl font-bold text-white uppercase">
                      INCLUSO NO PACOTE
                    </h3>
                  </div>
                  <ol className="list-decimal list-inside space-y-3 text-black text-lg">
                    {viagem.inclusoes.map((inclusao, index) => (
                      <li key={index} className="pl-2">{inclusao}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            {/* Lado Direito - Preço e Ações */}
            <div className="lg:w-1/3">
              <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
                {/* Período */}
                <div className="mb-6">
                  <p className="text-black font-semibold mb-2">Período:</p>
                  <p className="text-black">
                    {new Date(viagem.dataInicio).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })} até {new Date(viagem.dataFim).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>

                {/* Valor */}
                <div className="mb-6">
                  <p className="text-black font-semibold mb-2">Valor promocional do pacote:</p>
                  <p className="text-4xl font-bold mb-1" style={{ color: '#F6A32A' }}>
                    R$ {viagem.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <p className="text-black text-sm">por pessoa</p>
                </div>

                {/* Condições Comerciais */}
                {viagem.parcelamento && (
                  <div className="mb-6">
                    <button className="w-full px-4 py-3 rounded-lg font-semibold text-white mb-4 transition-colors hover:opacity-90" style={{ backgroundColor: '#1E40AF' }}>
                      Condições Comerciais
                    </button>
                    <p className="text-black text-sm mb-2">
                      Parcelamento promocional no cartão de crédito:
                    </p>
                    <p className="text-black font-semibold mb-4">
                      {viagem.parcelamento}
                    </p>
                    <p className="text-black text-sm mb-2">À vista:</p>
                    <p className="text-black text-sm">
                      {viagem.formaPagamento}
                    </p>
                  </div>
                )}

                {/* Pacote Opcional */}
                {viagem.pacoteOpcional && (
                  <div className="mb-6 pb-6 border-b border-gray-300">
                    <p className="text-black font-semibold mb-2">
                      Valor do pacote opcional: <span style={{ color: '#F6A32A' }}>R$ {viagem.pacoteOpcional.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> por pessoa
                    </p>
                    <p className="text-black text-sm mb-2">Itens do pacote opcional:</p>
                    <ol className="list-decimal list-inside space-y-1 text-black text-sm">
                      {viagem.pacoteOpcional.itens.map((item, index) => (
                        <li key={index} className="pl-2">{item}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Botões de Ação */}
                <div className="space-y-4">
                  <div className="py-4 px-6 rounded-lg" style={{ backgroundColor: '#F6A32A' }}>
                    <h4 className="text-white font-bold uppercase mb-2 text-center">
                      QUER FECHAR O PACOTE?
                    </h4>
                    <p className="text-white text-sm text-center mb-4">
                      Clique abaixo para realizar seu cadastro e garantir sua vaga.
                    </p>
                    <Link
                      to="/cadastro"
                      className="block w-full px-4 py-3 rounded-lg font-semibold text-white text-center transition-colors hover:opacity-90"
                      style={{ backgroundColor: '#F6A32A', border: '2px solid white' }}
                    >
                      Fazer meu cadastro
                    </Link>
                  </div>

                  <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-black text-sm mb-4">
                      Caso tenha ficado com alguma dúvida sobre o pacote e deseje falar com uma de nossas atendentes é só clicar no botão abaixo:
                    </p>
                    <a
                      href="https://wa.me/5585999999999"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full px-4 py-3 rounded-lg font-semibold text-white text-center transition-colors hover:opacity-90"
                      style={{ backgroundColor: '#25D366' }}
                    >
                      Falar no WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViagemDetalhes

