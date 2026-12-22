import Link from "next/link";
import CarPriceEstimator from "@/components/CarPriceEstimator";

export default function EstimerVoiturePage() {
  return (
    <div className="min-h-screen bg-[#f7f8f6]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <Link
          href="/"
          className="text-sm font-medium text-[#965d72] transition hover:text-[#754354]"
        >
          ← Retour aux voitures
        </Link>
        <header className="mb-6 mt-6">
          <p className="text-sm font-semibold text-[#9e5e73]">
            Estimation gratuite
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#17231f]">
            Estimer le prix de votre voiture
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#66736d]">
            Renseignez les caractéristiques de votre véhicule pour obtenir une
            estimation automatique avec le modèle prédictif.
          </p>
        </header>
        <CarPriceEstimator
          vehicle={null}
          defaults={null}
          defaultsError={
            "Aucune caractéristique n’est présélectionnée. Renseignez tous les champs requis avant l’estimation."
          }
        />
      </div>
    </div>
  );
}
