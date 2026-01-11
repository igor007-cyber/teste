import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Chart from 'react-apexcharts'
import { adminAPI, postagemAPI, uploadAPI } from '../../service/api'
import DashboardMobile from './DashboardMobile'

type Periodo = 'dia' | 'semana' | 'mes'

interface Usuario {
  id: number
  nome_completo: string
  email: string
  celular?: string | null
  data_nascimento: string
  cidade?: string | null
  estado?: string | null
  created_at: string
}

interface Parada {
  id?: number
  nome: string
  descricao?: string
  ordem?: number
}

interface Midia {
  id?: number
  url: string
  tipo: 'foto' | 'video'
  ordem?: number
}

interface Postagem {
  id: number
  titulo: string
  data_inicio: string
  data_fim: string
  observacoes?: string | null
  valor?: number | null
  importante: boolean
  paradas?: Parada[]
  midias?: Midia[]
  created_at: string
  updated_at?: string
}

function Dashboard() {
  const navigate = useNavigate()
  const [isMobile, setIsMobile] = useState(false)
  const [activeMenu, setActiveMenu] = useState<'analise' | 'clientes' | 'postagens'>('analise')
  const [periodo, setPeriodo] = useState<Periodo>('dia')
  const [dadosGrafico, setDadosGrafico] = useState<{ periodo: string; quantidade: number }[]>([])
  const [clientes, setClientes] = useState<Usuario[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  
  // Estados para postagens
  const [postagens, setPostagens] = useState<Postagem[]>([])
  const [searchTermPostagens, setSearchTermPostagens] = useState('')
  const [pagePostagens, setPagePostagens] = useState(1)
  const [totalPagesPostagens, setTotalPagesPostagens] = useState(1)
  const [showFormPostagem, setShowFormPostagem] = useState(false)
  const [postagemEditando, setPostagemEditando] = useState<Postagem | null>(null)
  const [formData, setFormData] = useState({
    titulo: '',
    data_inicio: '',
    data_fim: '',
    observacoes: '',
    valor: '',
    importante: false,
    paradas: [] as Parada[],
    midias: [] as Midia[]
  })

  // Verificar autenticação e role
  useEffect(() => {
    const token = localStorage.getItem('token')
    const userStr = localStorage.getItem('user')
    
    if (!token || !userStr) {
      navigate('/login')
      return
    }
    
    try {
      const user = JSON.parse(userStr)
      if (user.role !== 'ADMIN') {
        // Se não for admin, redireciona para home
        navigate('/')
      }
    } catch (error) {
      console.error('Erro ao verificar usuário:', error)
      navigate('/login')
    }
  }, [navigate])

  const carregarDadosGrafico = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getCadastrosPorPeriodo(periodo)
      setDadosGrafico(response.data)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
      alert('Erro ao carregar dados. Verifique se você está logado como administrador.')
    } finally {
      setLoading(false)
    }
  }

  const carregarClientes = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getUsuarios({ 
        page, 
        limit: 10, 
        search: searchTerm || undefined 
      })
      setClientes(response.data.usuarios)
      setTotalPages(response.data.pagination.totalPages)
    } catch (error) {
      console.error('Erro ao carregar clientes:', error)
      alert('Erro ao carregar clientes. Verifique se você está logado como administrador.')
    } finally {
      setLoading(false)
    }
  }

  const carregarPostagens = async () => {
    try {
      setLoading(true)
      const response = await postagemAPI.listarPostagens({ 
        page: pagePostagens, 
        limit: 10, 
        search: searchTermPostagens || undefined 
      })
      setPostagens(response.data.postagens)
      setTotalPagesPostagens(response.data.pagination.totalPages)
    } catch (error) {
      console.error('Erro ao carregar postagens:', error)
      alert('Erro ao carregar postagens. Verifique se você está logado como administrador.')
    } finally {
      setLoading(false)
    }
  }

  // Carregar dados do gráfico
  useEffect(() => {
    if (activeMenu === 'analise') {
      carregarDadosGrafico()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMenu, periodo])

  // Carregar clientes
  useEffect(() => {
    if (activeMenu === 'clientes') {
      carregarClientes()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMenu, page, searchTerm])

  // Carregar postagens
  useEffect(() => {
    if (activeMenu === 'postagens') {
      carregarPostagens()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMenu, pagePostagens, searchTermPostagens])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (isMobile) {
    return <DashboardMobile />
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString('pt-BR')
  }

  const formatarMoeda = (valor: number | null | undefined) => {
    if (!valor) return '-'
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor)
  }

  const handleNovaPostagem = () => {
    setPostagemEditando(null)
    setFormData({
      titulo: '',
      data_inicio: '',
      data_fim: '',
      observacoes: '',
      valor: '',
      importante: false,
      paradas: [],
      midias: []
    })
    setShowFormPostagem(true)
  }

  const handleEditarPostagem = (postagem: Postagem) => {
    setPostagemEditando(postagem)
    setFormData({
      titulo: postagem.titulo,
      data_inicio: postagem.data_inicio,
      data_fim: postagem.data_fim,
      observacoes: postagem.observacoes || '',
      valor: postagem.valor?.toString() || '',
      importante: postagem.importante,
      paradas: postagem.paradas || [],
      midias: postagem.midias || []
    })
    setShowFormPostagem(true)
  }

  const handleSalvarPostagem = async () => {
    try {
      setLoading(true)
      const data = {
        titulo: formData.titulo,
        data_inicio: formData.data_inicio,
        data_fim: formData.data_fim,
        observacoes: formData.observacoes || undefined,
        valor: formData.valor ? parseFloat(formData.valor) : undefined,
        importante: formData.importante,
        paradas: formData.paradas,
        midias: formData.midias
      }

      if (postagemEditando) {
        await postagemAPI.atualizarPostagem(postagemEditando.id, data)
        alert('Postagem atualizada com sucesso!')
      } else {
        await postagemAPI.criarPostagem(data)
        alert('Postagem criada com sucesso!')
      }

      setShowFormPostagem(false)
      carregarPostagens()
    } catch (error) {
      console.error('Erro ao salvar postagem:', error)
      const errorMessage = error instanceof Error ? error.message : 'Erro ao salvar postagem'
      alert(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleDeletarPostagem = async (id: number) => {
    if (!confirm('Tem certeza que deseja deletar esta postagem?')) return

    try {
      setLoading(true)
      await postagemAPI.deletarPostagem(id)
      alert('Postagem deletada com sucesso!')
      carregarPostagens()
    } catch (error) {
      console.error('Erro ao deletar postagem:', error)
      const errorMessage = error instanceof Error ? error.message : 'Erro ao deletar postagem'
      alert(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const adicionarParada = () => {
    setFormData({
      ...formData,
      paradas: [...formData.paradas, { nome: '', descricao: '', ordem: formData.paradas.length }]
    })
  }

  const removerParada = (index: number) => {
    setFormData({
      ...formData,
      paradas: formData.paradas.filter((_, i) => i !== index)
    })
  }

  const atualizarParada = (index: number, campo: keyof Parada, valor: string) => {
    const novasParadas = [...formData.paradas]
    novasParadas[index] = { ...novasParadas[index], [campo]: valor }
    setFormData({ ...formData, paradas: novasParadas })
  }

  const adicionarMidia = () => {
    setFormData({
      ...formData,
      midias: [...formData.midias, { url: '', tipo: 'foto', ordem: formData.midias.length }]
    })
  }

  const removerMidia = (index: number) => {
    setFormData({
      ...formData,
      midias: formData.midias.filter((_, i) => i !== index)
    })
  }

  const atualizarMidia = (index: number, campo: keyof Midia, valor: string | 'foto' | 'video') => {
    const novasMidias = [...formData.midias]
    novasMidias[index] = { ...novasMidias[index], [campo]: valor }
    setFormData({ ...formData, midias: novasMidias })
  }

  const handleUploadFile = async (file: File, index: number) => {
    try {
      setLoading(true)
      const response = await uploadAPI.uploadFile(file)
      atualizarMidia(index, 'url', response.data.url)
      atualizarMidia(index, 'tipo', response.data.tipo)
      alert('Arquivo enviado com sucesso!')
    } catch (error) {
      console.error('Erro ao fazer upload:', error)
      const errorMessage = error instanceof Error ? error.message : 'Erro ao fazer upload do arquivo'
      alert(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Configuração do gráfico ApexCharts (tipo bar)
  const chartOptions = {
    chart: {
      height: 350,
      type: 'bar' as const,
      toolbar: {
        show: false
      }
    },
    plotOptions: {
      bar: {
        borderRadius: 10,
        dataLabels: {
          position: 'top' as const, // top, center, bottom
        },
      }
    },
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val.toString();
      },
      offsetY: -20,
      style: {
        fontSize: '12px',
        colors: ["#304758"]
      }
    },
    xaxis: {
      categories: dadosGrafico.map(item => item.periodo),
      position: 'top' as const,
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      crosshairs: {
        fill: {
          type: 'gradient' as const,
          gradient: {
            colorFrom: '#D8E3F0',
            colorTo: '#BED1E6',
            stops: [0, 100],
            opacityFrom: 0.4,
            opacityTo: 0.5,
          }
        }
      },
      tooltip: {
        enabled: true,
      },
      labels: {
        style: {
          colors: '#6b7280'
        }
      }
    },
    yaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: true,
        formatter: function (val: number) {
          return val.toString();
        },
        style: {
          colors: '#6b7280'
        }
      }
    },
    title: {
      text: periodo === 'dia' 
        ? 'Cadastros por Dia' 
        : periodo === 'semana' 
        ? 'Cadastros por Semana' 
        : 'Cadastros por Mês',
      floating: true,
      offsetY: 330,
      align: 'center' as const,
      style: {
        color: '#444',
        fontSize: '16px',
        fontWeight: 600
      }
    },
    colors: ['#ea580c'],
    tooltip: {
      theme: 'light',
      y: {
        formatter: (value: number) => `${value} cadastros`
      }
    },
    grid: {
      show: true,
      borderColor: '#f3f3f3',
      strokeDashArray: 3
    }
  }
  
  const chartSeries = [{
    name: 'Cadastros',
    data: dadosGrafico.map(item => item.quantidade)
  }]

  return (
    <>
      <style>{`
        .dashboard-container,
        .dashboard-container * {
          font-family: 'Times New Roman', Times, serif !important;
        }
      `}</style>
      <div className="min-h-screen bg-gray-50 dashboard-container" style={{ fontFamily: '"Times New Roman", Times, serif' } as React.CSSProperties}>
      {/* Header */}
      <header className="shadow-sm" style={{ backgroundColor: '#F6A32A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <img 
                src="https://i.imgur.com/XXzBfGw.png" 
                alt="SouMaisAdventure Logo" 
                className="h-15 w-auto"
              />
              <h1 className="text-xl font-bold text-white">SouMaisAdventure</h1>
              <span className="text-white/80">|</span>
              <span className="text-white font-medium">ADMIN</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex relative h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg border-r border-gray-200 h-full">
          <div className="flex flex-col h-full">
            {/* Navegação */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              <button
                onClick={() => setActiveMenu('analise')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeMenu === 'analise'
                    ? 'font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                style={activeMenu === 'analise' ? { backgroundColor: '#F6A32A20', color: '#F6A32A' } : {}}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Análise de Dados</span>
              </button>
              <button
                onClick={() => setActiveMenu('clientes')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeMenu === 'clientes'
                    ? 'font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                style={activeMenu === 'clientes' ? { backgroundColor: '#F6A32A20', color: '#F6A32A' } : {}}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span>Clientes</span>
              </button>
              <button
                onClick={() => setActiveMenu('postagens')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeMenu === 'postagens'
                    ? 'font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                style={activeMenu === 'postagens' ? { backgroundColor: '#F6A32A20', color: '#F6A32A' } : {}}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Postagens</span>
              </button>
            </nav>

            {/* Botão de Sair (parte inferior) */}
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 text-white rounded-lg transition-colors font-medium flex items-center justify-center space-x-2 hover:opacity-90"
                style={{ backgroundColor: '#F6A32A' }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Sair e Ir para Home</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {activeMenu === 'analise' && (
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Análise de Dados</h2>
                <p className="text-gray-600">Visualize os cadastros por período</p>
              </div>

              {/* Filtros de Período */}
              <div className="mb-6 flex space-x-4">
                <button
                  onClick={() => setPeriodo('dia')}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    periodo === 'dia'
                      ? 'text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                  style={periodo === 'dia' ? { backgroundColor: '#F6A32A' } : {}}
                >
                  Por Dia
                </button>
                <button
                  onClick={() => setPeriodo('semana')}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    periodo === 'semana'
                      ? 'text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                  style={periodo === 'semana' ? { backgroundColor: '#F6A32A' } : {}}
                >
                  Por Semana
                </button>
                <button
                  onClick={() => setPeriodo('mes')}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    periodo === 'mes'
                      ? 'text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                  style={periodo === 'mes' ? { backgroundColor: '#F6A32A' } : {}}
                >
                  Por Mês
                </button>
              </div>

              {/* Gráfico */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                {loading ? (
                  <div className="flex items-center justify-center h-96">
                    <div className="text-gray-500">Carregando dados...</div>
                  </div>
                ) : dadosGrafico.length > 0 ? (
                  <div id="chart">
                    <Chart
                      options={chartOptions}
                      series={chartSeries}
                      type="bar"
                      height={350}
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-96">
                    <div className="text-gray-500">Nenhum dado disponível</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeMenu === 'clientes' && (
            <div>
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Clientes</h2>
                  <p className="text-gray-600">Gerencie os clientes cadastrados</p>
                </div>
              </div>

              {/* Busca */}
              <div className="mb-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar por nome, email ou CPF..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                      setPage(1)
                    }}
                    className="w-full max-w-md px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-black"
                    style={{ '--tw-ring-color': '#F6A32A' } as React.CSSProperties}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#F6A32A'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#gray-300'}
                  />
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Tabela de Clientes */}
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                {loading ? (
                  <div className="flex items-center justify-center h-96">
                    <div className="text-gray-500">Carregando clientes...</div>
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Nome Completo
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Email
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Celular
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Data de Nascimento
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Cidade
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Estado
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {clientes.length > 0 ? (
                            clientes.map((cliente) => (
                              <tr key={cliente.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                  {cliente.nome_completo}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {cliente.email}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {cliente.celular || '-'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {cliente.data_nascimento ? formatarData(cliente.data_nascimento) : '-'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {cliente.cidade || '-'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {cliente.estado || '-'}
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                                Nenhum cliente encontrado
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Paginação */}
                    {totalPages > 1 && (
                      <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t border-gray-200">
                        <div className="text-sm text-gray-700">
                          Página {page} de {totalPages}
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="px-4 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                          >
                            Anterior
                          </button>
                          <button
                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="px-4 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                          >
                            Próxima
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {activeMenu === 'postagens' && (
            <div>
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Postagens</h2>
                  <p className="text-gray-600">Gerencie as viagens e postagens</p>
                </div>
                {!showFormPostagem && (
                  <button
                    onClick={handleNovaPostagem}
                    className="px-6 py-2 text-white rounded-lg font-medium transition-colors hover:opacity-90"
                    style={{ backgroundColor: '#F6A32A' }}
                  >
                    + Nova Postagem
                  </button>
                )}
              </div>

              {!showFormPostagem ? (
                <>
                  {/* Busca */}
                  <div className="mb-6">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Buscar por título ou observações..."
                        value={searchTermPostagens}
                        onChange={(e) => {
                          setSearchTermPostagens(e.target.value)
                          setPagePostagens(1)
                        }}
                        className="w-full max-w-md px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-black"
                        style={{ '--tw-ring-color': '#F6A32A' } as React.CSSProperties}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#F6A32A'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#gray-300'}
                      />
                      <svg
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>

                  {/* Lista de Postagens */}
                  <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    {loading ? (
                      <div className="flex items-center justify-center h-96">
                        <div className="text-gray-500">Carregando postagens...</div>
                      </div>
                    ) : (
                      <>
                        <div className="overflow-x-auto">
                          <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Título
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Período
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Valor
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Importante
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Ações
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {postagens.length > 0 ? (
                                postagens.map((postagem) => (
                                  <tr key={postagem.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                      {postagem.titulo}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      {formatarData(postagem.data_inicio)} - {formatarData(postagem.data_fim)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      {formatarMoeda(postagem.valor)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                      {postagem.importante ? (
                                        <span className="px-2 py-1 text-xs font-semibold rounded-full" style={{ backgroundColor: '#F6A32A20', color: '#F6A32A' }}>
                                          ⭐ Importante
                                        </span>
                                      ) : (
                                        <span className="text-gray-400">-</span>
                                      )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                      <div className="flex space-x-2">
                                        <button
                                          onClick={() => handleEditarPostagem(postagem)}
                                          className="text-blue-600 hover:text-blue-900"
                                        >
                                          Editar
                                        </button>
                                        <button
                                          onClick={() => handleDeletarPostagem(postagem.id)}
                                          className="text-red-600 hover:text-red-900"
                                        >
                                          Deletar
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                                    Nenhuma postagem encontrada
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>

                        {/* Paginação */}
                        {totalPagesPostagens > 1 && (
                          <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t border-gray-200">
                            <div className="text-sm text-gray-700">
                              Página {pagePostagens} de {totalPagesPostagens}
                            </div>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => setPagePostagens(p => Math.max(1, p - 1))}
                                disabled={pagePostagens === 1}
                                className="px-4 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                              >
                                Anterior
                              </button>
                              <button
                                onClick={() => setPagePostagens(p => Math.min(totalPagesPostagens, p + 1))}
                                disabled={pagePostagens === totalPagesPostagens}
                                className="px-4 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                              >
                                Próxima
                              </button>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </>
              ) : (
                /* Formulário de Postagem */
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">
                      {postagemEditando ? 'Editar Postagem' : 'Nova Postagem'}
                    </h3>
                    <button
                      onClick={() => setShowFormPostagem(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-6">
                    {/* Título */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Título *
                      </label>
                      <input
                        type="text"
                        value={formData.titulo}
                        onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black"
                        style={{ '--tw-ring-color': '#F6A32A' } as React.CSSProperties}
                        placeholder="Ex: Viagem para Fernando de Noronha"
                      />
                    </div>

                    {/* Datas */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Data de Início *
                        </label>
                        <input
                          type="date"
                          value={formData.data_inicio}
                          onChange={(e) => setFormData({ ...formData, data_inicio: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Data de Fim *
                        </label>
                        <input
                          type="date"
                          value={formData.data_fim}
                          onChange={(e) => setFormData({ ...formData, data_fim: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black"
                        />
                      </div>
                    </div>

                    {/* Valor */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Valor (R$)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.valor}
                        onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black"
                        placeholder="0.00"
                      />
                    </div>

                    {/* Observações */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Observações
                      </label>
                      <textarea
                        value={formData.observacoes}
                        onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black"
                        placeholder="Descreva detalhes sobre a viagem..."
                      />
                    </div>

                    {/* Importante */}
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="importante"
                        checked={formData.importante}
                        onChange={(e) => setFormData({ ...formData, importante: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300"
                        style={{ accentColor: '#F6A32A' }}
                      />
                      <label htmlFor="importante" className="ml-2 text-sm font-medium text-gray-700">
                        Marcar como importante (melhor viagem)
                      </label>
                    </div>

                    {/* Paradas */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                          Paradas da Viagem
                        </label>
                        <button
                          type="button"
                          onClick={adicionarParada}
                          className="px-4 py-1 text-sm text-white rounded-lg"
                          style={{ backgroundColor: '#F6A32A' }}
                        >
                          + Adicionar Parada
                        </button>
                      </div>
                      {formData.paradas.map((parada, index) => (
                        <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">Parada {index + 1}</span>
                            <button
                              type="button"
                              onClick={() => removerParada(index)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Remover
                            </button>
                          </div>
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={parada.nome}
                              onChange={(e) => atualizarParada(index, 'nome', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black"
                              placeholder="Nome da parada"
                            />
                            <textarea
                              value={parada.descricao || ''}
                              onChange={(e) => atualizarParada(index, 'descricao', e.target.value)}
                              rows={2}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black"
                              placeholder="Descrição (opcional)"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Mídias */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                          Fotos e Vídeos
                        </label>
                        <button
                          type="button"
                          onClick={adicionarMidia}
                          className="px-4 py-1 text-sm text-white rounded-lg"
                          style={{ backgroundColor: '#F6A32A' }}
                        >
                          + Adicionar Mídia
                        </button>
                      </div>
                      {formData.midias.map((midia, index) => (
                        <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">Mídia {index + 1}</span>
                            <button
                              type="button"
                              onClick={() => removerMidia(index)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Remover
                            </button>
                          </div>
                          <div className="space-y-2">
                            <div>
                              <label className="block text-xs text-gray-600 mb-1">
                                Ou faça upload de um arquivo:
                              </label>
                              <input
                                type="file"
                                accept="image/*,video/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0]
                                  if (file) {
                                    handleUploadFile(file, index)
                                  }
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-sm text-black"
                              />
                            </div>
                            <div className="text-center text-gray-500 text-sm">ou</div>
                            <select
                              value={midia.tipo}
                              onChange={(e) => atualizarMidia(index, 'tipo', e.target.value as 'foto' | 'video')}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black"
                            >
                              <option value="foto">Foto</option>
                              <option value="video">Vídeo</option>
                            </select>
                            <input
                              type="url"
                              value={midia.url}
                              onChange={(e) => atualizarMidia(index, 'url', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black"
                              placeholder="Cole o link da imagem ou vídeo aqui"
                            />
                            {midia.url && (
                              <div className="mt-2">
                                {midia.tipo === 'foto' ? (
                                  <img 
                                    src={midia.url} 
                                    alt="Preview" 
                                    className="max-w-full h-32 object-cover rounded-lg border border-gray-200"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).style.display = 'none'
                                    }}
                                  />
                                ) : (
                                  <video 
                                    src={midia.url} 
                                    className="max-w-full h-32 object-cover rounded-lg border border-gray-200"
                                    controls
                                  />
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Botões */}
                    <div className="flex space-x-4 pt-4">
                      <button
                        onClick={handleSalvarPostagem}
                        disabled={loading}
                        className="px-6 py-2 text-white rounded-lg font-medium transition-colors hover:opacity-90 disabled:opacity-50"
                        style={{ backgroundColor: '#F6A32A' }}
                      >
                        {loading ? 'Salvando...' : 'Salvar'}
                      </button>
                      <button
                        onClick={() => setShowFormPostagem(false)}
                        className="px-6 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
    </>
  )
}

export default Dashboard

