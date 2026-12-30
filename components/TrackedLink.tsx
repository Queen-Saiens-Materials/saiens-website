"use client";

import { track } from "@vercel/analytics";
import Link from "next/link";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  /** 事件名稱，例：warranty_cta */
  event: string;
  /** 事件屬性，例：{ name: "register", page: "landing" } */
  props?: Record<string, string>;
  children: ReactNode;
} & ({ internal: true; href: string } | { internal?: false; href?: string });

/** 帶 Vercel Analytics 事件的連結；分析失敗不影響導頁。 */
export default function TrackedLink({ event, props, onClick, children, internal, href, ...rest }: Props) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    try {
      track(event, props);
    } catch {
      // analytics 不可用時靜默
    }
    onClick?.(e);
  };

  if (internal) {
    return (
      <Link href={href} {...rest} onClick={handleClick}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} {...rest} onClick={handleClick}>
      {children}
    </a>
  );
}
