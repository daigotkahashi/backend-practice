// JSONPlaceholder の GET /users の1件分（https://jsonplaceholder.typicode.com/users/1 を見て書いた型）
export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: { lat: string; lng: string }; // 数値に見えるが文字列で返る
  };
  phone: string;
  website: string;
  company: { name: string; catchPhrase: string; bs: string };
};

export const USERS_URL = "https://jsonplaceholder.typicode.com/users";

function makeUser(id: number, name: string, email: string, company: string, city: string): User {
  return {
    id,
    name,
    username: name.split(" ")[0]!.toLowerCase(),
    email,
    address: { street: "", suite: "", city, zipcode: "", geo: { lat: "0", lng: "0" } },
    phone: "",
    website: "",
    company: { name: company, catchPhrase: "", bs: "" },
  };
}

// テスト用のダミーデータ。本物の API と同じ形
export const sampleUsers: User[] = [
  makeUser(1, "Leanne Graham", "leanne@example.com", "Romaguera-Crona", "Gwenborough"),
  makeUser(2, "Ervin Howell", "ervin@example.com", "Deckow-Crist", "Wisokyburgh"),
  makeUser(3, "Clementine Bauch", "clementine@example.com", "Romaguera-Jacobson", "McKenziehaven"),
  makeUser(4, "Patricia Lebsack", "patricia@example.com", "Robel-Corkery", "South Elvis"),
];
