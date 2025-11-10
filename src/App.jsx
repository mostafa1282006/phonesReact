import { use, useRef, useState } from "react";
import Swal from "sweetalert2";


export default function App() {
  //this is index of edit
  const [indexEditModal, setIndexEditModal] = useState(null);
  //this is index of add
  const [indexOfModel, setIndexOfModel] = useState(false);
  //selection inputs use refrence
  const nameInput = useRef();
  const priceInput = useRef();
  const qtyInput = useRef();
  //data
  const [phones, setPhones] = useState(
    JSON.parse(localStorage.getItem("phones")) || []
  );

  const removePhone = (index) => {
    let copy = [...phones];
    copy.splice(index, 1);
    setPhones(copy);
    Swal.fire({
  icon: "success",
  text: "you sure of delete",
});
    localStorage.setItem("phones", JSON.stringify(copy));
  };

  const addNewPhone = () => {
    let newPhone = {
      name: nameInput.current.value,
      price: +priceInput.current.value,
      qty: +qtyInput.current.value,
    };
    let copy = [...phones];
    copy.push(newPhone);
    setPhones(copy);
    Swal.fire({
      title: "Good job!",
      text: "You phone Added",
      icon: "success",
    });
    setIndexOfModel(false);
    localStorage.setItem("phones", JSON.stringify(copy));
  };

  const openEditModal = (index) => {
    setIndexEditModal(index);
    document.getElementById("my_modal_1").showModal();
    let oldDate = phones[index];
    nameInput.current.value = oldDate.name;
    priceInput.current.value = oldDate.price;
    qtyInput.current.value = oldDate.qty;
  };

  const EditPhone = () => {
    let EditPhone = {
      name: nameInput.current.value,
      price: +priceInput.current.value,
      qty: +qtyInput.current.value,
    };
    let copy = [...phones];
    copy[indexEditModal] = EditPhone;
    setPhones(copy);
    localStorage.setItem("phones", JSON.stringify(copy));
  };

  return (
    <div className="flex justify-center w-full h-dvh">
      <div className="container p-10 flex flex-col gap-6">
        <h1 className="text-3xl w-full flex justify-center font-bold">
          This Is Store Phone
        </h1>
        <button
          onClick={() => setIndexOfModel(true)}
          className="w-[200px] btn btn-outline btn-info"
        >
          Add New phones
        </button>
        <table className="table">
          <thead>
            <tr>
              <th># id</th>
              <th>Name Phone</th>
              <th>Price Phone</th>
              <th>Qty Phone</th>
              <th>Total</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {phones.map((el, index) => {
              return (
                <tr>
                  <th>{index + 1}</th>
                  <th>{el.name}</th>
                  <th>{el.price}</th>
                  <th>{el.qty}</th>
                  <th>{el.price * el.qty}</th>
                  <th className="flex gap-4">
                    <button
                      className="btn btn-soft btn-success"
                      onClick={() => openEditModal(index)}
                    >
                      Update
                    </button>
                    <button
                      onClick={() => {
                        removePhone(index);
                      }}
                      className="btn btn-soft btn-error"
                    >
                      Remove
                    </button>
                  </th>
                </tr>
              );
            })}
          </tbody>
        </table>

        {indexOfModel && (
          <div
            onClick={() => setIndexOfModel(false)}
            className="w-full h-dvh fixed top-0 left-0 bg-black/80 flex justify-center items-center"
          >
            <div
              onClick={(event) => {
                event.stopPropagation();
              }}
              className="w-[500px] p-4 rounded animate__animated animate__fadeInDown bg-gray-900 shadow border flex flex-col gap-4"
            >
              <h1 className="text-2xl font-bold">Add New phone</h1>
              <input
                ref={nameInput}
                type="text"
                className="input shadow w-full"
                placeholder="Enter name of new phone"
              />
              <input
                ref={priceInput}
                type="text"
                className="input shadow w-full"
                placeholder="Enter price of new phone"
              />
              <input
                ref={qtyInput}
                type="text"
                className="input shadow w-full"
                placeholder="Enter qty of new phone"
              />
              <button onClick={addNewPhone} className="btn btn-success">
                save added phone
              </button>
            </div>
          </div>
        )}
        <dialog id="my_modal_1" className="modal">
          <div className="modal-box">
            <h3 className="font-bold text-lg">update phone</h3>
            <div className="modal-action">
              <form method="dialog" className="w-full flex flex-col gap-4">
                <input
                  ref={nameInput}
                  type="text"
                  className="input shadow w-full"
                  placeholder="Enter name of updated"
                />
                <input
                  ref={priceInput}
                  type="text"
                  className="input shadow w-full"
                  placeholder="Enter price of updated"
                />
                <input
                  ref={qtyInput}
                  type="text"
                  className="input shadow w-full"
                  placeholder="Enter qty of updated"
                />
                <button className="btn btn-success" onClick={EditPhone}>
                  Save New Updates
                </button>
              </form>
            </div>
          </div>
        </dialog>
      </div>
    </div>
  );
}
