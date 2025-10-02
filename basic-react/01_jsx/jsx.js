// Hello
let myElement = "Hello World";

// Basic Rules
// ❌ Salah: JSX tidak boleh pakai string
// myElement = "<h3>Hello React</h3>"; 
// ✅ Benar: harus langsung pakai JSX
myElement = <h3>Hello React</h3>;

// Basic Rules
// ❌ Salah: tag img harus self-closing
// myElement = <img src="https://placehold.co/600x400" >;
// ✅ Benar
myElement = <img src="https://placehold.co/600x400" alt="placeholder" />;

// Basic Rules
// ❌ Salah: JSX harus punya 1 parent element
// myElement = (
//     <p>Learn Javascript</p>
//     <p>Learn React</p>
// );
// ✅ Benar: dibungkus div atau fragment <>
myElement = (
    <div>
        <p>Learn Javascript</p>
        <p>Learn React</p>
    </div>
);

// Statement in JSX
let myText = "Learn React";
myElement = (
    <div>
        <h3>{myText}</h3>
    </div>
);

// Array Processing
let items = ["Table", "Handphone", "Computer"];
myElement = (
    <ul>
        {items.map((item, index) => (
            // ✅ jangan lupa kasih "key" saat looping
            <li key={index}>{item}</li>
        ))}
    </ul>
);

// Render ke root
const myApp = myElement;
ReactDOM.createRoot(document.getElementById("root")).render(myApp);
