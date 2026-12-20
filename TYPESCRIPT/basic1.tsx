const greeting = "hola!";

function calculaTotal(price: number, tax: number): number{
    return price+price*tax;
}

type User={
    id: string;
    name: string;
    bio?: string; // optional: might be string or undefined
};

const user: User={
    id:"123",
    name:""
};

user.name = "Moises Meza";

console.log("user: ", user.name)