import { pizzas } from '@/lib/data';
import { PizzaCard } from './pizza-card';

export function Menu() {
  return (
    <>
      <section id="menu" className="pt-12 pb-24 sm:pb-32 bg-muted/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-5xl">Our Menu</h2>
            <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
              Hand-crafted pizzas made with the freshest ingredients. Choose from our classics or create your own.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
            {pizzas.map((pizza) => (
              <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
