import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../lib/authContext';

const BlogLogin: React.FC = () => {
  const { user, loading: authLoading, signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) navigate('/blog', { replace: true });
  }, [authLoading, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { error: err } = await signIn(email, password);
      if (err) {
        setError(err.message || 'E-mail ou senha incorretos.');
        setLoading(false);
        return;
      }
      navigate('/blog', { replace: true });
    } catch {
      setError('Erro ao entrar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || user) {
    return (
      <div className="pt-32 pb-20 min-h-screen bg-brand-cream/20 flex flex-col items-center justify-center px-6">
        <Loader2 size={40} className="text-brand-orange animate-spin mb-4" />
        <p className="font-typewriter text-brand-brown/60">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-brand-cream/20 flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-brand-brown/70 hover:text-brand-orange font-typewriter text-sm mb-8 transition-colors"
        >
          <ArrowLeft size={18} />
          Voltar ao blog
        </Link>

        <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl border-t-8 border-brand-orange">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full bg-brand-orange/10 flex items-center justify-center">
              <LogIn size={24} className="text-brand-orange" />
            </div>
            <div>
              <h1 className="font-alte text-2xl text-brand-brown">Área da autora</h1>
              <p className="font-typewriter text-brand-brown/60 text-sm">
                Entre para publicar no blog
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block font-alte text-sm text-brand-brown mb-2">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full bg-brand-cream/30 border border-brand-brown/10 rounded-xl px-4 py-3 font-typewriter focus:outline-none focus:ring-2 focus:ring-brand-orange/30"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block font-alte text-sm text-brand-brown mb-2">
                Senha
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full bg-brand-cream/30 border border-brand-brown/10 rounded-xl px-4 py-3 font-typewriter focus:outline-none focus:ring-2 focus:ring-brand-orange/30"
                placeholder="••••••••"
              />
            </div>
            {error && (
              <div className="p-3 rounded-xl bg-brand-pink/10 border border-brand-pink/20">
                <p className="font-typewriter text-sm text-brand-pink">{error}</p>
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-brand-brown text-brand-cream py-4 rounded-full font-alte hover:bg-brand-orange transition-all disabled:opacity-50"
            >
              {loading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <LogIn size={20} />
              )}
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BlogLogin;
