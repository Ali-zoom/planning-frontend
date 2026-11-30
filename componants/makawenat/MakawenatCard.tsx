"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Building2, ChevronRight, FolderOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
  name: string;
  amount: number | string;
  nameLabel?: string;
  amountLabel?: string;
  currency?: string;
  company?: string | null;
  badge?: ReactNode;
  icon?: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const formatAmount = (value: number | string) => {
  const n = Number(value);
  return Number.isNaN(n) ? String(value) : n.toLocaleString("en-US");
};

export function MakawenatCard({
  name,
  amount,
  nameLabel = "اسم المكون",
  amountLabel = "كلفة الاحالة",
  currency = "IQD",
  company="sub",
  badge="badge",
  icon,
  href,
  onClick,
  className,
}: ProjectCardProps) {
  const interactive = !!href || !!onClick;

  const card = (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={interactive ? { scale: 0.98 } : undefined}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn("group h-full", className)}
    >
      <Card className="h-full gap-0 overflow-hidden rounded-2xl p-0 transition-shadow duration-300 group-hover:shadow-xl">
        {/* hero banner */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/70 p-4 text-primary-foreground">
          <div className="pointer-events-none absolute -end-6 -top-6 size-24 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-10 start-10 size-20 rounded-full bg-white/10" />

          <div className="relative flex items-start justify-between gap-2">
            <p className="text-xs opacity-80">{amountLabel}</p>
            {badge && (
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-medium backdrop-blur-sm">
                {badge}
              </span>
            )}
          </div>

          <p className="relative mt-1 truncate text-2xl font-extrabold tabular-nums tracking-tight">
              <span className="ms-1.5 text-xs font-medium opacity-80">
              {currency}
            </span>
            {amount.toLocaleString("en-US")}
          
          </p>
        </div>

        {/* details */}
        <div className="flex flex-1 items-center gap-3 p-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            {icon ?? <FolderOpen className="size-5" />}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-muted-foreground">{nameLabel}</p>
            <h3 className="line-clamp-2 text-sm font-semibold leading-5">
              {name}
            </h3>
            
              <div className="mt-1 flex items-center gap-x-1 text-xs text-muted-foreground">
                <Building2 className="size-3 shrink-0" />
                <span className="truncate">{company}</span>
              </div>
            
          </div>

          {interactive && (
            <ChevronRight className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          )}
        </div>
      </Card>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {card}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="block h-full w-full text-start">
        {card}
      </button>
    );
  }

  return card;
}