type Pizza = {
  name: string;
  price: number;
  id: number;
};
type Order = {
  pizza: Pizza;
  id: number;
  status: "ordered" | "completed";
};
let cashInRegister: number = 100;
let nextOrderId: number = 1;
let nextPizzaId: number = 1;
const orderQueue: Order[] = [];
const menu: Pizza[] = [
  { name: "Margherita", price: 8 },
  { name: "Pepperoni", price: 10 },
  { name: "Hawaiian", price: 10 },
  { name: "Veggie", price: 9 },
];

function addNewPizza(pizzaObj: Omit<Pizza, 'id'>): Pizza {
    const newPizza: Pizza = {
      ...pizzaObj,
      id: nextOrderId++
    }
  menu.push(newPizza);
  return newPizza
}

function addToArray<Type>(array: Type[], item: Type): Type[] {
array.push(item)
return array
}
// example usage:
addToArray<Pizza>(menu, {id: nextPizzaId++, name: "Chicken Bacon Ranch", price: 12 })
addToArray<Order>(orderQueue, { id: nextOrderId++, pizza: menu[2], status: "completed" })


function placeOrder(pizzaName: string): Order {
  const selectedPizza = menu.find((pizzaObj) => pizzaObj.name === pizzaName);
  if (selectedPizza === undefined) {
    throw new Error(`${pizzaName} does not exist in the menu.`);
  }
  cashInRegister += selectedPizza.price;
  const newOrder: Order = {
    id: nextOrderId++,
    pizza: selectedPizza,
    status: "ordered",
  };
  orderQueue.push(newOrder);
  return newOrder;
}
function completeOrder(orderId: number): Order {
  const order = orderQueue.find((order) => order.id === orderId);
  if (order === undefined) {
    throw new Error(`This order does not exist`);
  }
  order.status = "completed";
  return order;
}
export function getPizzaDetail(identifier: string | number): Pizza {
  if (typeof identifier === "string" || "number") {
    const selectedPizza = menu.find((item) =>
      typeof identifier === "number"
        ? item.id === identifier
        : item.name.toLowerCase() === identifier.toLowerCase(),
    );
    if (selectedPizza === undefined) {
      throw new Error(`${identifier} does not exist in the menu.`);
    }

    console.log(selectedPizza);
    return selectedPizza;
  } else {
    throw new TypeError("Parameter `identifier` must be a string or a number.");
  }
}
// addNewPizza({ name: "Chicken Bacon Ranch", price: 12 });
// addNewPizza({ name: "BBQ Chicken", price: 12 });
// addNewPizza({ name: "Spicy Sausage", price: 11 });
placeOrder("Chicken Bacon Ranch");
completeOrder(1);
console.log("Menu:", menu);
console.log("Cash in register:", cashInRegister);
console.log("Order queue:", orderQueue);
