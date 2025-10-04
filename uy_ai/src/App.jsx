import { CatIcon, MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [theme, setTheme] = useState("light");

  const handleInputChange = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(text);
    setText("");
  };

  const handleThemeChange = (e) => {
    e.preventDefault();
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div
      className={`h-screen w-full flex items-center justify-center ${
        theme === "light" ? "bg-white" : "bg-gray-900"
      }`}
    >
      <div className="flex flex-col items-center gap-2">
        <input
          className="border border-black-300 p-2 rounded-2xl"
          placeholder="enter text"
          value={text}
          onChange={handleInputChange}
        />
        <button
          className="ml-2 bg-amber-600 text-white p-2 rounded-2xl"
          onClick={handleSubmit}
        >
          Submit
        </button>
        <button onClick={handleThemeChange}>
          {theme === "light" ? <SunIcon /> : <MoonIcon />}
        </button>
        <p>{text}</p>
      </div>
    </div>
  );
}