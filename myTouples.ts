// const user: (string|number)[] = [1, "am"]
let tUuser: [string, number, boolean];

tUuser = ["anurag", 11, true ]; // no error 
// tUuser = [1, "anurag", true]; // error because first element should be string, second should be number and third should be boolean 
const user2: [string, number, boolean] = ["anurag", 94, true]; // no error
let rgb: [number, number, number] = [255, 0, 0]; // no error
// rgb = [255, 0, 0, 0]; // error because rgb can only have three elements
type User = [number, string];

const newUser: User = [1, "anurag"]; // no error
// const newUser1: User = ["anurag", 1]; // error because first element should be number and second should be string

newUser.push(true); // no error because push method can add elements to the end of the array