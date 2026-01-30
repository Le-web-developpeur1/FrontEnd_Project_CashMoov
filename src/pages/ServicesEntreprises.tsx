import { SectionBanner } from '../components/SectionBanner';
import { SectionBanner2 } from '../components/SectionBanner2';
import { ServiceCard } from '../components/ServiceCard';
import { useNavigate } from 'react-router-dom';

export default function ServicesEntreprises() {
    const navigate = useNavigate();
    return (
        <section className="mt-20">
            <SectionBanner
                badge='Solutions pour Entreprises'
                title='Des solutions professionnelles pour votre croissance internationale'
                description="Gérez vos paiements internationaux, votre trésorerie et vos transactions en toute simplicité avec nos outils dédiés aux entreprises."
            />
            <div className="grid lg:grid-cols-2 md:grid-cols-1 gap-6 items-center ml-40 m-4">
                <ServiceCard
                    title="Paiements internationaux B2B"
                    description="Gérez vos paiements fournisseurs et partenaires à l'international avec des taux préférentiels."
                    features={[
                        "Taux de change négociés pour les entreprises",
                        "Paiements groupés jusqu'à 1000 bénéficiaires",
                        "Validation multi-niveaux pour plus de sécurité",
                        "Rapports détaillés et traçabilité complète",
                        "Support prioritaire dédié",
                        "Intégration API pour automatisation",
                    ]}
                />

                <ServiceCard
                    title="Gestion de la paie internationale"
                    description="Payez vos employés et collaborateurs à l'étranger de manière simple et sécurisée."
                    features={[
                        "Virements salariaux automatisés",
                        "Multi-devises et multi-pays",
                        "Conformité réglementaire assurée",
                        "Historique et archivage sécurisé",
                        "Bulletins de paie intégrés",
                        "Support des paiements récurrents",
                    ]}
                />
                <ServiceCard
                    title="Solutions de trésorerie"
                    description="Optimisez votre trésorerie avec nos comptes multi-devises et outils de gestion."
                    features={[
                        "Comptes multi-devises professionnels",
                        "Conversion en temps réel",
                        "Prévisions de trésorerie",
                        "Alertes et notifications personnalisées",
                        "Cartes corporate pour vos équipes ",
                    ]}
                />
                    <ServiceCard
                        title="Solutions e-commerce"
                        description="Acceptez les paiements internationaux et développez votre activité à l'échelle mondiale."
                        features={[
                            "Passerelle de paiement internationale",
                            "Acceptation de 150+ devises",
                            "Protection contre la fraude",
                            "Réconciliation automatique",
                            "API REST et webhooks",
                        ]}
                    />
            </div>
            <SectionBanner2
                title='Prêt à faire évoluer votre entreprise ?'
                description='Rejoignez plus de 5000 entreprises qui nous font confiance pour leurs paiements internationaux'
                buttonLabel='Contactez-nous'
                onButtonClick={() => navigate("/contact")}
            />

        </section>
    );
}