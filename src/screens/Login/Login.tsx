import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { authAPI } from '../../service/api'
import LoginMobile from './LoginMobile'

function Login() {
  const navigate = useNavigate()
  const [isMobile, setIsMobile] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const leftContentRef = useRef<HTMLDivElement>(null)
  const loginPanelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animação de entrada
    if (leftContentRef.current) {
      gsap.set(leftContentRef.current, { x: -100, opacity: 0 })
      gsap.to(leftContentRef.current, {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.3
      })
    }

    if (loginPanelRef.current) {
      gsap.set(loginPanelRef.current, { x: 100, opacity: 0 })
      gsap.to(loginPanelRef.current, {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.5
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
    return <LoginMobile />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await authAPI.login(email, password)
      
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
      const errorMessage = err instanceof Error ? err.message : 'Erro ao fazer login. Verifique suas credenciais.'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://wallpapers.com/images/hd/4k-ultra-hd-beach-couple-ed88fz1n9nut9vhw.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay escuro para melhorar legibilidade */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between min-h-screen">
        {/* Lado Esquerdo - Conteúdo Promocional */}
        <div ref={leftContentRef} className="hidden lg:flex flex-col justify-center text-white max-w-lg space-y-6 pr-12">
          <div className="flex items-center space-x-3 mb-4">
            <div className="h-px w-16 bg-white/50"></div>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          
          <h1 className="text-6xl font-bold leading-tight">
            EXPLORE
            <br />
            HORIZONS
          </h1>
          
          <p className="text-xl text-white/90 font-light">
            Where Your Dream Destinations Become Reality.
          </p>
          
          <p className="text-lg text-white/80 leading-relaxed">
            Embark on a journey where every corner of the world is within your reach.
          </p>
        </div>

        {/* Lado Direito - Painel de Login */}
        <div ref={loginPanelRef} className="w-full lg:w-auto flex items-center justify-center lg:justify-end">
          <div className="w-full sm:w-[400px] md:w-[450px] lg:w-[500px] bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20">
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
            
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Login</h2>
            
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Campo Email */}
              <div>
                <label htmlFor="email" className="block text-white/90 text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Campo Password */}
              <div>
                <label htmlFor="password" className="block text-white/90 text-sm font-medium mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 pr-12 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                  >
                    {showPassword ? (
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

              {/* Forgot Password */}
              <div className="flex justify-center">
                <a href="#" className="text-white/80 text-sm hover:text-white transition-colors">
                  Forgot password?
                </a>
              </div>

              {/* Botão Sign In */}
              <button
                type="submit"
                disabled={loading}
                className="w-full disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] hover:opacity-90"
                style={{ backgroundColor: '#0080C0' }}
                onMouseEnter={(e) => {
                  if (!e.currentTarget.disabled) return;
                  e.currentTarget.style.opacity = '0.9';
                }}
                onMouseLeave={(e) => {
                  if (!e.currentTarget.disabled) return;
                  e.currentTarget.style.opacity = '1';
                }}
              >
                {loading ? 'Entrando...' : 'SIGN IN'}
              </button>

              {/* Create Account */}
              <div className="text-center pt-4">
                <span className="text-white/80 text-sm">Are you new? </span>
                <Link to="/cadastro" className="text-white font-semibold hover:underline text-sm">
                  Create an Account
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login

