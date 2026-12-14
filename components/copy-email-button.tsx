"use client";

import type { ReactNode } from "react";
import { contactEmail } from "@/lib/site-data";
import { useToast } from "@/components/toast";
import { currentLang } from "@/components/t";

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
      toast(currentLang() === "ko" ? "이메일 주소를 복사했어요" : "Email address copied");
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
