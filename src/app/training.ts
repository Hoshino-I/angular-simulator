interface IUser {
  name: string;
  age?: number;
}

interface IExtension extends IUser {
  email: string;
}

let uploadStatus: "loading" | "success" | "error" = "loading";
let textFormat: 'uppercase' | 'lowercase' | 'capitalize' = 'lowercase';

function sum(a: number, b: number): number {
  return a+b;
}

function formattedString(text: string, option: 'uppercase' | 'lowercase' | 'capitalize'): string {
  if (option === 'uppercase') {
    return text.toUpperCase();
  } if (option === 'lowercase') {
    return text.toLowerCase();
  } if (option === 'capitalize'){
    const first = text[0];
    const rest = text.slice(1);
    return first.toUpperCase() + rest;
  }
  return text;
};

function deleteCharacter(textToDelete: string, symbolToDelete: string): string {
  return textToDelete.replaceAll(symbolToDelete, "");
}

const users: IUser[] = [
  {name: 'Никита', age: 16},
  {name: 'Саша', age: 20},
  {name: 'Марьям', age: 21},
  {name: 'Руслан', age: 17}
];

const filtered: IUser[] = users.filter((user) => {
  if (user.age! > 18) {
    return true;
  }
  return false;
});

console.log(sum(2, 3));
console.log(formattedString('привет', 'uppercase'));
console.log(formattedString('привет', 'capitalize'));
console.log(filtered);
console.log(deleteCharacter('hello', 'l'));
