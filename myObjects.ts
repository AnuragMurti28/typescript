// const User = {
//     name: "Anurag",
//     email: "anurag@gmail.com",
//     isActive: true
// }

// function createUser({name: string, isPaid: boolean}) {
//     // create user
// }

// // createUser({name:"Annurag", isPaid: false, email: "anurag@1994"}); // error because object has extra property email
// let newUser = {name:"Anurag", isPaid: false, email: "anurag@1994"}  
// createUser(newUser);     // no error because object is passed as variable

// function createCourse(): {name: string, price: number, isActive: boolean} {
//     return {name: "reactjs", price: 399};
// }

// type User = {
//     name: string,
//     email: string,
//     isActive: boolean
// }

// function createUserOne(user: user){
//     return {name: "", email: "", isActive: true};
// }

// createUserOne({name: "Anurag", email: "anurag@gmail.com", isActive: false});
// export{}

type User = {
    readonly  _id: string,
    name: string,
    email: string,
    isActive: boolean
    creditCardDetails?: number
}

let myUser: User = {
    _id: "12345",
    name: "Anurag",
    email: "anurag@gmail.com",
    isActive: false,
    
}

// myUser._id = "67890"; // error because _id is readonly
myUser.email = "anurag@1994"; // no error because email is not readonly
myUser.isActive = true; // no error because isActive is not readonly
// myUser._id="asa"; // no error because _id is not readonly


type cardNumber = {
    cardnumber: string,
}

type cardDate = {
    carddate: string,
}

type cardCvv = {
    cardcvv: string,
}

type cardDetails = cardNumber & cardDate & cardCvv;

let myCardDetails: cardDetails = {
    cardnumber: "1234 5678 9012 3456",
    carddate: "12/25",
    cardcvv: "123",
}


export{}