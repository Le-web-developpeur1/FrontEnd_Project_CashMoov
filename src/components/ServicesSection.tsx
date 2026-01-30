import { useNavigate } from "react-router-dom";

export default function ServicesSection() {
  const navigate = useNavigate();


  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-[#2A4793]">Des services adaptés à </span>
            <span className="text-[#F7CE47]">chaque besoin</span>
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Que vous soyez particulier ou entreprise, Cash Moov vous accompagne avec des solutions sur mesure
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* PARTIE PARTICULIERS */}
          <div className="bg-[#D9DEEB] shadow-lg rounded-2xl p-8 border border-gray-200 text-center">
            
            <div className="bg-gray-100 rounded-xl py-2 px-4 inline-block mb-4">
              <h3 className="text-xl font-semibold text-[#2A4793]">Particuliers</h3>
            </div>

            <p className="text-gray-600">
              Gérez votre argent simplement et envoyez des fonds à vos proches partout dans le monde
            </p>

            <ul className="mt-6 space-y-4 text-gray-700">
              <li className="bg-white rounded-xl p-4 shadow flex items-center gap-4">
                <img src="src/assets/images/moe.png" className="w-12 h-12" />
                <div className="text-left">
                  <p className="font-semibold">Transferts internationaux</p>
                  <p className="text-gray-500 text-sm">Envoyez de l'argent vers plus de 50 pays en quelques clics</p>
                </div>
              </li>

              <li className="bg-white rounded-xl p-4 shadow flex items-center gap-4">
                <img src="src/assets/images/moe.png" className="w-12 h-12" />
                <div className="text-left">
                  <p className="font-semibold">Paiement mobile</p>
                  <p className="text-gray-500 text-sm">Payez vos factures et effectuez vos achats facilement</p>
                </div>
              </li>

              <li className="bg-white rounded-xl p-4 shadow flex items-center gap-4">
                <img src="src/assets/images/moe.png" className="w-12 h-12" />
                <div className="text-left">
                  <p className="font-semibold">GiftCard</p>
                  <p className="text-gray-500 text-sm">Contrôlez vos dépenses avec nos cartes virtuelles</p>
                </div>
              </li>
            </ul>

            <button 
              onClick={() => navigate("/services-particuliers")}
              className="mt-8 bg-[#2A4793] text-white px-6 py-3 rounded-xl hover:bg-[#1f356d] transition mx-auto"
            >
              Découvrir tous les services
            </button>
          </div>

          {/* PARTIE ENTREPRISES */}
          <div className="bg-[#D9DEEB] shadow-lg rounded-2xl p-8 border border-gray-200 text-center">

            <div className="bg-gray-100 rounded-xl py-2 px-4 inline-block mb-4">
              <h3 className="text-xl font-semibold text-[#2A4793]">Entreprises</h3>
            </div>

            <p className="text-gray-600">
              Gérez votre argent simplement et envoyez des fonds à vos proches partout dans le monde
            </p>

            <ul className="mt-6 space-y-4 text-gray-700">
              <li className="bg-white rounded-xl p-4 shadow flex items-center gap-4">
                <img src="src/assets/images/moe.png" className="w-12 h-12" />
                <div className="text-left">
                  <p className="font-semibold">Paiements en masse</p>
                  <p className="text-gray-500 text-sm">Effectuez des paiements groupés à vos employés et fournisseurs</p>
                </div>
              </li>

              <li className="bg-white rounded-xl p-4 shadow flex items-center gap-4">
                <img src="src/assets/images/moe.png" className="w-12 h-12" />
                <div className="text-left">
                  <p className="font-semibold">API & Intégration</p>
                  <p className="text-gray-500 text-sm">Intégrez nos solutions de paiement dans vos systèmes</p>
                </div>
              </li>

              <li className="bg-white rounded-xl p-4 shadow flex items-center gap-4">
                <img src="src/assets/images/moe.png" className="w-12 h-12" />
                <div className="text-left">
                  <p className="font-semibold">Gestion d'équipe</p>
                  <p className="text-gray-500 text-sm">Gérez les accès et permissions de votre équipe</p>
                </div>
              </li>
            </ul>

            <button 
              onClick={() => navigate("/services-particuliers")}
              className="mt-8 bg-[#2A4793] text-white px-6 py-3 rounded-xl hover:bg-[#1f356d] transition mx-auto"
            >
              Découvrir tous les services
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
