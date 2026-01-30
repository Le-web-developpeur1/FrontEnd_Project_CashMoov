import { Mail, Phone, MapPin, Clock, PhoneCall } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  const contactInfo = [
    {
      icone: Phone,
      title: "Téléphone",
      details: ["+224621640000", "+224657640000"],
      color: "bg-[#2A4793]",
    },
    {
      icone: Mail,
      title: "Email",
      details: ["contact@cahmoov.net"],
      color: "bg-[#F7CE47]",
    },
    {
      icone: MapPin,
      title: "Adresse",
      details: ["Immeuble Sonit, Avenue de la république, Kaloum BP : 3602"],
      color: "bg-[#2A4793]",
    },
    {
      icone: Clock,
      title: "Horaires",
      details: ["Lun-Ven: 8h-17h30"],
      color: "bg-[#F7CE47]",
    },
  ];

  const faqs = [
    {
      questions: "Combien de temps prend un transfert ?",
      answer:
        "La plupart des transferts sont effectués en quelques minutes. Les transferts bancaires peuvent prendre 1-2 jours ouvrables.",
    },
    {
      questions: "Quels sont les frais de transfert ?",
      answer:
        "Nos frais varient selon le montant et la destination. Utilisez notre calculateur pour obtenir un devis précis.",
    },
    {
      questions: "Comment suivre mon transfert ?",
      answer:
        "Vous recevez un numéro de suivi unique pour chaque transfert. Connectez-vous à votre compte pour suivre l'état en temps réel.",
    },
    {
      questions: "Mes données sont-elles sécurisées ?",
      answer:
        "Oui, nous utilisons un cryptage de niveau bancaire et respectons les normes de sécurité internationales.",
    },
  ];

  return (
    <div className="mt-8">
      {/* HEADER */}
      <div className="mt-20 bg-[#2A4793] text-center py-16 px-4">
        <h2 className="text-[#F7CE47] text-3xl font-bold mb-4">Contactez-nous</h2>
        <p className="text-white text-lg">
          Notre équipe est à votre écoute pour répondre à toutes vos questions
        </p>
      </div>

      {/* CONTACT INFO */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 ${info.color} rounded-xl mb-4`}
                >
                  <info.icone className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {info.title}
                </h3>
                {info.details.map((detail, id) => (
                  <p key={id} className="text-gray-600 text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM + FAQ */}
      <div className="bg-[#D9DEEB] py-16 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">

          {/* FORMULAIRE */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h4 className="text-3xl font-semibold text-gray-900 mb-6">
              Envoyez-nous un message
            </h4>
            <ContactForm />
          </div>

          {/* FAQ + SUPPORT */}
          <div className="mt-16">
            <h4 className="text-3xl font-semibold text-gray-900 mb-6">
              Questions fréquentes
            </h4>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow"
                >
                  <h5 className="text-lg font-semibold text-gray-900 mb-2">
                    {faq.questions}
                  </h5>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>

            {/* SUPPORT */}
            <div className="mt-10 rounded-2xl bg-[#2A4793] p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-3">Support 24/7</h3>
              <p className="text-blue-100 mb-6">
                Notre équipe est disponible à tout moment pour vous aider
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-[#2A4793] px-5 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-100 transition">
                  <PhoneCall className="h-5 w-5" /> Appeler
                </button>

                <button className="bg-white text-[#2A4793] px-5 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-100 transition">
                  <Mail className="h-5 w-5" /> Email
                </button>

                <button className="bg-white text-[#2A4793] px-5 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-100 transition">
                  <FaWhatsapp className="h-5 w-5" /> WhatsApp
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
