// export default function Team () {
//     const team = [
//         {
//             name:"M. Barry Amadou Diao",
//             fonction: "DG Comptable",
//             image: "src/assets/images/DG.jpg"
//         },
//         {
//             name: "M. Barry Elhadj Ibrahima",
//             fonction: "DE de la santé",
//             image: "src/assets/images/DE S.jpg"
//         },
//         {
//             name: "M. Barry Mamadou Baïla",
//             fonction: "Proviseur",
//             image: "src/assets/images/Sen.jpg"
//         },
//         {
//             name: "M. Cissé Mamadou Saïdou",
//             fonction: "Censeur",
//             image: "src/assets/images/Pro.jpg"
//         },
//         {
//             name: "M. Barry Ibrahima Doghol",
//             fonction: "Conseiller Pédagogique",
//             image: ""
//         },
//         {
//             name: "M. Barry Mamadou Yaya",
//             fonction: "Surveillant Général",
//             image: ""
//         },
//         {
//             name: "M. Diallo Telly Baïllo",
//             fonction: "Directeur Primaire",
//             image: ""
//         },
//         {
//             name: "M. Dembadouno Sâa Alexis",
//             fonction: "Directeur Maternelle",
//             image: ""
//         },
//     ];

//     return (
//         <div className="pt-25 px-4 max-w-6xl mx-auto">
//             <h1 className="text-4xl font-bold mb-10 text-center">Notre Équipe</h1>
//             <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
//                 {team.map((member, index) => (
//                     <div 
//                         key={index}
//                         className="bg-white p-4 rounded shadow hover:shadow-lg transition"
//                     >
//                         <img 
//                             src={member.image} 
//                             alt={member.name} 
//                             className="w-32 h-45 mx-auto rounded-full object-cover mb-4"
//                         />
//                         <h3 className="text-xl font-semibold">{member.name}</h3>
//                         <p className="text-gray-500">{member.fonction}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     )
// }