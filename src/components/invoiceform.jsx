import React from "react";
import ItemTable from "./itemtable";

export default function InvoiceForm({ invoice, setInvoice }) {
  const update = (section, field, value) => {
    setInvoice({
      ...invoice,
      [section]: { ...invoice[section], [field]: value }
    });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...invoice.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setInvoice({ ...invoice, items: newItems });
  };

  const addItem = () => {
    const newItem = {
      desc: "",
      hsn: "",
      qty: 1,
      unit: "PCS",
      rate: 0,
      gst: 18
    };
    setInvoice({ ...invoice, items: [...invoice.items, newItem] });
  };

  const removeItem = (index) => {
    const newItems = invoice.items.filter((_, i) => i !== index);
    setInvoice({ ...invoice, items: newItems });
  };

  const updateFooter = (section, field, value) => {
    setInvoice({
      ...invoice,
      footer: {
        ...invoice.footer,
        [section]: { ...invoice.footer[section], [field]: value }
      }
    });
  };

  const updateFooterNested = (section, subsection, field, value) => {
    setInvoice({
      ...invoice,
      footer: {
        ...invoice.footer,
        [section]: {
          ...invoice.footer[section],
          [subsection]: { ...invoice.footer[section][subsection], [field]: value }
        }
      }
    });
  };

  const addTerm = () => {
    const newTerms = [...invoice.footer.legal.terms, ""];
    setInvoice({
      ...invoice,
      footer: {
        ...invoice.footer,
        legal: { ...invoice.footer.legal, terms: newTerms }
      }
    });
  };

  const updateTerm = (index, value) => {
    const newTerms = [...invoice.footer.legal.terms];
    newTerms[index] = value;
    setInvoice({
      ...invoice,
      footer: {
        ...invoice.footer,
        legal: { ...invoice.footer.legal, terms: newTerms }
      }
    });
  };

  const removeTerm = (index) => {
    const newTerms = invoice.footer.legal.terms.filter((_, i) => i !== index);
    setInvoice({
      ...invoice,
      footer: {
        ...invoice.footer,
        legal: { ...invoice.footer.legal, terms: newTerms }
      }
    });
  };

  const addContactNumber = () => {
    const newContacts = [...invoice.footer.authentication.stamp_details.contact_numbers, ""];
    setInvoice({
      ...invoice,
      footer: {
        ...invoice.footer,
        authentication: {
          ...invoice.footer.authentication,
          stamp_details: {
            ...invoice.footer.authentication.stamp_details,
            contact_numbers: newContacts
          }
        }
      }
    });
  };

  const updateContactNumber = (index, value) => {
    const newContacts = [...invoice.footer.authentication.stamp_details.contact_numbers];
    newContacts[index] = value;
    setInvoice({
      ...invoice,
      footer: {
        ...invoice.footer,
        authentication: {
          ...invoice.footer.authentication,
          stamp_details: {
            ...invoice.footer.authentication.stamp_details,
            contact_numbers: newContacts
          }
        }
      }
    });
  };

  const removeContactNumber = (index) => {
    const newContacts = invoice.footer.authentication.stamp_details.contact_numbers.filter((_, i) => i !== index);
    setInvoice({
      ...invoice,
      footer: {
        ...invoice.footer,
        authentication: {
          ...invoice.footer.authentication,
          stamp_details: {
            ...invoice.footer.authentication.stamp_details,
            contact_numbers: newContacts
          }
        }
      }
    });
  };

  return (
    <div className="form">
      <h3>Invoice Editor</h3>

      <div className="form-section">
        <h4>Header Information</h4>
        <div className="form-group">
          <label>Invoice No:</label>
          <input 
            value={invoice.header.invoiceNo}
            onChange={e => update("header", "invoiceNo", e.target.value)}
            placeholder="Invoice Number" 
          />
        </div>
        <div className="form-group">
          <label>Invoice Date:</label>
          <input 
            value={invoice.header.invoiceDate}
            onChange={e => update("header", "invoiceDate", e.target.value)}
            placeholder="DD-MM-YYYY" 
          />
        </div>
        <div className="form-group">
          <label>Place of Supply:</label>
          <input 
            value={invoice.header.placeOfSupply}
            onChange={e => update("header", "placeOfSupply", e.target.value)}
            placeholder="State/Location" 
          />
        </div>
      </div>

      <div className="form-section">
        <h4>Seller Details</h4>
        <div className="form-group">
          <label>Company Name:</label>
          <input 
            value={invoice.seller.name}
            onChange={e => update("seller", "name", e.target.value)}
            placeholder="Company Name" 
          />
        </div>
        <div className="form-group">
          <label>Address:</label>
          <textarea 
            value={invoice.seller.address}
            onChange={e => update("seller", "address", e.target.value)}
            placeholder="Complete Address"
            rows="2"
          />
        </div>
        <div className="form-group">
          <label>GST Number:</label>
          <input 
            value={invoice.seller.gst}
            onChange={e => update("seller", "gst", e.target.value)}
            placeholder="GST Number" 
          />
        </div>
        <div className="form-group">
          <label>Phone:</label>
          <input 
            value={invoice.seller.phone}
            onChange={e => update("seller", "phone", e.target.value)}
            placeholder="Phone Number" 
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input 
            value={invoice.seller.email}
            onChange={e => update("seller", "email", e.target.value)}
            placeholder="Email Address" 
          />
        </div>
        <div className="form-group">
          <label>State:</label>
          <input 
            value={invoice.seller.state}
            onChange={e => update("seller", "state", e.target.value)}
            placeholder="State" 
          />
        </div>
      </div>

      <div className="form-section">
        <h4>Buyer Details</h4>
        <div className="form-group">
          <label>Customer Name:</label>
          <input 
            value={invoice.buyer.name}
            onChange={e => update("buyer", "name", e.target.value)}
            placeholder="Customer Name" 
          />
        </div>
        <div className="form-group">
          <label>Address:</label>
          <textarea 
            value={invoice.buyer.address}
            onChange={e => update("buyer", "address", e.target.value)}
            placeholder="Customer Address"
            rows="2"
          />
        </div>
        <div className="form-group">
          <label>Contact:</label>
          <input 
            value={invoice.buyer.contact}
            onChange={e => update("buyer", "contact", e.target.value)}
            placeholder="Contact Number" 
          />
        </div>
        <div className="form-group">
          <label>State:</label>
          <input 
            value={invoice.buyer.state}
            onChange={e => update("buyer", "state", e.target.value)}
            placeholder="State" 
          />
        </div>
      </div>

      {/* Enhanced Dynamic Item Table */}
      <ItemTable items={invoice.items} setInvoice={setInvoice} />

      <div className="form-section">
        <h4>Payment Details</h4>
        <div className="form-group">
          <label>Payment Mode:</label>
          <select 
            value={invoice.payment.mode}
            onChange={e => update("payment", "mode", e.target.value)}
          >
            <option value="Credit">Credit</option>
            <option value="Cash">Cash</option>
            <option value="Online">Online</option>
            <option value="Cheque">Cheque</option>
          </select>
        </div>
        <div className="form-group">
          <label>Amount Received (₹):</label>
          <input 
            type="number"
            step="0.01"
            value={invoice.payment.received}
            onChange={e => update("payment", "received", parseFloat(e.target.value) || 0)}
            placeholder="Amount Received" 
          />
        </div>
      </div>

      <div className="form-section">
        <h4>Bank Details</h4>
        <div className="form-group">
          <label>Bank Name:</label>
          <input 
            value={invoice.bank.name}
            onChange={e => {
              update("bank", "name", e.target.value);
              updateFooter("payment_info", "bank_name", e.target.value);
            }}
            placeholder="Bank Name" 
          />
        </div>
        <div className="form-group">
          <label>Branch:</label>
          <input 
            value={invoice.bank.branch}
            onChange={e => {
              update("bank", "branch", e.target.value);
              updateFooter("payment_info", "bank_branch", e.target.value);
            }}
            placeholder="Branch Name" 
          />
        </div>
        <div className="form-group">
          <label>Account Number:</label>
          <input 
            value={invoice.bank.accNo}
            onChange={e => {
              update("bank", "accNo", e.target.value);
              updateFooter("payment_info", "account_number", e.target.value);
            }}
            placeholder="Account Number" 
          />
        </div>
        <div className="form-group">
          <label>IFSC Code:</label>
          <input 
            value={invoice.bank.ifsc}
            onChange={e => {
              update("bank", "ifsc", e.target.value);
              updateFooter("payment_info", "ifsc", e.target.value);
            }}
            placeholder="IFSC Code" 
          />
        </div>
        <div className="form-group">
          <label>Account Holder:</label>
          <input 
            value={invoice.bank.holder}
            onChange={e => {
              update("bank", "holder", e.target.value);
              updateFooter("payment_info", "account_holder", e.target.value);
            }}
            placeholder="Account Holder Name" 
          />
        </div>
      </div>

      <div className="form-section">
        <h4>Terms & Conditions</h4>
        <div className="form-group">
          <label>Terms:</label>
          <textarea 
            value={invoice.terms}
            onChange={e => setInvoice({ ...invoice, terms: e.target.value })}
            placeholder="Terms and Conditions"
            rows="3"
          />
        </div>
      </div>



      <div className="form-section">
        <h4>Footer - Legal Terms</h4>
        {invoice.footer.legal.terms.map((term, index) => (
          <div key={index} className="item-form">
            <div className="item-header">
              <h5>Term {index + 1}</h5>
              {invoice.footer.legal.terms.length > 1 && (
                <button type="button" onClick={() => removeTerm(index)} className="remove-btn">
                  Remove
                </button>
              )}
            </div>
            <div className="form-group">
              <label>Term Text:</label>
              <textarea 
                value={term}
                onChange={e => updateTerm(index, e.target.value)}
                placeholder="Enter term text"
                rows="2"
              />
            </div>
          </div>
        ))}
        <button type="button" onClick={addTerm} className="add-btn">
          Add Term
        </button>
      </div>

      <div className="form-section">
        <h4>Footer - Authentication Details</h4>
        <div className="form-group">
          <label>Entity Name:</label>
          <input 
            value={invoice.footer.authentication.entity}
            onChange={e => updateFooter("authentication", "entity", e.target.value)}
            placeholder="Entity Name" 
          />
        </div>
        <div className="form-group">
          <label>Signatory Name:</label>
          <input 
            value={invoice.footer.authentication.signatory_name}
            onChange={e => updateFooter("authentication", "signatory_name", e.target.value)}
            placeholder="Signatory Name" 
          />
        </div>
        <div className="form-group">
          <label>Signed Date:</label>
          <input 
            value={invoice.footer.authentication.signed_date}
            onChange={e => updateFooter("authentication", "signed_date", e.target.value)}
            placeholder="YYYY-MM-DD" 
          />
        </div>
        
        <h5>Stamp Details</h5>
        <div className="form-group">
          <label>Stamp Company Name:</label>
          <input 
            value={invoice.footer.authentication.stamp_details.company_name}
            onChange={e => updateFooterNested("authentication", "stamp_details", "company_name", e.target.value)}
            placeholder="Company Name for Stamp" 
          />
        </div>
        <div className="form-group">
          <label>Stamp Location:</label>
          <input 
            value={invoice.footer.authentication.stamp_details.location}
            onChange={e => updateFooterNested("authentication", "stamp_details", "location", e.target.value)}
            placeholder="Location for Stamp" 
          />
        </div>
        
        <h5>Contact Numbers</h5>
        {invoice.footer.authentication.stamp_details.contact_numbers.map((contact, index) => (
          <div key={index} className="item-form">
            <div className="item-header">
              <h5>Contact {index + 1}</h5>
              {invoice.footer.authentication.stamp_details.contact_numbers.length > 1 && (
                <button type="button" onClick={() => removeContactNumber(index)} className="remove-btn">
                  Remove
                </button>
              )}
            </div>
            <div className="form-group">
              <label>Contact Number:</label>
              <input 
                value={contact}
                onChange={e => updateContactNumber(index, e.target.value)}
                placeholder="Contact Number"
              />
            </div>
          </div>
        ))}
        <button type="button" onClick={addContactNumber} className="add-btn">
          Add Contact Number
        </button>
      </div>
    </div>
  );
}
