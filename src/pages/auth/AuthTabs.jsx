import React, { useEffect, useMemo, useState } from 'react'

export default function AuthTabs() {
  const [activeTab, setActiveTab] = useState('login') // 'login' | 'signup'

  // Shared state
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  // Login state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginErrors, setLoginErrors] = useState({})

  // Signup state
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [signupErrors, setSignupErrors] = useState({})

  // Prefill remembered email
  useEffect(() => {
    const remembered = localStorage.getItem('rememberedEmail')
    if (remembered) {
      setLoginEmail(remembered)
      setEmail(remembered)
      setRememberMe(true)
    }
  }, [])

  const tabBtnClass = (tab) =>
    `w-1/2 py-3 text-center font-medium transition-colors duration-200 ${
      activeTab === tab
        ? 'text-indigo-600 border-b-2 border-indigo-600'
        : 'text-gray-500 hover:text-gray-700'
    }`

  const panelClass = (tab) =>
    `transform transition-all duration-300 ${
      activeTab === tab ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none absolute'
    }`

  const emailRegex = useMemo(() => /[^\s@]+@[^\s@]+\.[^\s@]+/, [])

  const validateLogin = () => {
    const errs = {}
    if (!loginEmail) errs.email = 'Email is required'
    else if (!emailRegex.test(loginEmail)) errs.email = 'Enter a valid email'
    if (!loginPassword) errs.password = 'Password is required'
    setLoginErrors(errs)
    return Object.keys(errs).length === 0
  }

  const validateSignup = () => {
    const errs = {}
    if (!name) errs.name = 'Name is required'
    if (!email) errs.email = 'Email is required'
    else if (!emailRegex.test(email)) errs.email = 'Enter a valid email'
    if (!password) errs.password = 'Password is required'
    if (!confirmPassword) errs.confirmPassword = 'Confirm your password'
    if (password && confirmPassword && password !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match'
    }
    setSignupErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    if (!validateLogin()) return
    if (rememberMe) localStorage.setItem('rememberedEmail', loginEmail)
    else localStorage.removeItem('rememberedEmail')
    // Submit payload
    // eslint-disable-next-line no-console
    console.log({ type: 'login', email: loginEmail, password: loginPassword, rememberMe })
  }

  const handleSignupSubmit = (e) => {
    e.preventDefault()
    if (!validateSignup()) return
    // eslint-disable-next-line no-console
    console.log({ type: 'signup', name, email, password })
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        <div className="flex border-b border-gray-200 mb-6">
          <button className={tabBtnClass('login')} onClick={() => setActiveTab('login')}>
            Login
          </button>
          <button className={tabBtnClass('signup')} onClick={() => setActiveTab('signup')}>
            Signup
          </button>
        </div>

        {/* Login Panel */}
        <div className={panelClass('login')}>
          <h2 className="text-2xl font-semibold text-gray-800">Welcome back</h2>
          <p className="text-gray-500 mt-1">Login to your account</p>
          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className={`mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
                  loginErrors.email ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-indigo-500'
                }`}
                placeholder="you@example.com"
              />
              {loginErrors.email && <p className="mt-1 text-xs text-red-600">{loginErrors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className={`mt-1 flex rounded-lg border ${loginErrors.password ? 'border-red-400' : 'border-gray-300'}`}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full rounded-l-lg px-3 py-2 focus:outline-none"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="px-3 rounded-r-lg text-gray-500 hover:text-gray-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {loginErrors.password && <p className="mt-1 text-xs text-red-600">{loginErrors.password}</p>}
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  className="size-4 rounded border-gray-300"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>
              <span className="text-sm text-indigo-600 hover:underline cursor-pointer">Forgot password?</span>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center rounded-lg bg-indigo-600 text-white px-4 py-2 font-medium shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Log in
            </button>
          </form>
        </div>

        {/* Signup Panel */}
        <div className={panelClass('signup')}>
          <h2 className="text-2xl font-semibold text-gray-800">Create an account</h2>
          <p className="text-gray-500 mt-1">Join and start shopping</p>
          <form onSubmit={handleSignupSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
                  signupErrors.name ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-indigo-500'
                }`}
                placeholder="Your name"
              />
              {signupErrors.name && <p className="mt-1 text-xs text-red-600">{signupErrors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
                  signupErrors.email ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-indigo-500'
                }`}
                placeholder="you@example.com"
              />
              {signupErrors.email && <p className="mt-1 text-xs text-red-600">{signupErrors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className={`mt-1 flex rounded-lg border ${signupErrors.password ? 'border-red-400' : 'border-gray-300'}`}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-l-lg px-3 py-2 focus:outline-none"
                  placeholder="Create a password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="px-3 rounded-r-lg text-gray-500 hover:text-gray-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {signupErrors.password && <p className="mt-1 text-xs text-red-600">{signupErrors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
                  signupErrors.confirmPassword ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-indigo-500'
                }`}
                placeholder="Confirm your password"
              />
              {signupErrors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">{signupErrors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center rounded-lg bg-indigo-600 text-white px-4 py-2 font-medium shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Sign up
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}


