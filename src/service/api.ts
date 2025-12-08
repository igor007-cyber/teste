const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

interface Usuario {
  id: number
  nome_completo: string
  email: string
  celular?: string | null
  cidade?: string | null
  estado?: string | null
  data_nascimento: string
  cpf: string
  role: 'USER' | 'ADMIN'
  created_at: string
  updated_at?: string
}

interface Pagination {
  total: number
  page: number
  limit: number
  totalPages: number
}

interface DadosGrafico {
  periodo: string
  quantidade: number
}

// Função para fazer requisições
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('token')
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    let error;
    try {
      error = await response.json();
    } catch (e) {
      // Se não conseguir parsear JSON, criar erro genérico
      throw new Error(`Erro ${response.status}: ${response.statusText}`)
    }
    
    // Se houver erros de validação, mostrar o primeiro erro
    if (error.errors && Array.isArray(error.errors) && error.errors.length > 0) {
      throw new Error(error.errors[0].msg || error.message || 'Erro na requisição')
    }
    
    // Mostrar mensagem de erro do servidor ou genérica
    const errorMessage = error.message || error.error || `Erro ${response.status}: ${response.statusText}`
    throw new Error(errorMessage)
  }

  return response.json()
}

// API de Autenticação
export const authAPI = {
  cadastro: (data: {
    nomeCompleto: string
    email: string
    celular: string
    cidade: string
    estado: string
    dataNascimento: string
    cpf: string
    senha: string
    confirmarSenha: string
  }) => {
    // Remover confirmarSenha antes de enviar ao backend
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmarSenha, ...dataToSend } = data
    return request<{ success: boolean; data: { usuario: Usuario; token: string } }>('/auth/cadastro', {
      method: 'POST',
      body: JSON.stringify(dataToSend),
    })
  },

  login: (email: string, password: string) => request<{ success: boolean; data: { usuario: Usuario; token: string } }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),

  getPerfil: () => request<{ success: boolean; data: { usuario: Usuario } }>('/auth/perfil'),
}

// API de Admin
export const adminAPI = {
  getUsuarios: (params?: { page?: number; limit?: number; search?: string }) => {
    const query = new URLSearchParams()
    if (params?.page) query.append('page', params.page.toString())
    if (params?.limit) query.append('limit', params.limit.toString())
    if (params?.search) query.append('search', params.search)
    
    return request<{ success: boolean; data: { usuarios: Usuario[]; pagination: Pagination } }>(`/admin/usuarios?${query.toString()}`)
  },

  getEstatisticas: () => request<{ success: boolean; data: { totalUsuarios: number; totalAdmins: number; totalUsers: number } }>('/admin/estatisticas'),

  getCadastrosPorPeriodo: (periodo: 'dia' | 'semana' | 'mes') => 
    request<{ success: boolean; data: DadosGrafico[] }>(`/admin/cadastros/${periodo}`),
}

