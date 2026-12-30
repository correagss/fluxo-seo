import type { VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<typeof Link> &
  Pick<VariantProps<typeof buttonVariants>, "variant">;

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(buttonVariants({ variant }), "h-12 px-6 text-base", className)} {...props} />
  );
}
