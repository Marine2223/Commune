import { useEffect, useState } from 'react';
import axios from 'axios';

const Publi = () => {
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [content, setContent] = useState('');
  const [user, setUser] = useState<{ role: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error("Erreur lors de la récupération de l'utilisateur");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:5000/api/articles',
        { title, imageUrl, content },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Article publié !");
      setTitle('');
      setImageUrl('');
      setContent('');
    } catch (err) {
      alert("Erreur lors de la publication.");
    }
  };

  if (loading) return <p className="text-center mt-20">Chargement...</p>;
  if (!user || user.role !== 'admin') return <p className="text-center mt-20 text-red-500">Accès refusé</p>;

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto mt-40 p-6 bg-green-100 shadow-2xl rounded-xl space-y-4">
      <h2 className="text-2xl font-bold text-center">Publier un article</h2>

      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border rounded p-3"
        required
      />

      <input
        type="text"
        placeholder="URL de l’image"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        className="w-full border rounded p-3"
        required
      />

      <textarea
        placeholder="Contenu de l’article"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border rounded p-2 h-40"
        required
      />

      <button type="submit" className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-700">
        Publier
      </button>
    </form>
  );
};

export default Publi;
