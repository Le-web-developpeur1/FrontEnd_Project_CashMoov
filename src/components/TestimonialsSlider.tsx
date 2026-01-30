export default function TestimonialsSlider() {
    const testimonials = [
      {
        name: "Fatou Sow",
        country: "Abidjan, Côte d'Ivoire",
        flag: "🇨🇮",
        photo: "/testimonials/fatou.jpg", 
        text: "L'application est très intuitive et le service client est exceptionnel. J'utilise Cash Moov depuis 2 ans et je n'ai jamais été déçue.",
        rating: 5,
      },
      {
        name: "Fatou Sow",
        country: "Abidjan, Côte d'Ivoire",
        flag: "🇨🇮",
        photo: "/testimonials/fatou.jpg",
        text: "L'application est très intuitive et le service client est exceptionnel. J'utilise Cash Moov depuis 2 ans et je n'ai jamais été déçue.",
        rating: 2,
      },
      {
        name: "Fatou Sow",
        country: "Abidjan, Côte d'Ivoire",
        flag: "🇨🇮",
        photo: "/testimonials/fatou.jpg",
        text: "L'application est très intuitive et le service client est exceptionnel. J'utilise Cash Moov depuis 2 ans et je n'ai jamais été déçue.",
        rating: 4,
      },
      {
        name: "Fatou Sow",
        country: "Abidjan, Côte d'Ivoire",
        flag: "🇨🇮",
        photo: "/testimonials/fatou.jpg",
        text: "L'application est très intuitive et le service client est exceptionnel. J'utilise Cash Moov depuis 2 ans et je n'ai jamais été déçue.",
        rating: 3,
      },
      
    ];
  
    const loopTestimonials = [...testimonials, ...testimonials];
  
    return (
      <section className=" bg-gray-50">
        <div className="max-full mx-auto text-center">
  
          <h2 className="text-3xl md:text-4xl font-bold text-[#2A4793]">
            Ce que disent nos clients
          </h2>
          <p className="text-gray-600 mt-2">
            Plus de 100 000 utilisateurs satisfaits à travers le monde
          </p>
  
          <div className="w-full overflow-hidden mt-12">
            <div className="flex gap-5 animate-scroll">
              {loopTestimonials.map((t, index) => (
                <div
                  key={index}
                  className="min-w-[350px] mb-8 bg-white shadow-lg rounded-2xl p-5 text-left"
                >
                  <div className="flex text-yellow-400 text-xl mb-4">
                    {"★".repeat(t.rating)}
                  </div>
  
                  <p className="text-gray-700 italic mb-6">
                    "{t.text}"
                  </p>
  
                  <div className="flex items-center gap-4">
                    <img
                      src={t.photo}
                      alt={t.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
  
                    <div>
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      <p className="text-gray-600 text-sm">
                        {t.flag} {t.country}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
  
        </div>
      </section>
    );
  }
  