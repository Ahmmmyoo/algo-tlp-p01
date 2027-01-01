import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import CreateForm from "./CreateForm";
import EditForm from "./EditForm";

const SUBSCRIPTION_CATEGORIES = Object.freeze({
  ENTERTAINMENT: "entertainment",
  MUSIC: "music",
  VIDEO_STREAMING: "video streaming",
  EDUCATION: "education",
  SOFTWARE: "software",
  PRODUCTIVITY: "productivity",
  CLOUD_STORAGE: "cloud storage",
  GAMING: "gaming",
  FITNESS: "fitness",
  HEALTH: "health",
  NEWS: "news",
  FINANCE: "finance",
  SHOPPING: "shopping",
  FOOD_DELIVERY: "food delivery",
  TRANSPORTATION: "transportation",
  COMMUNICATION: "communication",
  SECURITY: "security",
  AI_TOOLS: "ai tools",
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
  const [subscriptions, setSubscriptions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("subscriptionsArray") || "[]");
    } catch (error) {
      console.error("Error loading subscriptions:", error);
      return [];
    }
  });
  const subs = subscriptions.length;
  const [createSubForm, setCreateSubForm] = useState(false);
  const [subscriptionToEdit, setSubscriptionToEdit] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("subscriptionsArray", JSON.stringify(subscriptions));
    } catch (error) {
      console.error("Error saving subscriptions:", error);
    }
  }, [subscriptions]);

  function addSub(name, amount, category) {
    const newSub = new subTemplate(name, amount, category);
    setSubscriptions((prevSubs) => [...prevSubs, newSub]);
  }
  function deleteSub(subID) {
    setSubscriptions((prevSubs) => prevSubs.filter((sub) => sub.id !== subID));
  }
  function updateSub(subID, name, amount, category) {
    setSubscriptions((prevSubs) =>
      prevSubs.map((sub) =>
        sub.id === subID
          ? { ...sub, name, amount: Number(amount), category }
          : sub,
      ),
    );
  }

  return (
    <>
      <section id="center" className="min-h-[75dvh]">
        <div>
          <h1>Personal Subscription Tracker</h1>
        </div>
        <div>
          <h5 className="counter cursor-default pointer-events-none select-none">
            active subscriptions: {subs}
          </h5>
          <button className="btn" onClick={() => setCreateSubForm(true)}>
            create a new one
          </button>
        </div>
        <CreateForm
          isOpen={createSubForm}
          onClose={() => setCreateSubForm(false)}
          onSubCreate={addSub}
          subCategories={SUBSCRIPTION_CATEGORIES}
        />
        <EditForm
          isOpen={subscriptionToEdit !== null}
          subscription={subscriptionToEdit}
          onClose={() => setSubscriptionToEdit(null)}
          onSubUpdate={updateSub}
          subCategories={SUBSCRIPTION_CATEGORIES}
        />
        {subscriptions.length === 0 && (
          <section className="flex flex-col items-center">
            <h2>there are currently no active subscriptions</h2>
          </section>
        )}
      </section>
      <section className="flex flex-col items-center my-18">
        {subscriptions.map((sub) => (
          <div
            key={sub.id}
            className="flex flex-row items-center w-[70dvw] my-1 justify-between border-purple-300/50 border px-3 rounded-xl"
          >
            <p className="text-[6px] hidden md:block border text-green-300/25 pointer-events-none border-green-300/25 rounded-md px-2">
              {sub.id}
            </p>
            <p className=" text-green-200/95 pointer-events-none border-amber-200/25 rounded-md px-2">
              {sub.name}
            </p>
            <p className=" text-sm text-green-200/85 pointer-events-none border-amber-400/50 rounded-md px-2">
              Rs: {sub.amount}
            </p>
            <p className="capitalize text-sm text-green-200/75">
              {sub.category}
            </p>
            <div>
              <button
                className="btn2"
                type="button"
                onClick={() => setSubscriptionToEdit(sub)}
              >
                Edit
              </button>
              <button
                className="btn3"
                type="button"
                onClick={() => deleteSub(sub.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Level 04 - Project 1</h2>
          <p>reference links</p>
          <ul className="flex flex-wrap">
            <li>
              <a
                href="https://github.com/Ahmmmyoo/algo-tlp-p01/tree/main/Level%2004/Project%201"
                target="_blank"
              >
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
                Explore React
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
                Explore tailwindcss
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
