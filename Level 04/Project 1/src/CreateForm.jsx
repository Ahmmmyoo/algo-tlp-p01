import { useState } from "react";
import { createPortal } from "react-dom";

const CreateForm = ({ isOpen, onClose, onSubCreate, subCategories }) => {
  const [name, setName] = useState(undefined);
  const [amount, setAmount] = useState(undefined);
  const [category, setCategory] = useState(subCategories.OTHER);

  function addSubscription() {
    if (name !== undefined && amount !== undefined) {
      onSubCreate(name, amount, category);
      setName(undefined);
      setAmount(undefined);
      setCategory(subCategories.OTHER);
      onClose();
    } else {
      if (name === undefined || amount === undefined)
        alert("name & amount both are required");
    }
  }

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="flex flex-col border border-purple-400/50 rounded-2xl p-5 items-center">
        <button
          type="button"
          className="self-end btn px-3 rounded-4xl"
          onClick={() => onClose()}
        >
          x
        </button>
        <p className="pb-5">add a new subscription</p>
        <div className="input-div">
          <label className="mr-2">name</label>
          <input
            placeholder="enter the subscription"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            type="text"
            className="input"
          />
        </div>
        <div className="input-div">
          <label className="mr-2">amount</label>
          <input
            placeholder="enter the amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            type="number"
            className="input"
          />
        </div>
        <div className="input-div">
          <label className="mr-2">category</label>
          <select
            placeholder="enter the subscription"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input"
          >
            {Object.entries(subCategories).map(([label, value]) => (
              <option key={value} value={value}>
                {label.replaceAll("_", " ").toLowerCase()}
              </option>
            ))}
          </select>
        </div>
        <button className="btn" type="button" onClick={() => addSubscription()}>
          add subscription
        </button>
      </div>
    </div>,
    document.body,
  );
};

export default CreateForm;
