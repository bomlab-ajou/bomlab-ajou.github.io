import Image from "next/image";
import { site } from "@/content/site";
import { versioned } from "@/lib/asset-version";

/**
 * The lab logo: B, O and M drawn as point tracks, with "Lab". One file per
 * theme, swapped by the `.dark` class, because the blue that reads on white is
 * too dark on the dark background. Sources and the other drafts live outside
 * the repo in bom-lab-assets/logo/.
 *
 * A server component (it reads the files to version their URLs), so the
 * header, which runs on the client, receives it as a prop.
 */
export function Logo({ className }: { className?: string }) {
  // viewBox 420.19 × 89.85
  const size = { width: 420, height: 90 };
  return (
    <>
      <span className="sr-only">{site.name}</span>
      <Image
        src={versioned("/brand/bom-lab-logo.svg")}
        alt=""
        {...size}
        priority
        className={`w-auto dark:hidden ${className ?? ""}`}
      />
      <Image
        src={versioned("/brand/bom-lab-logo-dark.svg")}
        alt=""
        {...size}
        priority
        className={`hidden w-auto dark:block ${className ?? ""}`}
      />
    </>
  );
}
