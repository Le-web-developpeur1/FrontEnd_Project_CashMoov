export default function SectionChoix() {
    return (
      <section className="py-20 bg-[#2A4793] mb-8">
        <div className="max-w-7xl mx-auto px-6">
  
          <div className="text-center mb-16 text-white">
            <h2 className="text-3xl md:text-4xl font-bold">
              Pourquoi choisir <span className="text-[#F7CE47]">Cash Moov</span> ?
            </h2>
            <p className="text-White mt-3 max-w-2xl mx-auto">
              Une solution complète pour tous vos besoins de transfert
            </p>
          </div>
  
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
  
            <div className="bg-[#D9DEEB] p-6 rounded-2xl shadown-xl text-center hover:scale-105 transition">
              <img src="src/assets/icons/instant.png" className="w-14 mx-auto mb-4" />
              <h3 className="text-xl font-semibold  mb-2">Transferts instantanés</h3>
              <p className="text-black text-sm">
                Envoyez de l'argent en quelques secondes, 24h/24 et 7j/7
              </p>
            </div>
  
            <div className="bg-[#D9DEEB] p-6 rounded-2xl shadown-xl text-center hover:scale-105 transition">
              <img src="src/assets/icons/security.png" className="w-14 mx-auto mb-4" />
              <h3 className="text-xl font-semibold  mb-2">100% sécurisé</h3>
              <p className="text-black text-sm">
                Vos transactions sont protégées par un cryptage de niveau bancaire
              </p>
            </div>
  
            <div className="bg-[#D9DEEB] p-6 rounded-2xl shadown-xl text-center hover:scale-105 transition">
              <img src="src/assets/icons/world.png" className="w-14 mx-auto mb-4" />
              <h3 className="text-xl font-semibold  mb-2">Réseau mondial</h3>
              <p className="text-black text-sm">
                Plus de 50 pays et 150 devises disponibles pour vos transferts
              </p>
            </div>
  
            <div className="bg-[#D9DEEB] p-6 rounded-2xl shadown-xl text-center hover:scale-105 transition">
              <img src="src/assets/icons/support.png" className="w-14 mx-auto mb-4" />
              <h3 className="text-xl font-semibold  mb-2">Support dédié</h3>
              <p className="text-black text-sm">
                Notre équipe est disponible pour vous aider à tout moment
              </p>
            </div>
  
          </div>
        </div>
      </section>
    );
  }
  