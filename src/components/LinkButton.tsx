"use client";
import { Button, type ButtonProps } from "antd";
import { useRouter } from "next/navigation";

/** Ant Design Button that renders a real <a href> and navigates client-side (no full reload) for internal links. */
export default function LinkButton({ href, onClick, ...props }: ButtonProps & { href: string }) {
  const router = useRouter();
  return (
    <Button
      {...props}
      href={href}
      onMouseEnter={() => router.prefetch(href)}
      onClick={(e) => {
        onClick?.(e);
        const m = e as React.MouseEvent;
        if (m.defaultPrevented || m.button !== 0 || m.metaKey || m.ctrlKey || m.shiftKey || m.altKey || href.startsWith("#")) return;
        e.preventDefault();
        router.push(href);
      }}
    />
  );
}
