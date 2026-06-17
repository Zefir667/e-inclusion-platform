"use client";

import { useEffect, useState } from "react";

export default function OnboardingRedirect() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      const onboarded = localStorage.getItem("einclusion_onboarded");
      if (!onboarded) {
        window.location.href = "/onboarding";
      }
    }
  }, [mounted]);

  return null;
}
