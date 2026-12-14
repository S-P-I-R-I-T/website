"use client";

import type { ReactNode } from "react";
import { contactEmail } from "@/lib/site-data";
import { useToast } from "@/components/toast";

type CopyEmailButtonProps = {
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
};

export function CopyEmailButton({ className, children, ...rest }: CopyEmailButtonProps) {
  const toast = useToast();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      toast("Email address copied");
    } catch {
      toast(contactEmail);
    }
  };

  return (
    <button type="button" onClick={copy} className={className} aria-label={rest["aria-label"]}>
      {children}
    </button>
  );
}
