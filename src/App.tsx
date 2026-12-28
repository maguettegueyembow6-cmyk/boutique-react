import { useState } from "react";
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { catalogue } from "./catalogue.ts";

import type { LignePanier, Produit } from "./types.ts";
import { ajouterAuPanier, nombreArticles } from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <h2>Nos produits</h2>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>

        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}

export default App;
