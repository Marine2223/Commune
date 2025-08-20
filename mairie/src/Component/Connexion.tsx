// src/pages/LoginForm.tsx
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Connexion = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token); // Sauvegarde le token
      navigate('/admin'); // Redirige vers la page d'administration
    } catch (err) {
      alert("Identifiants incorrects");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-80 p-6 bg-green-100 shadow-2xl rounded-xl space-y-4">
      <h2 className="text-2xl font-bold text-center">Connectez-vous</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="w-full border rounded p-2"
        required
      />
    
      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="w-full border rounded p-2"
        required
      />
      <button type='submit' className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-700 p-3">
      Se connecter
      </button>
    </form>
  );
};

export default Connexion;
