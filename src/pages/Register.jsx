import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score; // 0-4
  }, [password]);

  const match = confirm.length > 0 && confirm === password;

  return (
    <section className="auth-page" aria-labelledby="register-title">
      <div className="auth-layout">
        <aside className="auth-side" aria-hidden="true">
          <div className="auth-side__content">
            <h3>Regístrate y empieza hoy</h3>
            <ul>
              <li>Optimiza riego y recursos</li>
              <li>Paneles de datos claros</li>
              <li>Acceso desde cualquier dispositivo</li>
            </ul>
            <div className="auth-illustration" aria-hidden="true">
              <svg viewBox="0 0 120 80" role="img" aria-label="Ilustración de siembra">
                <defs>
                  <linearGradient id="g2" x1="0" x2="1">
                    <stop offset="0%" stopColor="#e8f5e9" />
                    <stop offset="100%" stopColor="#ffffff" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="120" height="80" fill="url(#g2)" />
                <circle cx="28" cy="40" r="8" fill="#a5d6a7" />
                <rect x="50" y="36" width="40" height="8" rx="4" fill="#66bb6a" />
              </svg>
            </div>
          </div>
        </aside>

        <div className="auth-content auth-card">
          <h2 id="register-title">Crear cuenta</h2>
          <p className="auth-subtitle">Únete a la comunidad de productores inteligentes</p>

          <form className="auth-form" aria-describedby="register-help">
            <div className="input-group floating">
              <input id="name" name="name" type="text" placeholder=" " autoComplete="name" required />
              <label htmlFor="name">Nombre completo</label>
            </div>
            <div className="input-group floating">
              <input id="email" name="email" type="email" placeholder=" " autoComplete="email" required />
              <label htmlFor="email">Correo electrónico</label>
            </div>
            <div className="input-group floating">
              <input id="password" name="password" type="password" placeholder=" " autoComplete="new-password" required value={password} onChange={(e)=>setPassword(e.target.value)} />
              <label htmlFor="password">Contraseña</label>
              <div className="strength" aria-live="polite">
                <span data-active={strength>0}></span>
                <span data-active={strength>1}></span>
                <span data-active={strength>2}></span>
                <span data-active={strength>3}></span>
              </div>
            </div>
            <div className="input-group floating">
              <input id="confirm" name="confirm" type="password" placeholder=" " autoComplete="new-password" required value={confirm} onChange={(e)=>setConfirm(e.target.value)} aria-invalid={confirm.length>0 && !match} />
              <label htmlFor="confirm">Confirmar contraseña</label>
              {confirm.length>0 && !match && (
                <div className="error" role="alert">Las contraseñas no coinciden</div>
              )}
            </div>

            <label className="checkbox terms">
              <input type="checkbox" required />
              <span>Acepto los <a href="#" onClick={(e)=>e.preventDefault()}>términos y condiciones</a></span>
            </label>

            <button type="submit" className="btn btn--primary full">Crear cuenta</button>
          </form>

          <p id="register-help" className="auth-help">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;