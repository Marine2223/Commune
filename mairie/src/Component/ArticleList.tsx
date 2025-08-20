import { useEffect, useState } from 'react';
import axios from 'axios';
import ArticleCard from './ArticleCard';
import { Link } from "react-router-dom";

interface Article {
  _id: string;
  title: string;
  imageUrl: string;
  content: string;
}

interface Props {
  limit?: number;
}

const ArticleList = ({ limit }: Props) => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/articles')
      .then(res => {
        const data = limit ? res.data.slice(0, limit) : res.data;
        setArticles(data);
      });
  }, [limit]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {articles.map(article => (
        <ArticleCard key={article._id} {...article} />
      ))}
      <Link to="/TousArticles" className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-700 p-3">Voir plus</Link>
    </div>
  );
};

export default ArticleList;
