import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ArticlePage = () => {
  const { id } = useParams();
  const [article, setArticle] = useState<any>(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/articles/${id}`)
      .then(res => setArticle(res.data));
  }, [id]);

  if (!article) return <p>Chargement...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img src={article.imageUrl} alt={article.title} className="w-full h-64 object-cover rounded" />
      <h1 className="text-4xl font-bold my-4">{article.title}</h1>
      <p>{article.content}</p>
    </div>
  );
};

export default ArticlePage;
