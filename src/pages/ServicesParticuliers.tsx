import { SectionBanner } from '../components/SectionBanner';
import { ServiceCard } from '../components/ServiceCard';
import { SectionBanner2 } from './../components/SectionBanner2';
import { useNavigate } from 'react-router-dom';

export default function ServicesParticuliers() {
    const navigate = useNavigate();

    return (
        <section className="mt-20">
            <SectionBanner
                badge='Services pour Particuliers'
                title='Des solutions simples pour vos besoins quotidiens'
                description="Transférez de l'argent, rechargez vos proches, payez vos factures et bien plus encore, le tout depuis une seule application."
            />
            <div className="grid lg:grid-cols-2 md:grid-cols-1 gap-6 items-center ml-40 m-4">
                <ServiceCard
                    title="Portefeuille électronique"
                    description="Gérez votre argent facilement avec notre portefeuille numérique sécurisé et multidevise."
                    features={[
                        "Support de plus de 20 devises",
                        "Accès 24/7 depuis mobile",
                        "Interface intuitive et facile",
                        "Cartes virtuelles disponibles",
                        "Cashback sur certaines transactions",
                        " Bonus et promotions régulières",
                    ]}
                />

                <ServiceCard
                    title="Transfert d'argent international"
                    description="Envoyez de l'argent rapidement et en toute sécurité vers plus de 50 pays dans le monde entier."
                    features={[
                        "Transferts en temps réel",
                        "Taux de change compétitifs",
                        "Frais transparents dès 1€",
                        "Suivi en temps réel",
                        "Notifications SMS et email",
                        "Retrait en espèces ou virement bancaire",
                    ]}
                />
                <ServiceCard
                    title="Paiement de factures"
                    description="Payez vos factures d'électricité, d'eau, internet et plus encore, où que vous soyez."
                    features={[
                        "Paiement sécurisé et instantané",
                        "Paiements récurrents programmables",
                        "Multi-devises acceptées",
                        "Historique de paiements",
                        "Confirmation par email et SMS",
                    ]}
                />
                    <ServiceCard
                        title="Recharge mobile"
                        description="Rechargez votre téléphone ou celui de vos proches partout dans le monde en quelques clics."
                        features={[
                            "Recharge instantanée en moins de quelques secondes",
                            "Tous les opérateurs mobiles",
                            "Forfaits data et internet disponibles",
                            "Historique des recharges",
                            "Recharge programmée",
                        ]}
                    />
            </div>
            <SectionBanner2
                title='Prêt à commencer ?'
                description='Créez votre compte gratuitement et profitez de tous nos services dès maintenant'
                buttonLabel="Télécharger l’application"
                onButtonClick={() => navigate("/télécharger-app")}
            />

        </section>
    );
}