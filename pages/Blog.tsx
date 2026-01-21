
import React, { useState, useEffect } from 'react';
import { PenLine, Plus, Trash2, Share2, MessageSquare, Heart, Sparkles, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

// Interface atualizada para refletir as colunas do banco de dados do usuário
interface Post {
  id: string;
  titulo: string;
  descrição: string;
  created_at: string;
  type: 'reflection' | 'social';
  image?: string;
}

const Blog: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Fix: Explicitly type the newPost state to allow both 'reflection' and 'social' values for the 'type' field.
  const [newPost, setNewPost] = useState<{
    title: string;
    content: string;
    type: 'reflection' | 'social';
    image: string;
  }>({ title: '', content: '', type: 'reflection', image: '' });

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error("Erro ao buscar posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Função handleSubmit para envio dos dados ao Supabase
  const handleSubmit = async () => {
    if (!newPost.title || !newPost.content) {
      alert("Por favor, preencha o título e o conteúdo da sua ideia.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Mapeamento exato das colunas 'titulo' e 'descrição' solicitadas
      const { error } = await supabase
        .from('posts')
        .insert([{
          titulo: newPost.title,
          descrição: newPost.content,
          type: newPost.type,
          image: newPost.image || null
        }]);

      if (error) throw error;
      
      // Limpa o formulário e fecha o editor após o sucesso
      setNewPost({ title: '', content: '', type: 'reflection', image: '' });
      setIsEditorOpen(false);
      fetchPosts(); // Recarrega a lista para mostrar o novo post
    } catch (error) {
      console.error("Erro ao salvar post:", error);
      alert("Houve um erro ao salvar sua ideia no banco de dados. Verifique a conexão.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm("Tem certeza que deseja apagar esta ideia?")) return;

    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setPosts(posts.filter(p => p.id !== id));
    } catch (error) {
      console.error("Erro ao deletar post:", error);
    }
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-brand-cream/20">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <span className="font-typewriter text-brand-orange uppercase tracking-widest text-sm block">Pensamentos & Partilhas</span>
            <h1 className="font-alte text-5xl md:text-6xl text-brand-brown">Diário de Ideias</h1>
            <p className="font-typewriter text-brand-brown/70 max-w-xl">
              Um espaço compartilhado para registrar reflexões e fragmentos do cotidiano sob a lente da Psicologia Histórico-Cultural.
            </p>
          </div>
          
          <button 
            onClick={() => setIsEditorOpen(!isEditorOpen)}
            className="flex items-center gap-2 bg-brand-brown text-brand-cream px-6 py-4 rounded-full font-alte hover:bg-brand-orange transition-all shadow-lg hover:shadow-xl self-start"
          >
            {isEditorOpen ? <Trash2 size={20} /> : <Plus size={20} />}
            {isEditorOpen ? 'Cancelar' : 'Nova Ideia'}
          </button>
        </div>

        {/* Editor Panel */}
        {isEditorOpen && (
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
                  onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  className="w-full bg-transparent border-b border-brand-brown/10 py-4 font-alte text-3xl focus:outline-none focus:border-brand-orange transition-colors"
                />
                
                <div className="flex flex-wrap gap-4 mb-4">
                  <button 
                    onClick={() => setNewPost({...newPost, type: 'reflection'})}
                    className={`px-4 py-2 rounded-full font-alte text-sm transition-all ${newPost.type === 'reflection' ? 'bg-brand-orange text-white' : 'bg-brand-brown/5 text-brand-brown'}`}
                  >
                    Reflexão
                  </button>
                  <button 
                    onClick={() => setNewPost({...newPost, type: 'social'})}
                    className={`px-4 py-2 rounded-full font-alte text-sm transition-all ${newPost.type === 'social' ? 'bg-brand-pink text-white' : 'bg-brand-brown/5 text-brand-brown'}`}
                  >
                    Rede Social
                  </button>
                  <input 
                    type="text" 
                    placeholder="URL da Imagem (opcional)"
                    value={newPost.image}
                    onChange={(e) => setNewPost({...newPost, image: e.target.value})}
                    className="flex-grow bg-brand-brown/5 px-4 py-2 rounded-full font-typewriter text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/30"
                  />
                </div>

                <textarea 
                  placeholder="Escreva aqui o que está em seu pensamento..."
                  rows={6}
                  value={newPost.content}
                  onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  className="w-full bg-brand-cream/10 p-6 rounded-2xl border border-brand-brown/5 font-typewriter text-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 leading-relaxed"
                />

                <div className="flex justify-end">
                  <button 
                    onClick={handleSubmit}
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

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40">
            <Loader2 size={40} className="text-brand-orange animate-spin mb-4" />
            <p className="font-typewriter text-brand-brown/60">Buscando ideias no horizonte...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post: Post) => (
              <div 
                key={post.id} 
                className={`group relative bg-white rounded-[40px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-brand-brown/5 flex flex-col ${post.type === 'social' ? 'row-span-2' : ''}`}
              >
                {post.image && (
                  <div className="h-64 overflow-hidden">
                    <img src={post.image} alt={post.titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                )}
                
                <div className="p-8 space-y-4 flex-grow">
                  <div className="flex justify-between items-center mb-2">
                    {/* Fix: Explicitly typed 'post' ensures TS recognizes 'type' as the union 'reflection' | 'social', allowing comparisons and preventing narrowing errors. */}
                    <span className={`text-[10px] uppercase tracking-widest font-alte px-3 py-1 rounded-full ${post.type === 'social' ? 'bg-brand-pink/10 text-brand-pink' : 'bg-brand-orange/10 text-brand-orange'}`}>
                      {post.type === 'social' ? 'Rede Social' : 'Reflexão'}
                    </span>
                    <span className="font-typewriter text-[10px] text-brand-brown/40">
                      {new Date(post.created_at).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  
                  <h3 className="font-alte text-2xl text-brand-brown leading-tight group-hover:text-brand-orange transition-colors">
                    {post.titulo}
                  </h3>
                  
                  <p className="font-typewriter text-brand-brown/70 leading-relaxed whitespace-pre-wrap">
                    {post.descrição}
                  </p>
                  
                  <div className="pt-6 flex items-center justify-between border-t border-brand-brown/5">
                    <div className="flex gap-4 text-brand-brown/30">
                      <Heart size={18} className="hover:text-brand-pink transition-colors cursor-pointer" />
                      <MessageSquare size={18} className="hover:text-brand-orange transition-colors cursor-pointer" />
                      <Share2 size={18} className="hover:text-brand-yellow transition-colors cursor-pointer" />
                    </div>
                    <button 
                      onClick={() => handleDeletePost(post.id)}
                      className="opacity-0 group-hover:opacity-100 text-brand-pink/40 hover:text-brand-pink transition-all p-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <div className={`absolute top-0 right-10 w-8 h-4 ${post.type === 'social' ? 'bg-brand-pink/20' : 'bg-brand-orange/20'} rounded-b-lg`}></div>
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
    </div>
  );
};

export default Blog;
