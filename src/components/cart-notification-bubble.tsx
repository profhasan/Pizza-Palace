
"use client";

import { useCart } from "@/context/cart-provider";
import { cn } from "@/lib/utils";
import { ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

export function CartNotificationBubble() {
  const { lastAddedItem, totalItems, isCartOpen, setIsCartOpen } = useCart();
  const [isMessageVisible, setIsMessageVisible] = useState(false);
  const [isBubbleVisible, setIsBubbleVisible] = useState(false);

  useEffect(() => {
    if (lastAddedItem) {
      setIsBubbleVisible(true); // 1. Make the bubble appear
      
      const showMessageTimer = setTimeout(() => {
        setIsMessageVisible(true); // 2. Expand to show message
      }, 500); // Wait for the pop-in animation to finish

      const hideMessageTimer = setTimeout(() => {
        setIsMessageVisible(false); // 3. Collapse the bubble first
      }, 2000);

      const hideBubbleTimer = setTimeout(() => {
        setIsBubbleVisible(false); // 4. Then fade the bubble out
      }, 2500); // 500ms after collapsing

      return () => {
        clearTimeout(showMessageTimer);
        clearTimeout(hideMessageTimer);
        clearTimeout(hideBubbleTimer);
      };
    }
  }, [lastAddedItem]); // Dependency on the whole object to catch new additions

  const bubbleWidth = isMessageVisible ? "w-[300px]" : "w-14";
  // The bubble should be visible if the cart isn't open, there are items, AND it's in the process of a notification animation.
  // Or, if it's just sitting there idly with items in the cart.
  const bubbleShouldBeVisible = !isCartOpen && totalItems > 0 && (lastAddedItem ? isBubbleVisible : true);


  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-50 flex items-center justify-center transition-all duration-500 ease-in-out",
        "h-14",
        bubbleWidth,
        bubbleShouldBeVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
      )}
      style={{ animationFillMode: "forwards" }}
    >
      <div
        className={cn(
          "absolute inset-0 bg-notification rounded-full shadow-lg flex items-center justify-between px-4 transition-all duration-500 ease-in-out cursor-pointer",
        )}
        onClick={() => setIsCartOpen(true)}
      >
        <div 
          className={cn(
            "flex items-center gap-2 text-notification-foreground transition-opacity duration-300",
            isMessageVisible ? "opacity-100 delay-300" : "opacity-0"
          )}
        >
          <span>🍕</span>
          <p className="text-sm font-medium truncate">
            {lastAddedItem?.pizza.name} added!
          </p>
        </div>
        
        <div className="absolute right-0 top-0 h-14 w-14 flex items-center justify-center">
            <ShoppingCart className="h-6 w-6 text-notification-foreground" />
            {totalItems > 0 && (
                 <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground border-2 border-notification">
                    {totalItems}
                 </span>
            )}
        </div>
      </div>
    </div>
  );
}


