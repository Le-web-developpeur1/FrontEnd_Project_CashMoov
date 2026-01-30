

export default function PartnerSlider() {
    const partners = [
        {
            name: "MTN Mobile Money",
            logo: "src/assets/images/slide/mtn.png",
        },
        {
            name: "Orange Money",
            logo: "src/assets/images/slide/orange_money.jpg",
        },
        {
            name: "LAGUIPRES Sarl",
            logo: "src/assets/images/slide/lagui.jpeg",
        },
        {
            name: "PricewhiterhouseCoopers",
            logo: "src/assets/images/slide/pwc.png",
        },
        {
            name: "BATIPRO",
            logo: "src/assets/images/slide/batipro.png",
        },
        {
            name: "Performance-Guinée",
            logo: "src/assets/images/slide/performance.jpeg",
        },
    ];
  
    const loopPartners = [...partners, ...partners];
  
    return (
      <div className="w-full overflow-hidden py-10">
        <h1 className="m-3 text-center font-bold mb-10 text-3xl text-[#2A4793]">Nos partenaires de confiance</h1>
        <p className="m-3 text-center mb-20 text-xl">Nous travaillons avec les meilleurs pour vous offrir un service d'excellence</p>
        <div className="flex gap-6 animate-scroll">
          {loopPartners.map((partner, index) => (
            <div
              key={index}
              className="min-w-[300px] h-[90px] bg-white shadow-lg rounded-xl flex flex-row items-center justify-center gap-3 p-4"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-16 h-16 object-contain"
              />
              <p className="text-gray-800 font-semibold text-center text-sm">
                {partner.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  