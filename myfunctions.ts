function addTwo(num: number){
    //return num + 2; // error because function is not returning anything
    return "hello"; // error because function is not returning number but compiling without error
}


addTwo(3); // returns 5 number } {

function getUpper(val: string) {
    return val.toUpperCase();
}
getUpper("hello"); // returns "HELLO" string

function signUpUser(name:string, email: string, password: string, ispaid:boolean) {
    // create user

}

signUpUser("sanket", "sanket@gmail.com", "12345", true);

let loginUser = (name: string, email: string, ispaid: boolean) => {}

loginUser("sanket", "sanket@gmail.com", true);

function getValue(myVal: number): boolean{
    if(myVal > 5){
        return true;
    }

    return "200 OK"; // error because function is not returning boolean
}
function getValueErr(myVal: number): boolean| string{
    if(myVal > 5){
        return true;
    }

    return "200 OK"; // no error because function is returning boolean or string
}

const getHello = (s: string): string => {
    return "Hello " + s;// no error because function is returning string
}

const heroes = ["thor", "spiderman", "ironman"];

heroes.map((hero: string): string => {
    return `hero is ${hero}`; // no error because function is returning string
})
   
function consoleError(errmsg: string): void{
    console.log(errmsg);
    // return; // no error because function is returning void
    // return; // no error because function is returning void
}

function handleError(errmsg: string): void{
    console.log(errmsg);
    // return; // no error because function is returning void
    // return; // no error because function is returning void
}
function handleErrorNever(errmsg: string): never{
    console.log(errmsg);
    // return; // no error because function is returning void
    // return; // no error because function is returning void
}
export {}