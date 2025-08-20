import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('admin'); // par défaut admin
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        email,
        password,
        role,
      });
      alert('Inscription réussie');
      navigate('/connexion'); // Redirige vers la page de connexion
    } catch (err) {
      console.log(err);
      alert('Erreur lors de l’inscription');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-80 p-6 bg-green-100 shadow-2xl rounded-xl space-y-4">
      <h2 className="text-2xl font-bold text-center">Inscription</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="w-full border rounded p-3"
        required
      />

      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="w-full border rounded p-3"
        required
      />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="w-full border rounded p-3"
      >
        <option value="admin">Admin</option>
        <option value="user">Utilisateur</option>
      </select>

      <button type='submit' className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
        S’inscrire
      </button>
    </form>
  );
};

export default Register;
