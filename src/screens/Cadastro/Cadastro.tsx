import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { authAPI } from '../../service/api'
import CadastroMobile from './CadastroMobile'

function Cadastro() {
  const navigate = useNavigate()
  const [isMobile, setIsMobile] = useState(false)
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

  // Validar se as senhas são iguais
  const senhasIguais = !formData.confirmarSenha || formData.senha === formData.confirmarSenha

  useEffect(() => {
    // Animação de entrada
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

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (isMobile) {
    return <CadastroMobile />
  }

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
        // Salvar token no localStorage
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.usuario))
        
        // Redirecionar baseado no role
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

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://img.freepik.com/fotos-premium/melhores-amigos-se-divertindo-juntos-na-praia_169160-805.jpg?w=2000)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay escuro para melhorar legibilidade */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-screen">
        {/* Painel de Cadastro */}
        <div ref={formPanelRef} className="w-full sm:w-[450px] md:w-[500px] lg:w-[550px] bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20">
          {/* Botão Voltar */}
          <div className="mb-6">
            <Link 
              to="/" 
              className="inline-flex items-center text-white/80 hover:text-white transition-colors text-sm"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Voltar para Home
            </Link>
          </div>

          <h2 className="text-3xl font-bold text-white mb-2 text-center">Get Started</h2>
          <p className="text-white/80 text-sm text-center mb-8">Register here to book your adventure</p>
          
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Campo Nome Completo */}
            <div>
              <label htmlFor="nomeCompleto" className="block text-white/90 text-sm font-medium mb-2">
                Nome Completo
              </label>
              <input
                type="text"
                id="nomeCompleto"
                name="nomeCompleto"
                value={formData.nomeCompleto}
                onChange={handleChange}
                placeholder="Digite seu nome completo"
                className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Campo Email */}
            <div>
              <label htmlFor="email" className="block text-white/90 text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Digite seu email"
                className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Campo Celular */}
            <div>
              <label htmlFor="celular" className="block text-white/90 text-sm font-medium mb-2">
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
                className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Campos Cidade e Estado */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="cidade" className="block text-white/90 text-sm font-medium mb-2">
                  Cidade
                </label>
                <input
                  type="text"
                  id="cidade"
                  name="cidade"
                  value={formData.cidade}
                  onChange={handleChange}
                  placeholder="Digite sua cidade"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                  required
                />
              </div>
              <div>
                <label htmlFor="estado" className="block text-white/90 text-sm font-medium mb-2">
                  Estado
                </label>
                <select
                  id="estado"
                  name="estado"
                  value={formData.estado}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                  required
                >
                  <option value="" className="bg-gray-800">Selecione o estado</option>
                  <option value="AC" className="bg-gray-800">Acre</option>
                  <option value="AL" className="bg-gray-800">Alagoas</option>
                  <option value="AP" className="bg-gray-800">Amapá</option>
                  <option value="AM" className="bg-gray-800">Amazonas</option>
                  <option value="BA" className="bg-gray-800">Bahia</option>
                  <option value="CE" className="bg-gray-800">Ceará</option>
                  <option value="DF" className="bg-gray-800">Distrito Federal</option>
                  <option value="ES" className="bg-gray-800">Espírito Santo</option>
                  <option value="GO" className="bg-gray-800">Goiás</option>
                  <option value="MA" className="bg-gray-800">Maranhão</option>
                  <option value="MT" className="bg-gray-800">Mato Grosso</option>
                  <option value="MS" className="bg-gray-800">Mato Grosso do Sul</option>
                  <option value="MG" className="bg-gray-800">Minas Gerais</option>
                  <option value="PA" className="bg-gray-800">Pará</option>
                  <option value="PB" className="bg-gray-800">Paraíba</option>
                  <option value="PR" className="bg-gray-800">Paraná</option>
                  <option value="PE" className="bg-gray-800">Pernambuco</option>
                  <option value="PI" className="bg-gray-800">Piauí</option>
                  <option value="RJ" className="bg-gray-800">Rio de Janeiro</option>
                  <option value="RN" className="bg-gray-800">Rio Grande do Norte</option>
                  <option value="RS" className="bg-gray-800">Rio Grande do Sul</option>
                  <option value="RO" className="bg-gray-800">Rondônia</option>
                  <option value="RR" className="bg-gray-800">Roraima</option>
                  <option value="SC" className="bg-gray-800">Santa Catarina</option>
                  <option value="SP" className="bg-gray-800">São Paulo</option>
                  <option value="SE" className="bg-gray-800">Sergipe</option>
                  <option value="TO" className="bg-gray-800">Tocantins</option>
                </select>
              </div>
            </div>

            {/* Campo Data de Nascimento */}
            <div>
              <label htmlFor="dataNascimento" className="block text-white/90 text-sm font-medium mb-2">
                Data de Nascimento
              </label>
              <input
                type="date"
                id="dataNascimento"
                name="dataNascimento"
                value={formData.dataNascimento}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                style={{ colorScheme: 'dark' }}
                required
              />
            </div>

            {/* Campo CPF */}
            <div>
              <label htmlFor="cpf" className="block text-white/90 text-sm font-medium mb-2">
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
                className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Campo Senha */}
            <div>
              <label htmlFor="senha" className="block text-white/90 text-sm font-medium mb-2">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showSenha ? "text" : "password"}
                  id="senha"
                  name="senha"
                  value={formData.senha}
                  onChange={handleChange}
                  placeholder="Digite sua senha"
                  className="w-full px-4 py-3 pr-12 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowSenha(!showSenha)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                >
                  {showSenha ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.29 3.29m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Campo Confirmar Senha */}
            <div>
              <label htmlFor="confirmarSenha" className="block text-white/90 text-sm font-medium mb-2">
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
                  className={`w-full px-4 py-3 pr-12 rounded-lg bg-white/20 backdrop-blur-sm border ${
                    formData.confirmarSenha && !senhasIguais 
                      ? 'border-red-400' 
                      : 'border-white/30'
                  } text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmarSenha(!showConfirmarSenha)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                >
                  {showConfirmarSenha ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.29 3.29m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

            {/* Botão Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] mt-6 hover:opacity-90"
              style={{ backgroundColor: '#90C044' }}
            >
              {loading ? 'Cadastrando...' : 'Submit'}
            </button>

            {/* Link para Login */}
            <div className="text-center pt-4">
              <span className="text-white/80 text-sm">Já tem uma conta? </span>
              <Link to="/login" className="text-white font-semibold hover:underline text-sm">
                Fazer Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Cadastro

