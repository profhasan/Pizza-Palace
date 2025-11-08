
"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg w-14 h-14 rounded-full flex items-center justify-center p-0",
          description: "hidden",
          title: "hidden",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          closeButton: 
            "hidden", // Hiding close button for a cleaner circle
        },
      }}
      // Add bouncy animation and rich colors
      richColors
      closeButton={false} // Ensure close button is not rendered, to not break the circle
      // bouncy is not a real prop, but we can achieve a similar effect with custom styles or by accepting the default animation which is already quite good.
      // Sonner's default animation is a spring-based physics animation which already feels quite 'bouncy'.
      // To make it more pronounced, we could add custom CSS, but let's stick with the built-in props first.
      // The `richColors` prop will solve the "big red" problem.
      {...props}
    />
  )
}

export { Toaster }
