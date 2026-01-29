import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PenLine, Plus, Trash2, Share2, MessageSquare, Heart, Sparkles, Loader2, X, Copy, Check, LogIn, LogOut, Pencil } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../lib/authContext';

interface Post {
  id: string;
  title: string;
  content: string;
  created_at: string;
  type: 'reflection' | 'social';
  image?: string;
}

const Blog: React.FC = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', type: 'reflection' as const, image: '' });
  const [sharePost, setSharePost] = useState<Post | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [editForm, setEditForm] = useState({ title: '', content: '', image: '' });
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const truncateContent = (text: string, maxLength: number = 150): string => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + '...';
  };

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPosts((data as Post[]) || []);
    } catch (err: unknown) {
      const e = err as { message?: string; code?: string };
      console.error('Erro ao buscar posts:', e);
      if (e?.message?.includes('Failed to fetch') || e?.code === 'ERR_NETWORK') {
        alert('Erro de conexão. Verifique a internet e se o projeto Supabase está ativo.');
      } else if ((e as { status?: number })?.status === 404) {
        alert('Tabela "posts" não encontrada no Supabase.');
      } else {
        alert(`Erro ao buscar posts: ${e?.message || 'Erro desconhecido'}`);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSavePost = async () => {
    if (!newPost.title || !newPost.content) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('posts').insert({
        title: newPost.title,
        content: newPost.content,
        type: newPost.type,
        image: newPost.image || null,
      });

      if (error) throw error;

      setNewPost({ title: '', content: '', type: 'reflection', image: '' });
      setIsEditorOpen(false);
      fetchPosts();
    } catch (err: unknown) {
      const e = err as { message?: string; status?: number };
      console.error('Erro ao salvar post:', e);
      if (e?.status === 401 || e?.status === 403) {
        alert('Sem permissão para criar posts. Faça login na área da autora.');
      } else {
        alert(`Erro ao salvar: ${e?.message || 'Erro desconhecido'}`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = async (id: string): Promise<boolean> => {
    if (!confirm('Tem certeza que deseja apagar esta ideia?')) return false;

    try {
      const { error } = await supabase.from('posts').delete().eq('id', id);
      if (error) throw error;
      setPosts((p) => p.filter((x) => x.id !== id));
      return true;
    } catch (err: unknown) {
      const e = err as { message?: string; status?: number };
      console.error('Erro ao deletar post:', e);
      if (e?.status === 401 || e?.status === 403) {
        alert('Sem permissão para deletar.');
      } else {
        alert(`Erro ao deletar: ${e?.message || 'Erro desconhecido'}`);
      }
      return false;
    }
  };

  const generatePostLink = (postId: string) => {
    const base = window.location.origin + window.location.pathname;
    return `${base}#/blog?post=${postId}`;
  };

  const handleShareClick = (e: React.MouseEvent, post: Post) => {
    e.stopPropagation();
    setSharePost(post);
    setLinkCopied(false);
  };

  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
  };

  const handleDeleteClick = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const deleted = await handleDeletePost(id);
    if (deleted && selectedPost?.id === id) {
      setSelectedPost(null);
      closeEdit();
    }
  };

  const openEdit = (post: Post) => {
    setEditingPost(post);
    setEditForm({ title: post.title, content: post.content, image: post.image || '' });
  };

  const closeEdit = () => {
    setEditingPost(null);
    setEditForm({ title: '', content: '', image: '' });
  };

  const handleSaveEdit = async () => {
    if (!editingPost || !editForm.title.trim() || !editForm.content.trim()) return;
    setIsSavingEdit(true);
    try {
      const { error } = await supabase
        .from('posts')
        .update({
          title: editForm.title.trim(),
          content: editForm.content.trim(),
          image: editForm.image.trim() || null,
        })
        .eq('id', editingPost.id);

      if (error) throw error;

      const updated: Post = {
        ...editingPost,
        title: editForm.title.trim(),
        content: editForm.content.trim(),
        image: editForm.image.trim() || undefined,
      };
      setPosts((p) => p.map((x) => (x.id === updated.id ? updated : x)));
      setSelectedPost(updated);
      closeEdit();
    } catch (err: unknown) {
      const e = err as { message?: string; status?: number };
      console.error('Erro ao editar post:', e);
      if (e?.status === 401 || e?.status === 403) {
        alert('Sem permissão para editar.');
      } else {
        alert(`Erro ao editar: ${e?.message || 'Erro desconhecido'}`);
      }
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleCopyLink = async () => {
    if (!sharePost) return;
    const link = generatePostLink(sharePost.id);
    try {
      await navigator.clipboard.writeText(link);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = link;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const handleShareFacebook = () => {
    if (!sharePost) return;
    const link = generatePostLink(sharePost.id);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`, '_blank', 'width=600,height=400');
  };

  const handleShareInstagram = () => {
    if (!sharePost) return;
    const link = generatePostLink(sharePost.id);
    navigator.clipboard.writeText(link).then(() => {
      alert('Link copiado! Cole no Instagram para compartilhar.');
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = link;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      alert('Link copiado! Cole no Instagram para compartilhar.');
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    });
  };

  const isAdmin = !!user;

  return (
    <div className="pt-32 pb-20 min-h-screen bg-brand-cream/20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <span className="font-typewriter text-brand-orange uppercase tracking-widest text-sm block">Pensamentos & Partilhas</span>
            <h1 className="font-alte text-5xl md:text-6xl text-brand-brown">Diário de Ideias</h1>
            <p className="font-typewriter text-brand-brown/70 max-w-xl">
              Um espaço compartilhado para registrar reflexões e fragmentos do cotidiano sob a lente da Psicologia Histórico-Cultural.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start">
            {authLoading ? (
              <Loader2 size={20} className="animate-spin text-brand-brown/50" />
            ) : isAdmin ? (
              <>
                <button
                  onClick={() => setIsEditorOpen(!isEditorOpen)}
                  className="flex items-center gap-2 bg-brand-brown text-brand-cream px-6 py-4 rounded-full font-alte hover:bg-brand-orange transition-all shadow-lg hover:shadow-xl"
                >
                  {isEditorOpen ? <Trash2 size={20} /> : <Plus size={20} />}
                  {isEditorOpen ? 'Cancelar' : 'Nova Ideia'}
                </button>
                <button
                  onClick={() => signOut()}
                  className="flex items-center gap-2 text-brand-brown/70 hover:text-brand-pink font-typewriter text-sm px-4 py-2 rounded-full border border-brand-brown/20 hover:border-brand-pink/30 transition-all"
                >
                  <LogOut size={18} />
                  Sair
                </button>
              </>
            ) : (
              <Link
                to="/blog/login"
                className="flex items-center gap-2 text-brand-brown/70 hover:text-brand-orange font-typewriter text-sm px-4 py-2 rounded-full border border-brand-brown/20 hover:border-brand-orange/30 transition-all"
              >
                <LogIn size={18} />
                Área da autora
              </Link>
            )}
          </div>
        </div>

        {isAdmin && isEditorOpen && (
          <div className="mb-20 animate-fade-in">
            <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl border-t-8 border-brand-orange relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <PenLine size={120} className="text-brand-orange" />
              </div>
              <div className="relative z-10 space-y-6">
                <input
                  type="text"
                  placeholder="Título da reflexão..."
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="w-full bg-transparent border-b border-brand-brown/10 py-4 font-alte text-3xl focus:outline-none focus:border-brand-orange transition-colors"
                />
                <div className="flex flex-wrap gap-4 mb-4">
                  <button
                    onClick={() => setNewPost({ ...newPost, type: 'reflection' })}
                    className={`px-4 py-2 rounded-full font-alte text-sm transition-all ${newPost.type === 'reflection' ? 'bg-brand-orange text-white' : 'bg-brand-brown/5 text-brand-brown'}`}
                  >
                    Reflexão
                  </button>
                  <button
                    onClick={() => setNewPost({ ...newPost, type: 'social' })}
                    className={`px-4 py-2 rounded-full font-alte text-sm transition-all ${newPost.type === 'social' ? 'bg-brand-pink text-white' : 'bg-brand-brown/5 text-brand-brown'}`}
                  >
                    Rede Social
                  </button>
                  <input
                    type="text"
                    placeholder="URL da Imagem (opcional)"
                    value={newPost.image}
                    onChange={(e) => setNewPost({ ...newPost, image: e.target.value })}
                    className="flex-grow bg-brand-brown/5 px-4 py-2 rounded-full font-typewriter text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/30"
                  />
                </div>
                <textarea
                  placeholder="Escreva aqui o que está em seu pensamento..."
                  rows={6}
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  className="w-full bg-brand-cream/10 p-6 rounded-2xl border border-brand-brown/5 font-typewriter text-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 leading-relaxed"
                />
                <div className="flex justify-end">
                  <button
                    onClick={handleSavePost}
                    disabled={isSubmitting}
                    className="bg-brand-brown text-brand-cream disabled:opacity-50 px-10 py-4 rounded-full font-alte hover:bg-brand-orange transition-all flex items-center gap-2 group"
                  >
                    {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} className="group-hover:animate-pulse" />}
                    {isSubmitting ? 'Publicando...' : 'Publicar Ideia'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-40">
            <Loader2 size={40} className="text-brand-orange animate-spin mb-4" />
            <p className="font-typewriter text-brand-brown/60">Buscando ideias no horizonte...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <div
                key={post.id}
                onClick={() => handlePostClick(post)}
                className={`group relative bg-white rounded-[40px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-brand-brown/5 flex flex-col cursor-pointer ${post.type === 'social' ? 'row-span-2' : ''}`}
              >
                {post.image && (
                  <div className="h-64 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                )}
                <div className="p-8 space-y-4 flex-grow">
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-[10px] uppercase tracking-widest font-alte px-3 py-1 rounded-full ${post.type === 'social' ? 'bg-brand-pink/10 text-brand-pink' : 'bg-brand-orange/10 text-brand-orange'}`}>
                      {post.type === 'social' ? 'Rede Social' : 'Reflexão'}
                    </span>
                    <span className="font-typewriter text-[10px] text-brand-brown/40">
                      {new Date(post.created_at).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <h3 className="font-alte text-2xl text-brand-brown leading-tight group-hover:text-brand-orange transition-colors">
                    {post.title}
                  </h3>
                  <p className="font-typewriter text-brand-brown/70 leading-relaxed" style={{ display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {truncateContent(post.content)}
                  </p>
                  {post.content.length > 150 && (
                    <span className="inline-block mt-2 text-brand-orange text-sm font-alte hover:underline">
                      Ler mais →
                    </span>
                  )}
                  <div className="pt-6 flex items-center justify-between border-t border-brand-brown/5">
                    <div className="flex gap-4 text-brand-brown/30">
                      <Heart size={18} className="hover:text-brand-pink transition-colors cursor-pointer" onClick={(e) => e.stopPropagation()} />
                      <MessageSquare size={18} className="hover:text-brand-orange transition-colors cursor-pointer" onClick={(e) => e.stopPropagation()} />
                      <Share2 size={18} className="hover:text-brand-yellow transition-colors cursor-pointer" onClick={(e) => handleShareClick(e, post)} />
                    </div>
                    {isAdmin && (
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedPost(post); openEdit(post); }}
                          className="text-brand-orange/60 hover:text-brand-orange p-2"
                          title="Editar"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={(e) => handleDeleteClick(e, post.id)}
                          className="text-brand-pink/40 hover:text-brand-pink p-2"
                          title="Apagar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className={`absolute top-0 right-10 w-8 h-4 ${post.type === 'social' ? 'bg-brand-pink/20' : 'bg-brand-orange/20'} rounded-b-lg`} />
              </div>
            ))}
          </div>
        )}

        {!loading && posts.length === 0 && (
          <div className="text-center py-40 bg-white/50 rounded-[60px] border-2 border-dashed border-brand-brown/10">
            <p className="font-typewriter text-brand-brown/40 italic">Ainda não há registros nesta escrivaninha...</p>
          </div>
        )}
      </div>

      {sharePost && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSharePost(null)}
        >
          <div
            className="bg-white rounded-[40px] p-8 max-w-md w-full shadow-2xl border-t-8 border-brand-orange relative animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setSharePost(null)} className="absolute top-6 right-6 text-brand-brown/40 hover:text-brand-brown transition-colors">
              <X size={24} />
            </button>
            <div className="space-y-6">
              <div>
                <h3 className="font-alte text-2xl text-brand-brown mb-2">Compartilhar</h3>
                <p className="font-typewriter text-brand-brown/70 text-sm">{sharePost.title}</p>
              </div>
              <div className="space-y-3">
                <button
                  onClick={handleShareFacebook}
                  className="w-full flex items-center gap-4 p-4 bg-[#1877F2]/10 hover:bg-[#1877F2]/20 rounded-2xl transition-all group"
                >
                  <div className="w-12 h-12 bg-[#1877F2] rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </div>
                  <span className="font-alte text-brand-brown group-hover:text-[#1877F2] transition-colors">Compartilhar no Facebook</span>
                </button>
                <button
                  onClick={handleShareInstagram}
                  className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-[#833AB4]/10 via-[#FD1D1D]/10 to-[#FCB045]/10 hover:from-[#833AB4]/20 hover:via-[#FD1D1D]/20 hover:to-[#FCB045]/20 rounded-2xl transition-all group"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                  <span className="font-alte text-brand-brown">Compartilhar no Instagram</span>
                </button>
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center gap-4 p-4 bg-brand-brown/5 hover:bg-brand-brown/10 rounded-2xl transition-all group"
                >
                  <div className="w-12 h-12 bg-brand-orange/20 group-hover:bg-brand-orange/30 rounded-full flex items-center justify-center transition-colors">
                    {linkCopied ? <Check size={24} className="text-brand-orange" /> : <Copy size={24} className="text-brand-orange" />}
                  </div>
                  <span className="font-alte text-brand-brown group-hover:text-brand-orange transition-colors">{linkCopied ? 'Link copiado!' : 'Copiar link'}</span>
                </button>
              </div>
              {linkCopied && (
                <div className="mt-4 p-3 bg-brand-cream/30 rounded-xl border border-brand-orange/20">
                  <p className="font-typewriter text-xs text-brand-brown/70 break-all">{generatePostLink(sharePost.id)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Post Completo / Edição */}
      {selectedPost && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in overflow-y-auto overscroll-contain"
          onClick={() => { setSelectedPost(null); closeEdit(); }}
        >
          <div
            className="bg-white rounded-t-3xl sm:rounded-[40px] pt-5 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8 md:p-10 lg:p-12 max-w-3xl w-full max-h-[94vh] sm:max-h-[90vh] shadow-2xl border-t-8 border-brand-orange relative animate-fade-in overflow-y-auto overscroll-contain flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => { setSelectedPost(null); closeEdit(); }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 -m-2 text-brand-brown/40 hover:text-brand-brown active:bg-brand-brown/5 rounded-full transition-colors z-10 touch-manipulation"
              aria-label="Fechar"
            >
              <X size={24} className="shrink-0" />
            </button>

            {editingPost && editingPost.id === selectedPost.id ? (
              /* Formulário de edição */
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <Pencil size={24} className="text-brand-orange" />
                  <h3 className="font-alte text-2xl text-brand-brown">Editar post</h3>
                </div>
                <input
                  type="text"
                  placeholder="Título"
                  value={editForm.title}
                  onChange={(e) => setEditForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full bg-brand-cream/30 border border-brand-brown/10 rounded-xl py-3 px-4 font-alte text-xl focus:outline-none focus:ring-2 focus:ring-brand-orange/30"
                />
                <input
                  type="text"
                  placeholder="URL da imagem (opcional)"
                  value={editForm.image}
                  onChange={(e) => setEditForm((f) => ({ ...f, image: e.target.value }))}
                  className="w-full bg-brand-cream/30 border border-brand-brown/10 rounded-xl py-2 px-4 font-typewriter text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/30"
                />
                <textarea
                  placeholder="Conteúdo"
                  rows={8}
                  value={editForm.content}
                  onChange={(e) => setEditForm((f) => ({ ...f, content: e.target.value }))}
                  className="w-full bg-brand-cream/30 border border-brand-brown/10 rounded-xl p-4 font-typewriter text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-brand-orange/30 resize-y"
                />
                <div className="flex flex-wrap gap-3 justify-end pt-4">
                  <button
                    onClick={closeEdit}
                    className="px-6 py-3 rounded-full font-alte text-brand-brown/70 hover:bg-brand-brown/5 transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSaveEdit}
                    disabled={isSavingEdit || !editForm.title.trim() || !editForm.content.trim()}
                    className="flex items-center gap-2 px-8 py-3 rounded-full font-alte bg-brand-brown text-brand-cream hover:bg-brand-orange disabled:opacity-50 transition-all"
                  >
                    {isSavingEdit ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}
                    {isSavingEdit ? 'Salvando...' : 'Salvar'}
                  </button>
                </div>
              </div>
            ) : (
              /* Visualização */
              <div className="flex flex-col min-h-0 flex-1">
                {selectedPost.image && (
                  <div className="w-full min-h-[180px] sm:min-h-[220px] h-[35vh] sm:h-[40vh] md:h-[42vh] max-h-[320px] sm:max-h-[380px] shrink-0 overflow-hidden rounded-xl sm:rounded-2xl mb-4 sm:mb-6 bg-brand-brown/5">
                    <img
                      src={selectedPost.image}
                      alt={selectedPost.title}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}

                <div className="space-y-4 sm:space-y-6 min-w-0 flex-1">
                  <div className="flex flex-wrap gap-2 sm:gap-4 justify-between items-center">
                    <span className={`text-[10px] sm:text-xs uppercase tracking-widest font-alte px-2.5 sm:px-3 py-1 rounded-full shrink-0 ${selectedPost.type === 'social' ? 'bg-brand-pink/10 text-brand-pink' : 'bg-brand-orange/10 text-brand-orange'}`}>
                      {selectedPost.type === 'social' ? 'Rede Social' : 'Reflexão'}
                    </span>
                    <span className="font-typewriter text-xs sm:text-sm text-brand-brown/40 shrink-0">
                      {new Date(selectedPost.created_at).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>

                  <h2 className="font-alte text-xl sm:text-2xl md:text-3xl lg:text-4xl text-brand-brown leading-tight break-words">
                    {selectedPost.title}
                  </h2>

                  <div className="min-w-0">
                    <p className="font-typewriter text-brand-brown/80 leading-relaxed whitespace-pre-wrap text-base sm:text-lg break-words [overflow-wrap:anywhere]">
                      {selectedPost.content}
                    </p>
                  </div>

                  <div className="pt-4 sm:pt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-brown/10 shrink-0">
                    <div className="flex gap-3 sm:gap-4 text-brand-brown/40">
                      <Heart size={18} className="sm:w-5 sm:h-5 hover:text-brand-pink transition-colors cursor-pointer shrink-0" />
                      <MessageSquare size={18} className="sm:w-5 sm:h-5 hover:text-brand-orange transition-colors cursor-pointer shrink-0" />
                      <Share2 size={18} className="sm:w-5 sm:h-5 hover:text-brand-yellow transition-colors cursor-pointer shrink-0" onClick={(e) => { e.stopPropagation(); handleShareClick(e, selectedPost); }} />
                    </div>
                    {isAdmin && (
                      <div className="flex items-center gap-1 sm:gap-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); openEdit(selectedPost); }}
                          className="text-brand-orange/60 hover:text-brand-orange active:bg-brand-orange/10 transition-all p-2 -m-2 rounded-full flex items-center gap-1.5 sm:gap-2 font-typewriter text-xs sm:text-sm touch-manipulation"
                          title="Editar"
                        >
                          <Pencil size={16} className="sm:w-[18px] sm:h-[18px] shrink-0" />
                          <span>Editar</span>
                        </button>
                        <button
                          onClick={(e) => handleDeleteClick(e, selectedPost.id)}
                          className="text-brand-pink/60 hover:text-brand-pink active:bg-brand-pink/10 transition-all p-2 -m-2 rounded-full touch-manipulation"
                          title="Apagar"
                        >
                          <Trash2 size={16} className="sm:w-[18px] sm:h-[18px] shrink-0" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
