import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { authAPI } from '../../service/api'

function CadastroMobile() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    nomeCompleto: '',
    email: '',
    celular: '',
    cidade: '',
    estado: '',
    dataNascimento: '',
    cpf: '',
    senha: '',
    confirmarSenha: ''
  })
  const [showSenha, setShowSenha] = useState(false)
  const [showConfirmarSenha, setShowConfirmarSenha] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const formPanelRef = useRef<HTMLDivElement>(null)

  const senhasIguais = !formData.confirmarSenha || formData.senha === formData.confirmarSenha

  useEffect(() => {
    if (formPanelRef.current) {
      gsap.set(formPanelRef.current, { y: 50, opacity: 0 })
      gsap.to(formPanelRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.3
      })
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!senhasIguais) {
      setError('As senhas não coincidem!')
      return
    }

    setLoading(true)

    try {
      const response = await authAPI.cadastro(formData)
      
      if (response.success) {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.usuario))
        
        if (response.data.usuario.role === 'ADMIN') {
          navigate('/dashboard')
        } else {
          navigate('/')
        }
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao fazer cadastro. Tente novamente.'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const formatCPF = (value: string) => {
    const cpf = value.replace(/\D/g, '')
    if (cpf.length <= 11) {
      return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
    }
    return value
  }

  const formatCelular = (value: string) => {
    const celular = value.replace(/\D/g, '')
    if (celular.length <= 11) {
      return celular.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
    }
    return value
  }

  const estadosBrasil = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
    'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
    'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ]

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden py-8"
      style={{
        backgroundImage: 'url(https://img.freepik.com/fotos-premium/melhores-amigos-se-divertindo-juntos-na-praia_169160-805.jpg?w=2000)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 w-full px-4">
        <div ref={formPanelRef} className="w-full bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-white/20 max-h-[90vh] overflow-y-auto">
          <div className="mb-4">
            <Link 
              to="/" 
              className="inline-flex items-center text-white/80 hover:text-white transition-colors text-sm"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Voltar
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-white mb-2 text-center">Cadastro</h2>
          <p className="text-white/80 text-xs text-center mb-6">Crie sua conta</p>
          
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-xs">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="nomeCompleto" className="block text-white/90 text-xs font-medium mb-1">
                Nome Completo
              </label>
              <input
                type="text"
                id="nomeCompleto"
                name="nomeCompleto"
                value={formData.nomeCompleto}
                onChange={handleChange}
                placeholder="Seu nome completo"
                className="w-full px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-white/90 text-xs font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Seu email"
                className="w-full px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                required
              />
            </div>

            <div>
              <label htmlFor="celular" className="block text-white/90 text-xs font-medium mb-1">
                Celular
              </label>
              <input
                type="tel"
                id="celular"
                name="celular"
                value={formData.celular}
                onChange={(e) => {
                  const formatted = formatCelular(e.target.value)
                  setFormData(prev => ({ ...prev, celular: formatted }))
                }}
                placeholder="(00) 00000-0000"
                maxLength={15}
                className="w-full px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="cidade" className="block text-white/90 text-xs font-medium mb-1">
                  Cidade
                </label>
                <input
                  type="text"
                  id="cidade"
                  name="cidade"
                  value={formData.cidade}
                  onChange={handleChange}
                  placeholder="Cidade"
                  className="w-full px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="estado" className="block text-white/90 text-xs font-medium mb-1">
                  Estado
                </label>
                <select
                  id="estado"
                  name="estado"
                  value={formData.estado}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                  required
                >
                  <option value="" className="bg-gray-800">UF</option>
                  {estadosBrasil.map(estado => (
                    <option key={estado} value={estado} className="bg-gray-800">{estado}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="dataNascimento" className="block text-white/90 text-xs font-medium mb-1">
                Data de Nascimento
              </label>
              <input
                type="date"
                id="dataNascimento"
                name="dataNascimento"
                value={formData.dataNascimento}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                style={{ colorScheme: 'dark' }}
                required
              />
            </div>

            <div>
              <label htmlFor="cpf" className="block text-white/90 text-xs font-medium mb-1">
                CPF
              </label>
              <input
                type="text"
                id="cpf"
                name="cpf"
                value={formData.cpf}
                onChange={(e) => {
                  const formatted = formatCPF(e.target.value)
                  setFormData(prev => ({ ...prev, cpf: formatted }))
                }}
                placeholder="000.000.000-00"
                maxLength={14}
                className="w-full px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                required
              />
            </div>

            <div>
              <label htmlFor="senha" className="block text-white/90 text-xs font-medium mb-1">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showSenha ? "text" : "password"}
                  id="senha"
                  name="senha"
                  value={formData.senha}
                  onChange={handleChange}
                  placeholder="Sua senha"
                  className="w-full px-3 py-2 pr-10 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowSenha(!showSenha)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
                >
                  {showSenha ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.29 3.29m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmarSenha" className="block text-white/90 text-xs font-medium mb-1">
                Confirmar Senha
              </label>
              <div className="relative">
                <input
                  type={showConfirmarSenha ? "text" : "password"}
                  id="confirmarSenha"
                  name="confirmarSenha"
                  value={formData.confirmarSenha}
                  onChange={handleChange}
                  placeholder="Confirme sua senha"
                  className={`w-full px-3 py-2 pr-10 rounded-lg bg-white/20 backdrop-blur-sm border ${
                    formData.confirmarSenha && !senhasIguais 
                      ? 'border-red-400' 
                      : 'border-white/30'
                  } text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmarSenha(!showConfirmarSenha)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
                >
                  {showConfirmarSenha ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.29 3.29m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              {formData.confirmarSenha && !senhasIguais && (
                <p className="text-red-400 text-xs mt-1">As senhas não coincidem</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg mt-4 hover:opacity-90"
              style={{ backgroundColor: '#90C044' }}
            >
              {loading ? 'Cadastrando...' : 'CADASTRAR'}
            </button>

            <div className="text-center pt-4">
              <span className="text-white/80 text-xs">Já tem conta? </span>
              <Link to="/login" className="text-white font-semibold hover:underline text-xs">
                Fazer Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CadastroMobile

