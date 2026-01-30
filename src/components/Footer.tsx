import { FaFacebook, FaTwitter, FaInstagram, FaLinkedinIn, FaAppStore } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const date = new Date().getFullYear();

  return (
    <footer className="bg-[#2A4793] text-white pt-12 pb-6 px-6 md:px-12">
      
      {/* TOP GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">

        {/* LOGO + DESCRIPTION */}
        <div>
          <h3 className="text-[#F7CE47] font-bold text-xl mb-4">Cash Moov</h3>
          <p className="leading-relaxed opacity-90">
            Votre partenaire de confiance pour les transferts internationaux.
          </p>
          <p className="mt-2 opacity-90">
            Disponible gratuitement sur iOS et Android.
          </p>

          {/* STORE BUTTONS */}
          <div className="space-y-3 mt-6">
            {/* App Store */}
            <a 
              href="#"
              className="flex items-center w-48 h-14 gap-3 bg-[#2A4793] hover:bg-gray-700 border-2 border-[#F7CE47] rounded-lg px-3 transition"
            >
              <FaAppStore className="h-6 w-6" />
              <div className="text-left">
                <p className="text-xs text-gray-300">Disponible sur</p>
                <p className="text-sm font-semibold">App Store</p>
              </div>
            </a>

            {/* Google Play */}
            <a 
              href="#"
              className="flex items-center w-48 h-14 gap-3 bg-[#2A4793] hover:bg-gray-700 border-2 border-[#F7CE47] rounded-lg px-3 transition"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              <div className="text-left">
                <p className="text-xs text-gray-300">Disponible sur</p>
                <p className="text-sm font-semibold">Google Play</p>
              </div>
            </a>
          </div>

          {/* SOCIALS */}
          <div className="flex gap-4 mt-6 text-xl">
            <a href="https://facebook.com"><FaFacebook /></a>
            <a href="https://twitter.com"><FaTwitter /></a>
            <a href="https://instagram.com"><FaInstagram /></a>
            <a href="https://linkedin.com"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-[#F7CE47] font-bold text-xl mb-4">Liens rapides</h3>
          <div className="flex flex-col space-y-4">
            <NavLink to="/" className="hover:text-[#F7CE47] transition">Accueil</NavLink>
            <NavLink to="/nos-services" className="hover:text-[#F7CE47] transition">Nos services</NavLink>
            <NavLink to="/notre-reseau" className="hover:text-[#F7CE47] transition">Notre Réseau</NavLink>
            <NavLink to="/contact" className="hover:text-[#F7CE47] transition">Contact</NavLink>
          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-[#F7CE47] font-bold text-xl mb-4">Services</h3>
          <div className="flex flex-col space-y-4">
            <p>Transfert d'argent</p>
            <p>Rechargement mobile</p>
            <p>Paiement de factures</p>
            <p>Portefeuille électronique</p>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-[#F7CE47] font-bold text-xl mb-4">Contact</h3>
          <p className="opacity-90">Adresse, email, téléphone…</p>
        </div>
      </div>

      {/* SEPARATOR */}
      <div className="border-b border-[#b39943] my-8"></div>

      {/* BOTTOM FOOTER */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-[#F7CE47] text-sm">
        <p>&copy; {date} Cash Moov | Tous droits réservés.</p>
        <a href="#" className="hover:text-white transition">Politique de confidentialité</a>
        <a href="#" className="hover:text-white transition">Conditions d'utilisation</a>
        <a href="#" className="hover:text-white transition">Mentions légales</a>
      </div>

    </footer>
  );
};

export default Footer;
