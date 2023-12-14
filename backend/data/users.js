import bcrypt from "bcryptjs";

const users = [
  {
    name: "admin",
    email: "admin@email.com",
    password: bcrypt.hashSync("123456", 10),
    isAdmin: true,
  },
  {
    name: "user1",
    email: "user1@email.com",
    password: bcrypt.hashSync("123456", 10),
  },
  {
    name: "user2",
    email: "user2@example.com",
    password: bcrypt.hashSync("123456", 10),
  },
];

export default users;
