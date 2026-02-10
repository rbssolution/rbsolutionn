"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useHaptics } from "@/hooks/useHaptics";

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 uppercase tracking-wider active:scale-95 touch-manipulation select-none",
    {
        variants: {
            variant: {
                default: "bg-electric text-white hover:bg-electric-hover shadow-[0_0_20px_rgba(76,111,255,0.3)] hover:shadow-[0_0_30px_rgba(76,111,255,0.5)] transition-all duration-300",
                destructive:
                    "bg-red-500 text-destructive-foreground hover:bg-red-500/90",
                outline:
                    "border border-platinum/20 bg-transparent hover:bg-platinum/10 text-platinum",
                secondary:
                    "bg-platinum/10 text-platinum backdrop-blur-md border border-platinum/10 hover:bg-platinum/20",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline",
                neon: "bg-neon text-midnight font-bold hover:bg-white shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,229,255,0.7)] transition-all duration-300",
            },
            size: {
                default: "h-10 px-8 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-14 rounded-md px-10 text-base",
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
