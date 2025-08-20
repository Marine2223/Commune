// import { Link } from "react-router-dom";
const Footer = () => {
    return (
        <div className="bg-blue-900 text-white pt-3 h-32 ">
        
        <div className="max-w-6xl mx-auto text-center px-4">
          <p>&copy; 2025 Commune de Djidja. Tous droits réservés.</p>
          <div className="mt-4">
            <a href="https://www.facebook.com" className="mx-4">Facebook</a>
            <a href="https://www.twitter.com" className="mx-4">Twitter</a>
            <a href="https://www.instagram.com" className="mx-4">Instagram</a>
          </div>
        </div>
        <div className="flex mt-10 justify-center">
            <div className="h-2 w-xl bg-lime-700 "></div>
            <div className="h-2 w-xl bg-amber-300"></div>
            <div className="h-2 w-xl bg-red-600"></div>                
        </div>
        </div>
    );
};

export default Footer;