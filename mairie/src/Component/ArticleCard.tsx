import { Link } from 'react-router-dom';

interface ArticleProps {
  _id: string;
  title: string;
  imageUrl: string;
  content: string;
}

const ArticleCard = ({ _id, title, imageUrl, content }: ArticleProps) => {
  return (
    <div className="border p-4 rounded shadow-md">
      <img src={imageUrl} alt={title} className="h-40 w-full object-cover rounded" />
      <h2 className="font-bold text-xl mt-2">{title}</h2>
      <p>{content.slice(0, 100)}...</p>
      <Link to={`/article/${_id}`} className="text-blue-500 mt-2 inline-block">Lire plus</Link>
    </div>
  );
};

export default ArticleCard;
