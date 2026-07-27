import { useCallback, useState } from "react";
import Background from "./components/Background";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import WorkflowGrid from "./components/WorkflowGrid";
import WorkflowModal from "./components/WorkflowModal";
import type { Workflow } from "./data/types";

export default function App() {
  const [activeWorkflow, setActiveWorkflow] = useState<Workflow | null>(null);

  const handleClose = useCallback(() => setActiveWorkflow(null), []);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200 antialiased">
      <Background />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <WorkflowGrid onSelect={setActiveWorkflow} />
        </main>
        <Footer />
      </div>
      {activeWorkflow && (
        <WorkflowModal workflow={activeWorkflow} onClose={handleClose} />
      )}
    </div>
  );
}
