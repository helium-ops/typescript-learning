type Address = {
  street: string;
  city: string;
  country: string;
};

type Person = {
  name: string;
  age: number;
  isStudent: boolean;
  address?: Address;
};

let person1: Person = {
  name: "Jil",
  age: 62,
  isStudent: true,
};

let people: Person[] = [
  {
    name: "Jil",
    age: 62,
    isStudent: true,
  },
  {
    name: "Joe",
    age: 12,
    isStudent: true,
  },
];

type UserRole = 'guest' | 'member' | 'admin'
let userRole: UserRole = 'admin'
