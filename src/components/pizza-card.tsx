"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useCart } from '@/context/cart-provider';
import { toppings as allToppings } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Pizza, PizzaSize, Topping } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from './ui/label';

type PizzaCardProps = {
  pizza: Pizza;
};

export function PizzaCard({ pizza }: PizzaCardProps) {
  const [size, setSize] = useState<PizzaSize>('M');
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const pizzaImage = PlaceHolderImages.find(img => img.id === pizza.imageId);

  const handleToppingChange = (toppingId: string) => {
    const topping = allToppings.find(t => t.id === toppingId);
    if (topping) {
      setSelectedToppings(
        selectedToppings.some(st => st.id === toppingId)
          ? selectedToppings.filter(st => st.id !== toppingId)
          : [topping] 
      );
    } else {
      setSelectedToppings([]);
    }
  };
  
  const toppingsPrice = selectedToppings.reduce((sum, topping) => sum + topping.price, 0);
  const totalPrice = (pizza.prices[size] + toppingsPrice) * quantity;

  const handleAddToCart = () => {
    addToCart(pizza, size, selectedToppings, quantity);
  };

  return (
    <Card className="flex flex-col overflow-hidden rounded-2xl shadow-lg transition-all hover:shadow-2xl bg-card border-border/60 hover:border-primary/50">
      {pizzaImage && (
        <div className="relative h-48 w-full">
          <Image
            src={pizzaImage.imageUrl}
            alt={pizza.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint={pizzaImage.imageHint}
          />
        </div>
      )}
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold tracking-tight">{pizza.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow space-y-4 pt-2">
        <p className="text-sm text-muted-foreground">{pizza.description}</p>
        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
             <Label htmlFor={`size-${pizza.id}`} className="text-xs px-1">Size</Label>
            <Select onValueChange={(value) => setSize(value as PizzaSize)} defaultValue="M">
              <SelectTrigger id={`size-${pizza.id}`} className="h-9">
                <SelectValue placeholder="Size" />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(pizza.prices) as PizzaSize[]).map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
             <Label htmlFor={`topping-${pizza.id}`} className="text-xs px-1">Topping</Label>
            <Select onValueChange={handleToppingChange}>
              <SelectTrigger id={`topping-${pizza.id}`} className="h-9">
                <SelectValue placeholder="None" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                {allToppings.map(topping => (
                  <SelectItem key={topping.id} value={topping.id}>
                    {topping.name} (+{topping.price})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label htmlFor={`quantity-${pizza.id}`} className="text-xs px-1">Quantity</Label>
            <Select onValueChange={(value) => setQuantity(parseInt(value))} defaultValue="1">
              <SelectTrigger id={`quantity-${pizza.id}`} className="h-9">
                <SelectValue placeholder="Qty" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(q => (
                  <SelectItem key={q} value={String(q)}>{q}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4 bg-muted/30 p-4">
          <div className="text-2xl font-bold text-right text-secondary">PKR {totalPrice.toFixed(2)}</div>
          <Button size="lg" onClick={handleAddToCart} variant="secondary" className="text-secondary-foreground font-bold rounded-full">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
      </CardFooter>
    </Card>
  );
}
