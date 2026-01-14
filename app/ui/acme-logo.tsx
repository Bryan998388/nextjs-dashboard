import { GlobeAltIcon } from '@heroicons/react/24/outline';
// /app/ui/acme-logo.tsx
import { lusitana } from '@/app/ui/fonts';  // Importa correctamente la fuente Lusitana



export default function AcmeLogo() {
  return (
    <div
      className={`${lusitana.className} flex flex-row items-center leading-none text-white`}
    >
      <GlobeAltIcon className="h-12 w-12 rotate-[15deg]" />
      <p className="text-[44px]">Acme</p>
    </div>
  );
}
