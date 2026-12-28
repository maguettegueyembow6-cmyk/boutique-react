import { useState } from "react";
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import { catalogue } from "./catalogue.ts";
import type { LignePanier, Produit } from "./types.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <h2>Nos produits</h2>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>

        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;