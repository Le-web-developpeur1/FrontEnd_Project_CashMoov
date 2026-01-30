import React from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  onDiscover?: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  features,
  onDiscover,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 lg:p-10 space-y-5 w-full max-w-lg transition-all hover:shadow-xl hover:-translate-y-1
    ">
      
      {/* Titre */}
      <h3 className="text-2xl font-bold text-[#2A4793]">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-700 leading-relaxed">
        {description}
      </p>

      {/* Liste des features */}
      <ul className="list-disc list-inside space-y-2 text-gray-800">
        {features.map((feature, index) => (
          <li key={index} className="text-sm md:text-base">
            {feature}
          </li>
        ))}
      </ul>

      {/* Bouton */}
      <button
        onClick={onDiscover}
        className="mt-4 w-full bg-[#2A4793] cursor-pointer text-white py-3 rounded-lg font-medium transition hover:bg-[#F7CE47] hover:text-[#2A4793] hover:font-bold"
      >
        Découvrir ce service
      </button>
    </div>
  );
};
