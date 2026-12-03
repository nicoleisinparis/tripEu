import { useState } from "react";
import "./App.css";
import Paris from "./Components/Paris";
import Sud from "./Components/Sud";
import Smichel from "./Components/Smichel";
import extra from "./Components/Extra";
import Brusl from "./Components/Brusl";
import Tools from "./Components/Tools";
import Home from "./Components/Home";
import Footer from "./Components/Footer";
import Plan from "./Components/Plan";
import Extra from "./Components/Extra";
const App = () => {
  const [activePage, setActivePage] = useState("home");

  const pages = {
    home: <Home />,
    paris: <Paris />,
    sud: <Sud />,
    smichel: <Smichel />,
    brusl: <Brusl />,
    extra: <Extra />,
    tools: <Tools />,
    plan: <Plan />,
  };

  const labelCn = {
    paris: "巴黎",
    sud: "普羅旺斯",
    smichel: "聖米歇爾",
    brusl: "布魯塞爾",
    extra: "巴黎小品",
    tools: "下載連結",
    plan: "日期",
  };
  const labelFr = {
    paris: "Paris",
    sud: "Provence",
    smichel: "M. St-Michel",
    brusl: "Brussels",
    extra: "Extra",
    tools: "注意事項",
    plan: "schedule",
  };

  return (
    <section id="center">
      <div id="header">
        <h1 className="sparkle-text">甜媽帥父脱隊自由行</h1>
      </div>
      <div className="menu">
        {Object.keys(pages)
          .filter((key) => key !== "home")
          .map((key) => (
            <button key={key} onClick={() => setActivePage(key)}>
              <span className="btn-cn">{labelCn[key]}</span>
              <span className="btn-fr">{labelFr[key]}</span>
            </button>
          ))}
      </div>

      {pages[activePage]}
      <Footer />
    </section>
  );
};

export default App;
