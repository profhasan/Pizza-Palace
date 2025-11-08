
"use client";

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useCart } from '@/context/cart-provider';
import { toast } from 'sonner';

export function LocationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useState('');
  const { setDeliveryAddress, deliveryAddress } = useCart();

  useEffect(() => {
    const hasVisited = localStorage.getItem('pizza-palace-visited');
    if (!hasVisited) {
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    if (deliveryAddress) {
      setLocation(deliveryAddress);
    }
  }, [deliveryAddress]);

  const handleConfirmAddress = () => {
    if (!location.trim()) {
      toast.error("Address Required", {
        description: "Please enter your delivery address.",
        closeButton: true,
      });
      return;
    }

    localStorage.setItem('pizza-palace-service', 'delivery');
    localStorage.setItem('pizza-palace-visited', 'true');
    setDeliveryAddress(location);
    
    toast.success("Delivery Address Set!", {
      description: `Your order will be delivered to ${location}`,
      closeButton: true,
    });

    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Welcome to Pizza Palace!</DialogTitle>
          <DialogDescription>Enter your address to get started with your delivery order.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="address">Your Delivery Address</Label>
                <Input 
                  id="address" 
                  placeholder="e.g. 123 Pizza Street, Foodville" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)} 
                  autoFocus
                />
            </div>
        </div>
        <DialogFooter>
            <Button onClick={handleConfirmAddress} className="w-full rounded-full">Confirm Address</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
