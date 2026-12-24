import { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider, firebaseConfigured } from '../firebase';

export default function Login({ onBack, onAuthSuccess }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function syncUser(user, extra = {}, createProfile = false) {
    if (!db) return;
    const base = {
      uid: user.uid,
      name: user.displayName || extra.name || '',
      email: user.email || '',
      updatedAt: serverTimestamp(),
      ...extra,
    };
    if (createProfile) base.isPremium = false;
    await setDoc(doc(db, 'users', user.uid), base, { merge: true });
  }

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!firebaseConfigured || !auth) {
      setError('Firebase is not configured. Add the VITE_FIREBASE_* values and restart the app.');
      return;
    }
    if (!email.trim() || !password) {
      setError('Email and password are required.');
      return;
    }
    setBusy(true);
    try {
      let credential;
      let isNewSignup = false;
      if (mode === 'signup') {
        if (!name.trim()) throw new Error('Name is required for sign up.');
        if (phone.replace(/\\D/g, '').length !== 10) throw new Error('Enter a valid 10-digit mobile number.');
        credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(credential.user, { displayName: name.trim() });
        await syncUser(credential.user, { name: name.trim(), phoneNumber: phone.replace(/\\D/g, '') }, true);
        sessionStorage.setItem('trader_kavach_new_signup', '1');
        isNewSignup = true;
      } else {
        credential = await signInWithEmailAndPassword(auth, email.trim(), password);
        await syncUser(credential.user);
      }
      onAuthSuccess?.(credential.user, { isNewSignup });
    } catch (err) {
      console.error(err);
      const messages = {
        'auth/email-already-in-use': 'This email is already registered.',
        'auth/invalid-email': 'Enter a valid email address.',
        'auth/weak-password': 'Password must be at least 6 characters.',
        'auth/invalid-credential': 'Email or password is incorrect.',
        'auth/popup-closed-by-user': 'Google sign-in was closed.',
      };
      setError(messages[err?.code] || err?.message || 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  }

  async function googleLogin() {
    setError('');
    if (!firebaseConfigured || !auth) {
      setError('Firebase is not configured. Add the VITE_FIREBASE_* values and restart the app.');
      return;
    }
    setBusy(true);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      await syncUser(credential.user);
      onAuthSuccess?.(credential.user, { isNewSignup: false });
    } catch (err) {
      console.error(err);
      setError(err?.message || 'Google sign-in failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page auth-page-glass">
      <button className="auth-back" onClick={onBack} type="button">← <span>Back to website</span></button>
      <section className="auth-glass-card" aria-label="Trader Kavach account access">
        <div className="auth-showcase">
          <div className="auth-brand-lockup">
            <span className="auth-brand-symbol">TK</span>
            <span>TRADER <b>KAVACH</b></span>
          </div>
          <div className="auth-showcase-copy">
            <span className="auth-kicker">TRADE WITH A PLAN</span>
            <h1>Discipline is your <span>real edge.</span></h1>
            <p>Take control of your capital, manage risk, and build consistency with one focused trading workspace.</p>
          </div>
          <div className="auth-feature-list">
            <div><span className="auth-feature-icon">⌁</span><span><b>Risk management</b><small>Define limits before every session.</small></span></div>
            <div><span className="auth-feature-icon">◈</span><span><b>Trading journal</b><small>Review decisions, not just results.</small></span></div>
            <div><span className="auth-feature-icon">↗</span><span><b>Capital planning</b><small>Keep every trade within your plan.</small></span></div>
          </div>
          <div className="auth-showcase-footer"><span>CALCULATE. CONTROL. TRADE.</span><span>BUILT FOR FOCUSED TRADERS</span></div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-mobile-brand"><span className="auth-brand-symbol">TK</span><span>TRADER <b>KAVACH</b></span></div>
          <div className="auth-form-heading">
            <span className="auth-kicker">{mode === 'login' ? 'YOUR WORKSPACE AWAITS' : 'JOIN TRADER KAVACH'}</span>
            <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
            <p>{mode === 'login' ? 'Sign in to continue to your control center.' : 'Set up your account and take control of your trading.'}</p>
          </div>

          <div className="auth-tabs auth-tabs-glass" role="tablist" aria-label="Account type">
            <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(''); }}>Sign in</button>
            <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setError(''); }}>Create account</button>
          </div>

          <form onSubmit={submit} className="auth-form auth-form-glass">
            {mode === 'signup' && <>
              <label>Full name<input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" autoComplete="name" required /></label>
              <label>Mobile number<input type="tel" inputMode="numeric" maxLength="10" value={phone} onChange={e => setPhone(e.target.value.replace(/\\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" autoComplete="tel" required /></label>
            </>}
            <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email" required /></label>
            <label>Password
              <span className="auth-password-wrap">
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength="6" required />
                <button type="button" className="auth-show-password" onClick={() => setShowPassword(v => !v)}>{showPassword ? 'HIDE' : 'SHOW'}</button>
              </span>
            </label>
            {error && <div className="alert alert-error" role="alert">{error}</div>}
            <button className="auth-submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in to your account' : 'Create my account'} <span>→</span></button>
          </form>

          <div className="auth-divider"><span>OR CONTINUE WITH</span></div>
          <button className="auth-google" type="button" onClick={googleLogin} disabled={busy}><span className="google-g">G</span> Continue with Google</button>
          <p className="auth-terms">By continuing, you agree to use Trader Kavach as a risk-management tool. Trading involves financial risk.</p>
        </div>
      </section>
    </main>
  );
}
