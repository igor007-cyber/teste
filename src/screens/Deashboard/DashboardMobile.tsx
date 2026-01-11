import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Chart from 'react-apexcharts'
import { adminAPI } from '../../service/api'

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

function DashboardMobile() {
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
        navigate('/')
      }
    } catch (error) {
      console.error('Erro ao verificar usuário:', error)
      navigate('/login')
    }
  }, [navigate])

  useEffect(() => {
    if (activeMenu === 'analise') {
      carregarDadosGrafico()
    }
  }, [activeMenu, periodo])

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
      alert('Erro ao carregar dados.')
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
      alert('Erro ao carregar clientes.')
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

  const chartOptions = {
    chart: {
      height: 300,
      type: 'bar' as const,
      toolbar: { show: false }
    },
    plotOptions: {
      bar: {
        borderRadius: 8,
        dataLabels: { position: 'top' as const },
      }
    },
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val.toString();
      },
      offsetY: -15,
      style: {
        fontSize: '10px',
        colors: ["#304758"]
      }
    },
    xaxis: {
      categories: dadosGrafico.map(item => item.periodo),
      position: 'top' as const,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: '#6b7280', fontSize: '10px' }
      }
    },
    yaxis: {
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        show: true,
        formatter: function (val: number) {
          return val.toString();
        },
        style: { colors: '#6b7280', fontSize: '10px' }
      }
    },
    title: {
      text: periodo === 'dia' ? 'Cadastros por Dia' : periodo === 'semana' ? 'Cadastros por Semana' : 'Cadastros por Mês',
      floating: true,
      offsetY: 280,
      align: 'center' as const,
      style: {
        color: '#444',
        fontSize: '14px',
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
      <header className="shadow-sm" style={{ backgroundColor: '#F6A32A' }}>
        <div className="px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-lg text-white hover:bg-white/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <img 
                src="https://i.imgur.com/XXzBfGw.png" 
                alt="SouMaisAdventure Logo" 
                className="h-8 w-auto"
              />
              <h1 className="text-base font-bold text-white">SouMaisAdventure</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="flex relative h-[calc(100vh-3.5rem)]">
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-20 z-40 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-50 w-56 bg-white shadow-lg border-r border-gray-200 transform transition-transform duration-300 ease-in-out h-full ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-3 border-b border-gray-200" style={{ backgroundColor: '#F6A32A20' }}>
              <div className="flex items-center space-x-2">
                <img 
                  src="https://i.imgur.com/XXzBfGw.png" 
                  alt="SouMaisAdventure Logo" 
                  className="h-6 w-auto"
                />
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Menu Admin</h2>
                  <p className="text-xs text-gray-600">{activeMenu === 'analise' ? 'Análise' : 'Clientes'}</p>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1 rounded-lg text-gray-700 hover:bg-white"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              <button
                onClick={() => {
                  setActiveMenu('analise')
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                  activeMenu === 'analise'
                    ? 'font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                style={activeMenu === 'analise' ? { backgroundColor: '#F6A32A20', color: '#F6A32A' } : {}}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Análise</span>
              </button>
              <button
                onClick={() => {
                  setActiveMenu('clientes')
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                  activeMenu === 'clientes'
                    ? 'font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                style={activeMenu === 'clientes' ? { backgroundColor: '#F6A32A20', color: '#F6A32A' } : {}}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span>Clientes</span>
              </button>
            </nav>

            <div className="p-3 border-t border-gray-200">
              <button
                onClick={handleLogout}
                className="w-full px-3 py-2 text-white rounded-lg transition-colors font-medium flex items-center justify-center space-x-2 text-sm hover:opacity-90"
                style={{ backgroundColor: '#F6A32A' }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Sair</span>
              </button>
            </div>
          </div>
        </aside>

        <main className="flex-1 p-4 overflow-y-auto">
          {activeMenu === 'analise' && (
            <div>
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Análise de Dados</h2>
                <p className="text-sm text-gray-600">Cadastros por período</p>
              </div>

              <div className="mb-4 flex space-x-2 overflow-x-auto pb-2">
                <button
                  onClick={() => setPeriodo('dia')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm whitespace-nowrap ${
                    periodo === 'dia'
                      ? 'text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                  style={periodo === 'dia' ? { backgroundColor: '#F6A32A' } : {}}
                >
                  Dia
                </button>
                <button
                  onClick={() => setPeriodo('semana')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm whitespace-nowrap ${
                    periodo === 'semana'
                      ? 'text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                  style={periodo === 'semana' ? { backgroundColor: '#F6A32A' } : {}}
                >
                  Semana
                </button>
                <button
                  onClick={() => setPeriodo('mes')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm whitespace-nowrap ${
                    periodo === 'mes'
                      ? 'text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                  style={periodo === 'mes' ? { backgroundColor: '#F6A32A' } : {}}
                >
                  Mês
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-4">
                {loading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-gray-500 text-sm">Carregando...</div>
                  </div>
                ) : dadosGrafico.length > 0 ? (
                  <div id="chart">
                    <Chart
                      options={chartOptions}
                      series={chartSeries}
                      type="bar"
                      height={300}
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-gray-500 text-sm">Sem dados</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeMenu === 'clientes' && (
            <div>
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Clientes</h2>
                <p className="text-sm text-gray-600">Gerencie os clientes</p>
              </div>

              <div className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                      setPage(1)
                    }}
                    className="w-full px-3 py-2 pl-9 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-sm"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#F6A32A'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#gray-300'}
                  />
                  <svg
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                {loading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-gray-500 text-sm">Carregando...</div>
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200 text-xs">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Nome Completo</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Celular</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Data de Nascimento</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Cidade</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {clientes.length > 0 ? (
                            clientes.map((cliente) => (
                              <tr key={cliente.id} className="hover:bg-gray-50">
                                <td className="px-3 py-2 text-xs font-medium text-gray-900">
                                  {cliente.nome_completo}
                                </td>
                                <td className="px-3 py-2 text-xs text-gray-500">
                                  {cliente.email}
                                </td>
                                <td className="px-3 py-2 text-xs text-gray-500">
                                  {cliente.celular || '-'}
                                </td>
                                <td className="px-3 py-2 text-xs text-gray-500">
                                  {cliente.data_nascimento ? formatarData(cliente.data_nascimento) : '-'}
                                </td>
                                <td className="px-3 py-2 text-xs text-gray-500">
                                  {cliente.cidade || '-'}
                                </td>
                                <td className="px-3 py-2 text-xs text-gray-500">
                                  {cliente.estado || '-'}
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={6} className="px-3 py-4 text-center text-xs text-gray-500">
                                Nenhum cliente encontrado
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {totalPages > 1 && (
                      <div className="bg-gray-50 px-3 py-3 flex items-center justify-between border-t border-gray-200">
                        <div className="text-xs text-gray-700">
                          {page} / {totalPages}
                        </div>
                        <div className="flex space-x-1">
                          <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="px-3 py-1 text-xs border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                          >
                            Anterior
                          </button>
                          <button
                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="px-3 py-1 text-xs border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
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

export default DashboardMobile

