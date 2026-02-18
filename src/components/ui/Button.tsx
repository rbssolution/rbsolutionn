"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useHaptics } from "@/hooks/useHaptics";

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 uppercase tracking-widest active:scale-95 touch-manipulation select-none",
    {
        variants: {
            variant: {
                default: "bg-cta text-white hover:opacity-90 shadow-[0_4px_14px_rgba(249,115,22,0.39)] transition-all duration-300",
                destructive:
                    "bg-red-500 text-white hover:bg-red-600",
                outline:
                    "border-2 border-primary bg-transparent hover:bg-primary/10 text-primary",
                secondary:
                    "bg-transparent text-primary border-2 border-primary hover:bg-primary/10",
                ghost: "hover:bg-primary/10 text-text",
                link: "text-primary underline-offset-4 hover:underline",
                neon: "bg-cta text-white font-bold hover:bg-white hover:text-cta shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-300",
            },
            size: {
                default: "h-12 px-8 py-2",
                sm: "h-9 rounded-md px-4",
                lg: "h-16 rounded-xl px-12 text-lg",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    haptic?: "light" | "medium" | "heavy" | "none";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, haptic = "light", onClick, onPointerDown, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";
        const { trigger } = useHaptics();

        const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
            if (haptic !== "none") {
                trigger(haptic);
            }
            if (onPointerDown) {
                onPointerDown(e);
            }
        };

        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                onPointerDown={handlePointerDown}
                onClick={onClick}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button, buttonVariants };
