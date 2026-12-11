import { REFERENCIAS } from "@/data/ciencia";

export function Citacao({ fontes }: { fontes: readonly number[] }) {
  if (!fontes.length) return null;
  return <span className="ml-2 inline-flex gap-1 align-middle text-sm font-semibold text-vivo">
    {fontes.map((id) => <a key={id} href={`#ref-${id}`} onClick={() => { const d = document.getElementById(`ref-${id}`)?.closest('details'); if (d) d.open = true; }} aria-label={`Referência ${id}: ${REFERENCIAS.find((r) => r.id === id)?.autores}`} className="inline-flex min-h-7 min-w-7 items-center justify-center rounded border border-vivo/20 bg-vivo/5 px-1 transition-colors hover:border-vivo hover:bg-vivo/10">{id}</a>)}
  </span>;
}
