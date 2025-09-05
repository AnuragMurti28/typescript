"use strict";
// const User = {
//     name: "Anurag",
//     email: "anurag@gmail.com",
//     isActive: true
// }
Object.defineProperty(exports, "__esModule", { value: true });
var myUser = {
    _id: "12345",
    name: "Anurag",
    email: "anurag@gmail.com",
    isActive: false,
};
// myUser._id = "67890"; // error because _id is readonly
myUser.email = "anurag@1994"; // no error because email is not readonly
myUser.isActive = true; // no error because isActive is not readonly
var myCardDetails = {
    cardnumber: "1234 5678 9012 3456",
    carddate: "12/25",
    cardcvv: "123",
};
