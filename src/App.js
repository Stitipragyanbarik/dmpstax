import { useState } from "react";
import InvoiceForm from "./components/invoiceform";
import InvoicePreview from "./components/invoicepreview";
import { initialInvoice } from "./data/initialinvoice";
import "./App.css";

function App() {
  const [invoice, setInvoice] = useState(initialInvoice);

  return (
    <div className="app">
      <h1>GST Invoice Generator</h1>

      <div className="container">
        <InvoiceForm invoice={invoice} setInvoice={setInvoice} />
        <InvoicePreview invoice={invoice} />
      </div>
    </div>
  );
}

export default App;
