"use client";

import { useState } from "react";
import { btnSmall } from "@/components/ui/styles";

/** Copies a link and says so for two seconds. */
export function CopyLinkButton({ url, label, copiedLabel }: { url: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={btnSmall}
      onClick={() =>
        void navigator.clipboard.writeText(url).then(
          () => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          },
          () => setCopied(false)
        )
      }
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
