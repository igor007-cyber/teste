import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Chart from 'react-apexcharts'
import { adminAPI } from '../service/api'

type Periodo = 'dia' | 'semana' | 'mes'

interface Usuario {
  id: number
  nome_completo: string
  email: string
  celular: string
  data_nascimento: string
  cidade: string
  estado: string
  created_at: string
}

function Dashboard() {
  const navigate = useNavigate()
  const [activeMenu, setActiveMenu] = useState<'analise' | 'clientes'>('analise')
  const [periodo, setPeriodo] = useState<Periodo>('dia')
  const [dadosGrafico, setDadosGrafico] = useState<any[]>([])
  const [clientes, setClientes] = useState<Usuario[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [sidebarOpen, setSidebarOpen] = useState(false)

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

  // Carregar dados do gráfico
  useEffect(() => {
    if (activeMenu === 'analise') {
      carregarDadosGrafico()
    }
  }, [activeMenu, periodo])

  // Carregar clientes
  useEffect(() => {
    if (activeMenu === 'clientes') {
      carregarClientes()
    }
  }, [activeMenu, page, searchTerm])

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

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString('pt-BR')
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              {/* Botão hamburger para mobile */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">SouMaisAdventure</h1>
              <span className="hidden sm:inline text-gray-500">|</span>
              <span className="hidden sm:inline text-gray-700 font-medium">ADMIN</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex relative h-[calc(100vh-4rem)]">
        {/* Overlay para mobile - mais transparente para mostrar o conteúdo */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-20 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg border-r border-gray-200 transform transition-transform duration-300 ease-in-out h-full ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="flex flex-col h-full">
            {/* Header da Sidebar (mobile) */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden bg-orange-50">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Menu Admin</h2>
                  <p className="text-xs text-gray-600">Seção: {activeMenu === 'analise' ? 'Análise de Dados' : 'Clientes'}</p>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-lg text-gray-700 hover:bg-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navegação */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              <button
                onClick={() => {
                  setActiveMenu('analise')
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeMenu === 'analise'
                    ? 'bg-orange-50 text-orange-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Análise de Dados</span>
              </button>
              <button
                onClick={() => {
                  setActiveMenu('clientes')
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeMenu === 'clientes'
                    ? 'bg-orange-50 text-orange-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span>Clientes</span>
              </button>
            </nav>

            {/* Botão de Sair (parte inferior) */}
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors font-medium flex items-center justify-center space-x-2"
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
                      ? 'bg-orange-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  Por Dia
                </button>
                <button
                  onClick={() => setPeriodo('semana')}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    periodo === 'semana'
                      ? 'bg-orange-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  Por Semana
                </button>
                <button
                  onClick={() => setPeriodo('mes')}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    periodo === 'mes'
                      ? 'bg-orange-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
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
                    className="w-full max-w-md px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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
        </main>
      </div>
    </div>
  )
}

export default Dashboard

