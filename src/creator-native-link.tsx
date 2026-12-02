"use client";

import React from "react";

export function CreatorNativeLink({ href, className, descriptionId, children }: {
  href: string;
  className?: string;
  descriptionId?: string;
  children: React.ReactNode;
}) {
  const preventActivation = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  // Keep the real href and native touch menu. Only ordinary activation is cancelled.
  return <a href={href} className={className} data-creator-native-link=""
    aria-describedby={descriptionId} onClick={preventActivation} onAuxClick={preventActivation}
    style={{ WebkitTouchCallout: "default" } as React.CSSProperties}>{children}</a>;
}
