"use client";

import { useState, Suspense } from "react";
import { Providers } from "@/components/providers/Providers";
import { Navigation } from "@/components/ui/Navigation";
import { MagneticCursor } from "@/components/ui/MagneticCursor";
import { Preloader } from "@/components/ui/Preloader";
import { Sections } from "@/components/ui/Sections";
import { PageTransition } from "@/components/ui/PageTransition";
import { KonamiEasterEgg } from "@/components/ui/KonamiEasterEgg";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Providers>
      <Suspense fallback={null}>
        <PageTransition>
          <MagneticCursor enabled={true}>
            <Preloader onComplete={() => setIsLoaded(true)} />
            {isLoaded && (
              <>
                <Navigation />
                <main className="relative" style={{ backgroundColor: "#0A0A0F", minHeight: "100vh" }}>
                  <Sections />
                </main>
              </>
            )}
            <KonamiEasterEgg />
          </MagneticCursor>
        </PageTransition>
      </Suspense>
    </Providers>
  );
}