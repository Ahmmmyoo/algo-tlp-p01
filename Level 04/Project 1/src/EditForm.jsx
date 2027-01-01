import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const EditForm = ({ isOpen, onClose, onSubUpdate, subscription, subCategories }) => {
  const [name, setName] = useState(subscription?.name ?? "");
  const [amount, setAmount] = useState(subscription?.amount ?? "");
  const [category, setCategory] = useState(subscription?.category ?? subCategories.OTHER);

  useEffect(() => {
    if (isOpen && subscription) {
      setName(subscription.name);
      setAmount(subscription.amount);
      setCategory(subscription.category);
    }
  }, [isOpen, subscription]);

  function saveSubscription() {
    const parsedAmount = Number(amount);
    if (!name.trim() || amount === "" || !Number.isFinite(parsedAmount) || parsedAmount < 0) {
      alert("Enter a name and a valid non-negative amount.");
      return;
    }

    onSubUpdate(subscription.id, name.trim(), parsedAmount, category);
    onClose();
  }

  if (!isOpen || !subscription) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="flex flex-col border border-purple-400/50 rounded-2xl p-5 items-center">
        <button type="button" className="self-end btn px-3 rounded-4xl" onClick={onClose}>x</button>
        <p className="pb-5">edit subscription</p>
        <div className="input-div">
          <label className="mr-2">name</label>
          <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="input-div">
          <label className="mr-2">amount</label>
          <input className="input" type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div className="input-div">
          <label className="mr-2">category</label>
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            {Object.entries(subCategories).map(([label, value]) => (
              <option key={value} value={value}>{label.replaceAll("_", " ").toLowerCase()}</option>
            ))}
          </select>
        </div>
        <button className="btn" type="button" onClick={saveSubscription}>save changes</button>
      </div>
    </div>,
    document.body,
  );
};

export default EditForm;
