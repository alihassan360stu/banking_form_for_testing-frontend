import Header from "./components/Header";
import CustomerTable from "./components/CustomerTable";
import CustomerForm from "./components/CustomerForm";
import { useState } from "react";

function App() {
  const [showForm, setShowForm] = useState(false);
  return (
    <>
      <Header />
      <div className="container mt-4">
        <div className="d-flex justify-content-between mb-4">
          <h3>
            Bank Automation Dashboard
          </h3>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            + Add Customer
          </button>
        </div>
        <CustomerTable />
        {
          showForm &&
          <CustomerForm
            close={() => setShowForm(false)}
          />
        }

      </div>
    </>
  )
}


export default App;