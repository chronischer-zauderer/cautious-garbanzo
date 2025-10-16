import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword((s) => !s);

  return (
    <section className="auth-page" aria-labelledby="login-title">
      <div className="auth-layout">
        <aside className="auth-side" aria-hidden="true">
          <div className="auth-side__content">
            <h3>Productividad en tu campo</h3>
            <ul>
              <li>Monitoreo en tiempo real</li>
              <li>Alertas inteligentes</li>
              <li>Decisiones basadas en datos</li>
            </ul>
            <div className="auth-illustration" aria-hidden="true">
              <svg viewBox="0 0 120 80" role="img" aria-label="Ilustración de cultivo">
                <defs>
                  <linearGradient id="g" x1="0" x2="1">
                    <stop offset="0%" stopColor="#e8f5e9" />
                    <stop offset="100%" stopColor="#ffffff" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="120" height="80" fill="url(#g)" />
                <path d="M0 60 Q 30 40 60 60 T 120 60 V 80 H 0 Z" fill="#a5d6a7" />
                <path d="M10 55 Q 20 45 30 55 T 50 55" stroke="#66bb6a" fill="none" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </aside>

        <div className="auth-content auth-card">
          <h2 id="login-title">Iniciar sesión</h2>
          <p className="auth-subtitle">Bienvenido de vuelta a AgroSense</p>

          <div className="social-buttons">
            <button type="button" className="btn social google" aria-label="Continuar con Google">
              <span className="icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 10.2v3.6h5.1c-.2 1.2-1.4 3.6-5.1 3.6-3.1 0-5.7-2.6-5.7-5.7S8.9 6 12 6c1.8 0 3 .7 3.7 1.4l2.5-2.5C16.9 3.6 14.7 2.7 12 2.7 6.9 2.7 2.7 6.9 2.7 12S6.9 21.3 12 21.3c6.9 0 9.3-4.8 9.3-7.3 0-.5 0-1-.1-1.5H12z"/></svg>
              </span>
              Continuar con Google
            </button>
            <button type="button" className="btn social github" aria-label="Continuar con GitHub">
              <span className="icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.99 5.24.99 11.5c0 4.86 3.15 8.98 7.51 10.43.55.1.75-.24.75-.53 0-.26-.01-1.13-.02-2.05-3.05.66-3.7-1.3-3.7-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.67 1.14 1.67 1.14.99 1.69 2.6 1.2 3.24.92.1-.72.39-1.2.7-1.48-2.44-.28-5-1.22-5-5.43 0-1.2.43-2.18 1.14-2.95-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.12 1.13a10.8 10.8 0 0 1 5.68 0c2.17-1.43 3.12-1.13 3.12-1.13.61 1.53.23 2.67.11 2.95.71.77 1.14 1.75 1.14 2.95 0 4.22-2.57 5.15-5.02 5.42.4.34.75 1 .75 2.02 0 1.46-.01 2.64-.01 3 .0.29.2.64.76.53A10.98 10.98 0 0 0 23 11.5C23 5.24 18.27.5 12 .5Z"/></svg>
              </span>
              Continuar con GitHub
            </button>
          </div>

          <div className="divider"><span>o con tu correo</span></div>

          <form className="auth-form" aria-describedby="login-help">
            <div className="input-group floating">
              <input id="email" name="email" type="email" placeholder=" " autoComplete="email" required />
              <label htmlFor="email">Correo electrónico</label>
            </div>

            <div className="input-group floating with-action">
              <input id="password" name="password" type={showPassword ? "text" : "password"} placeholder=" " autoComplete="current-password" required />
              <label htmlFor="password">Contraseña</label>
              <button type="button" className="toggle-visibility" onClick={togglePassword} aria-pressed={showPassword} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M2 2l20 20" stroke="currentColor" strokeWidth="2"/><path d="M3.5 12C5.5 7.5 8.8 5 12 5c3.2 0 6.5 2.5 8.5 7-1.1 2.4-2.7 4.2-4.5 5.3" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 12c2.5-5 6-7 9-7s6.5 2 9 7c-2.5 5-6 7-9 7s-6.5-2-9-7Z" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/></svg>
                )}
              </button>
            </div>

            <div className="form-row options">
              <label className="checkbox">
                <input type="checkbox" name="remember" />
                <span>Recordarme</span>
              </label>
              <a className="link-muted" href="#" onClick={(e)=>e.preventDefault()}>¿Olvidaste tu contraseña?</a>
            </div>

            <button type="submit" className="btn btn--primary full">Entrar</button>
          </form>

          <p id="login-help" className="auth-help">
            ¿No tienes cuenta? <Link to="/register">Crear cuenta</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;