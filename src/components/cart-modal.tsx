
"use client";

import { useCart } from "@/context/cart-provider";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetDescription,
  SheetClose
} from "@/components/ui/sheet";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "./ui/separator";
import { MinusCircle, PlusCircle, ShoppingCart, Trash2 } from "lucide-react";
import { useState } from "react";
import { OrderModal } from "./order-modal";
import { cn } from "@/lib/utils";

export function CartModal() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, totalItems, isCartOpen, setIsCartOpen } = useCart();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const handlePlaceOrder = () => {
    setIsCartOpen(false);
    setIsOrderModalOpen(true);
  };

  return (
    <>
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent className="flex w-full flex-col p-0 sm:max-w-lg">
          <SheetHeader className="p-6 pb-4">
            <SheetTitle>Your Cart ({totalItems})</SheetTitle>
            <SheetDescription>Review your items before checkout.</SheetDescription>
          </SheetHeader>
          
          {cartItems.length > 0 ? (
            <>
              <ScrollArea className="flex-grow px-6">
                <div className="flex flex-col gap-6 py-4">
                  {cartItems.map((item) => {
                    const pizzaImage = PlaceHolderImages.find(img => img.id === item.pizza.imageId);
                    return (
                      <div key={item.id}>
                        <div className="grid grid-cols-12 items-center gap-4">
                           {pizzaImage && (
                             <div className="relative col-span-3 h-20 w-20 overflow-hidden rounded-md">
                                <Image
                                  src={pizzaImage.imageUrl}
                                  alt={item.pizza.name}
                                  fill
                                  className="object-cover"
                                  data-ai-hint={pizzaImage.imageHint}
                                />
                              </div>
                          )}
                          <div className={cn("col-span-9 flex flex-col gap-1", !pizzaImage && "col-span-12")}>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h3 className="font-semibold text-base">{item.pizza.name}</h3>
                                  <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                                  {item.toppings.length > 0 && (
                                    <p className="text-sm text-muted-foreground">
                                      + {item.toppings.map(t => t.name).join(', ')}
                                    </p>
                                  )}
                                </div>
                                <div className="flex h-full flex-col items-end justify-between">
                                    <p className="text-right font-semibold">PKR {item.price.toFixed(2)}</p>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="text-muted-foreground hover:text-destructive gap-1 px-2 h-7 -mr-2"
                                      onClick={() => removeFromCart(item.id)}
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                      Remove
                                    </Button>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-start text-muted-foreground -ml-2">
                              <div className="flex items-center gap-0">
                                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                  <MinusCircle className="h-4 w-4" />
                                </Button>
                                <span className="w-6 text-center text-sm font-medium text-foreground">{item.quantity}</span>
                                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                  <PlusCircle className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
              
              <SheetFooter className="mt-auto flex-col space-y-4 border-t bg-card p-6">
                 <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span>PKR {totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-foreground">
                      <span>Total</span>
                      <span>PKR {totalPrice.toFixed(2)}</span>
                    </div>
                 </div>
                <Button size="lg" variant="secondary" className="w-full rounded-full font-bold" onClick={handlePlaceOrder}>
                  Place Order
                </Button>
              </SheetFooter>
            </>
          ) : (
            <div className="flex flex-grow flex-col items-center justify-center gap-4 text-center px-6">
              <div className="rounded-full border-4 border-muted/50 p-6">
                  <ShoppingCart className="h-24 w-24 text-muted" />
              </div>
              <h3 className="text-xl font-semibold">Your cart is empty</h3>
              <p className="text-muted-foreground">Add some delicious pizzas to get started!</p>
              <SheetClose asChild>
                <Button className="rounded-full" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
                  Browse Menu
                </Button>
              </SheetClose>
            </div>
          )}
        </SheetContent>
      </Sheet>
      <OrderModal isOpen={isOrderModalOpen} onOpenChange={setIsOrderModalOpen} />
    </>
  );
}
