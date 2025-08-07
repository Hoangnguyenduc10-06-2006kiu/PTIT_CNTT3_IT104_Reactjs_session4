type student = {
  name: string;
  age: number;
  email: String;
};

let userName: student = {
  name: "duc",
  age: 19,
  email: "ducgay233@gmail.com",
};

let arrow = (e: student) =>
  console.log(
    `toi ten la ${e.name}, toi ${e.age} tuoi va email cua toi la ${e.email}`
  );

arrow(userName);

// kieu type

type obj1 = { name: string };
type obj2 = { age: number; email: String };

type mix = obj1 & obj2;
let element: mix = { name: "alice", age: 99, email: "alice@gmail.com" };

let arrow2 = (element: mix) =>
  console.log(
    `toi ten la ${element.name}, toi ${element.age} tuoi va email cua toi la ${element.email}`
  );

arrow2(element);