import { valueLoop } from "@/lib/content";

type ValueLoopDiagramProps = {
  caption?: string;
};

// Bucle iterativo 3Labs – EFI – Empresas. Muestra retroalimentación, no una
// correspondencia rígida entre Sentir/Dimensionar/Transformar y D1/D2/D3.
export function ValueLoopDiagram({ caption }: ValueLoopDiagramProps) {
  return (
    <figure className="diagram-stage relative mt-12 overflow-hidden p-5 sm:p-8">
      <div className="adaptive-grid absolute inset-0 opacity-30" />
      <ol
        aria-label="Bucle iterativo de creación y captura de valor"
        className="relative grid gap-3 md:grid-cols-5"
      >
        {valueLoop.map((step, index) => (
          <li
            className="diagram-card relative flex min-h-32 flex-col p-4"
            key={step}
          >
            <span className="text-sm text-trinomio-cyan">0{index + 1}</span>
            <span className="mt-4 text-base font-semibold leading-snug text-white">
              {step}
            </span>
            {index < valueLoop.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-trinomio-cyan md:block"
              >
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="relative mt-4 flex items-center gap-3 border border-dashed border-trinomio-green/45 px-4 py-3 text-sm text-[#E2E6E9]/88">
        <span aria-hidden="true" className="text-trinomio-green">
          ↺
        </span>
        <span>
          El aprendizaje vuelve a la prospectiva y el ciclo comienza de nuevo.
        </span>
      </div>
      {caption ? (
        <figcaption className="relative mt-5 max-w-4xl text-sm leading-6 text-[#E2E6E9]/72">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
