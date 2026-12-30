import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

const SUBSCRIPTION_CATEGORIES = Object.freeze({
  ENTERTAINMENT: "entertainment",
  MUSIC: "music",
  VIDEO_STREAMING: "video_streaming",
  EDUCATION: "education",
  SOFTWARE: "software",
  PRODUCTIVITY: "productivity",
  CLOUD_STORAGE: "cloud_storage",
  GAMING: "gaming",
  FITNESS: "fitness",
  HEALTH: "health",
  NEWS: "news",
  FINANCE: "finance",
  SHOPPING: "shopping",
  FOOD_DELIVERY: "food_delivery",
  TRANSPORTATION: "transportation",
  COMMUNICATION: "communication",
  SECURITY: "security",
  AI_TOOLS: "ai_tools",
  MEMBERSHIP: "membership",
  UTILITIES: "utilities",
  OTHER: "other",
});
class subTemplate {
  constructor(name, amount, category = SUBSCRIPTION_CATEGORIES.OTHER) {
    if (!Object.values(SUBSCRIPTION_CATEGORIES).includes(category)) {
      throw new Error("Invalid subscription category");
    }
    this.id = crypto.randomUUID();
    this.name = name;
    this.amount = amount;
    this.category = category;
  }
}

function App() {
  const [subs, setSubs] = useState(0);
  const [subscriptions, setSubscriptions] = useState([]);

  const STORAGE_KEY = "subscriptionsArray";
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
    } catch (error) {
      console.log(`error saving data: ${error}`);
    }
  }
  function load() {
    try {
      setSubscriptions(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
    } catch (error) {
      console.log(`error loading data: ${error}`);
    } finally {
      setSubs(subscriptions.length);
    }
  }

  const ob1 = new subTemplate("abc", 45);

  return (
    <>
      <section id="center">
        <div>
          <h1>Personal Subscription Tracker</h1>
        </div>
        <h5 className="counter cursor-default pointer-events-none select-none">
          active subscriptions: {subs}
        </h5>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation links</h2>
          <p>Your questions, answered</p>
          <ul className="flex flex-wrap">
            <li>
              <a href="https://vite.dev/" target="_blank">
                <svg
                  className="icon w-fit h-fit"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#documentation-icon"></use>
                </svg>
                Codebase
              </a>
            </li>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
            <li>
              <a
                href="https://tailwindcss.com/docs/installation/using-vite"
                target="_blank"
              >
                <svg className="w-6" viewBox="0 0 35 21">
                  <path
                    className="fill-sky-400"
                    d="M17.183 0C12.6 0 9.737 2.291 8.59 6.873c1.719-2.29 3.723-3.15 6.014-2.577 1.307.326 2.242 1.274 3.275 2.324 1.685 1.71 3.635 3.689 7.894 3.689 4.582 0 7.445-2.291 8.591-6.872-1.718 2.29-3.723 3.15-6.013 2.576-1.308-.326-2.243-1.274-3.276-2.324C23.39 1.98 21.44 0 17.183 0ZM8.59 10.309C4.01 10.309 1.145 12.6 0 17.182c1.718-2.291 3.723-3.15 6.013-2.577 1.308.326 2.243 1.274 3.276 2.324 1.685 1.71 3.635 3.689 7.894 3.689 4.582 0 7.445-2.29 8.59-6.872-1.718 2.29-3.722 3.15-6.013 2.577-1.307-.327-2.242-1.276-3.276-2.325-1.684-1.71-3.634-3.689-7.893-3.689Z"
                  ></path>
                </svg>
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2 className="text-center">Made using react, vite & tailwindcss</h2>
          <div className="flex flex-row gap-3 m-5 justify-center content-center items-center">
            <img src={reactLogo} className="w-24" alt="React logo" />
            <img src={viteLogo} className="w-28" alt="Vite logo" />
            <svg className="w-26" viewBox="0 0 35 21">
              <path
                className="fill-sky-400"
                d="M17.183 0C12.6 0 9.737 2.291 8.59 6.873c1.719-2.29 3.723-3.15 6.014-2.577 1.307.326 2.242 1.274 3.275 2.324 1.685 1.71 3.635 3.689 7.894 3.689 4.582 0 7.445-2.291 8.591-6.872-1.718 2.29-3.723 3.15-6.013 2.576-1.308-.326-2.243-1.274-3.276-2.324C23.39 1.98 21.44 0 17.183 0ZM8.59 10.309C4.01 10.309 1.145 12.6 0 17.182c1.718-2.291 3.723-3.15 6.013-2.577 1.308.326 2.243 1.274 3.276 2.324 1.685 1.71 3.635 3.689 7.894 3.689 4.582 0 7.445-2.29 8.59-6.872-1.718 2.29-3.722 3.15-6.013 2.577-1.307-.327-2.242-1.276-3.276-2.325-1.684-1.71-3.634-3.689-7.893-3.689Z"
              ></path>
            </svg>
          </div>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
