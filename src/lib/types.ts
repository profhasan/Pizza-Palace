export type Topping = {
  id: string;
  name: string;
  price: number;
};

export type Pizza = {
  id: string;
  name: string;
  description: string;
  prices: {
    S: number;
    M: number;
    L: number;
  };
  imageId: string;
};

export type PizzaSize = 'S' | 'M' | 'L';

export type CartItem = {
  id: string; // unique id for each cart item: pizzaId-size-toppings
  pizza: Pizza;
  size: PizzaSize;
  toppings: Topping[];
  quantity: number;
  price: number; // total price for this item (pizza + toppings) * quantity
};
