"use client";

import { useCart } from '@/context/cart-provider';
import { Button } from './ui/button';
import { ShoppingCart } from 'lucide-react';
import { CartModal } from './cart-modal';
import { cn } from '@/lib/utils';

export function CartWidget() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        onClick={() => setIsCartOpen(true)}
        aria-label={`Open cart with ${totalItems} items`}
      >
        <ShoppingCart className="h-6 w-6" />
        {totalItems > 0 && (
          <span className={cn(
            "absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground",
            "transition-transform-opacity scale-100 opacity-100",
            totalItems === 0 && "scale-0 opacity-0"
          )}>
            {totalItems}
          </span>
        )}
      </Button>
      <CartModal />
    </>
  );
}
