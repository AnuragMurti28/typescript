let score : number | string = 33;
score = 44;
score = "55";
// score = true; // error because score can only be number or string

type User = {
    name: string,
    id: number,
}

type Admin = {
    username: string,
    id: number,
}

let anurag: User | Admin = {name: "Anurag", id: 1};

anurag = {username: "am", id: 2};
// anurag = {username: "am", id: 2, name: "Anurag"}; // error because anurag can only be User or Admin not both

// function getDbId(id: number | string) {
//     // making some API calls
//     console.log(`DB id is: ${id}`);
// }

getDbId(3);
getDbId("3");
// getDbId(true); // error because id can only be number or string  

function getDbId(id: number | string) {
    // id.toLowerCase();   // error because id can be number or string so toLowerCase() method is not available for number
    if (typeof id === "string") {
        id.toLowerCase(); // no error because id is string
    }
    else {
        id.toFixed();   // no error because id is number
    }

}

//arrays
// const data: number[] = [1,2,3,"4"];
// const dataOne: (string)[] = [1,2,3,"4"]; // error because dataOne can only have string
// const dataTwo: (string | number)[] = [1,2,3,"4"]; // no error because dataTwo can have number or string
// const dataThree: string[] | number[] = [1,2,3,"4", true]; // error because dataThree can be array of string or array of number not both
const dataFour: (string | number | boolean)[] = [1,2,3,"4", true]; // no error because dataFour can have number or string or boolean    

let seatAllotment: "aisle" | "middle" | "window";
seatAllotment = "aisle"; // no error
seatAllotment = "middle"; // no error
seatAllotment = "window"; // no error
// seatAllotment = "crew"; // error because seatAllotment can only be "aisle" or "middle" or "window"       

export {}