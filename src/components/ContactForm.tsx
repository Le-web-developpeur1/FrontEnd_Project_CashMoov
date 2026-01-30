import { useForm } from "react-hook-form";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      firstName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Formulaire envoyé :", data);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-[#2A4793] mb-6 text-center">
        Contactez-nous
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Nom */}
        <div className="flex flex-col gap-2">
          <label className="font-medium">Nom</label>
          <input
            {...register("name", { required: "Le nom est obligatoire" })}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-[#2A4793] outline-none"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
        </div>

        {/* Prénom */}
        <div className="flex flex-col gap-2">
          <label className="font-medium">Prénom</label>
          <input
            {...register("firstName", { required: "Le prénom est obligatoire" })}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-[#2A4793] outline-none"
          />
          {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="font-medium">Email</label>
          <input
            {...register("email", { required: "L'email est obligatoire" })}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-[#2A4793] outline-none"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        </div>

        {/* Téléphone */}
        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="font-medium">Téléphone</label>
          <input
            {...register("phone")}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-[#2A4793] outline-none"
          />
        </div>

        {/* Sujet */}
        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="font-medium">Sujet</label>
          <input
            {...register("subject")}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-[#2A4793] outline-none"
          />
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="font-medium">Message</label>
          <textarea
            {...register("message")}
            rows={5}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-[#2A4793] outline-none resize-none"
          />
        </div>

        {/* Bouton */}
        <div className="md:col-span-2 flex justify-center">
          <button
            type="submit"
            className="bg-[#2A4793] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#1f356d] transition"
          >
            Envoyer le message
          </button>
        </div>

      </form>
    </div>
  );
}
