
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { useCart } from "@/context/cart-provider";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  address: z.string().min(5, "Please enter a valid address"),
  orderSummary: z.string(),
  total: z.string(),
});

type OrderFormValues = z.infer<typeof formSchema>;

type OrderModalProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export function OrderModal({ isOpen, onOpenChange }: OrderModalProps) {
  const { cartItems, totalPrice, clearCart, deliveryAddress } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      orderSummary: "",
      total: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      const orderSummary = cartItems
        .map(
          (item) =>
            `${item.quantity}x ${item.pizza.name} (${item.size})` +
            (item.toppings.length > 0 ? ` w/ ${item.toppings.map((t) => t.name).join(", ")}` : "")
        )
        .join("\n");
      
      form.setValue("orderSummary", orderSummary);
      form.setValue("total", `PKR ${totalPrice.toFixed(2)}`);
      if (deliveryAddress) {
        form.setValue("address", deliveryAddress);
      }
    }
  }, [isOpen, cartItems, totalPrice, form, deliveryAddress]);


  async function onSubmit(values: OrderFormValues) {
    if (!formspreeEndpoint) {
      toast.error("Configuration Error", {
        description: "The form submission endpoint is not configured. Please contact support.",
        closeButton: true,
      });
      return;
    }
    setIsSubmitting(true);
    // When the form is submitted, we need to make sure the latest
    // total is included in the submission.
    const submissionValues = {
      ...values,
      orderSummary: cartItems
        .map(
          (item) =>
            `${item.quantity}x ${item.pizza.name} (${item.size})` +
            (item.toppings.length > 0
              ? ` w/ ${item.toppings.map((t) => t.name).join(', ')}`
              : '')
        )
        .join('\n'),
      total: `PKR ${totalPrice.toFixed(2)}`,
    };
    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionValues),
      });

      if (response.ok) {
        setIsSubmitted(true);
        clearCart();
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      toast.error("Oh no! Something went wrong.", {
        description: "There was a problem with your order. Please try again.",
        closeButton: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleClose = () => {
    onOpenChange(false);
    if (isSubmitted) {
      setTimeout(() => {
        setIsSubmitted(false);
        form.reset({
            name: "",
            phone: "",
            address: "",
            orderSummary: "",
            total: "",
        });
      }, 300);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        {isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-center text-2xl text-primary">Order Confirmed!</DialogTitle>
              <DialogDescription className="text-center pt-2">
                Your delicious pizza is on its way. Thanks for choosing Pizza Palace! 🍕
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button onClick={handleClose} className="w-full rounded-full">Close</Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Complete Your Order</DialogTitle>
              <DialogDescription>
                Provide your details for delivery. Total: <strong>PKR {totalPrice.toFixed(2)}</strong>
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Phone Number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Delivery Address</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Your Delivery Address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="orderSummary"
                  render={({ field }) => (
                    <FormItem className="hidden">
                      <FormLabel>Order Summary</FormLabel>
                      <FormControl>
                        <Textarea {...field} readOnly />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="total"
                  render={({ field }) => (
                    <FormItem className="hidden">
                      <FormLabel>Total</FormLabel>
                      <FormControl>
                        <Input {...field} readOnly />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="submit" className="w-full rounded-full" disabled={isSubmitting || !formspreeEndpoint}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Confirm Order
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
