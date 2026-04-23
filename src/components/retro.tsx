"use client";

import Link from "next/link";
import { Button, Card, Input, TextArea } from "pixel-retroui";
import { clsx } from "clsx";

export function RetroCard({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card bg="var(--paper-soft)" textColor="var(--ink)" borderColor="var(--ink)" shadowColor="var(--ink)" className={className}>
      {children}
    </Card>
  );
}

export function RetroButton({
  children,
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "plain";
}) {
  const colors = {
    primary: { bg: "var(--audd)", textColor: "var(--paper-soft)" },
    secondary: { bg: "var(--amber)", textColor: "var(--ink)" },
    danger: { bg: "var(--gum)", textColor: "var(--paper-soft)" },
    plain: { bg: "var(--paper)", textColor: "var(--ink)" }
  }[variant];

  return (
    <Button
      {...props}
      {...colors}
      borderColor="var(--ink)"
      shadow="var(--ink)"
      className={clsx("focusable min-h-11", className)}
    >
      {children}
    </Button>
  );
}

export function RetroLinkButton({
  href,
  children,
  variant = "primary",
  className
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "plain";
  className?: string;
}) {
  const variantClass = {
    primary: "bg-[var(--audd)] text-[var(--paper-soft)]",
    secondary: "bg-[var(--amber)] text-[var(--ink)]",
    plain: "bg-[var(--paper)] text-[var(--ink)]"
  }[variant];

  return (
    <Link
      href={href}
      className={clsx(
        "focusable inline-flex min-h-11 items-center justify-center border border-[var(--ink)] px-4 py-2 text-sm font-semibold",
        variantClass,
        className
      )}
    >
      {children}
    </Link>
  );
}

export function RetroInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Input
      {...props}
      bg="var(--paper-soft)"
      textColor="var(--ink)"
      borderColor="var(--ink)"
      className={clsx("focusable min-h-11 w-full", props.className)}
    />
  );
}

export function RetroTextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <TextArea
      {...props}
      bg="var(--paper-soft)"
      textColor="var(--ink)"
      borderColor="var(--ink)"
      className={clsx("focusable min-h-32 w-full", props.className)}
    />
  );
}

export function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="font-black uppercase">{label}</span>
      {children}
      {error ? <span className="text-xs text-[var(--danger)]">{error}</span> : null}
    </label>
  );
}
