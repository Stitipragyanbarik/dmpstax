function ItemTable({ items, setInvoice }) {
  const updateItem = (index, field, value) => {
    setInvoice((prev) => {
      const updatedItems = [...prev.items];
      // Handle numeric fields with proper validation
      if (field === 'qty' || field === 'rate' || field === 'gst') {
        const numValue = parseFloat(value) || 0;
        updatedItems[index][field] = numValue;
      } else {
        updatedItems[index][field] = value;
      }
      return { ...prev, items: updatedItems };
    });
  };

  const addItem = () => {
    setInvoice((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        { 
          desc: "", 
          hsn: "", 
          qty: 1, 
          unit: "PCS", 
          rate: 0, 
          gst: 18 
        },
      ],
    }));
  };

  const deleteItem = (index) => {
    if (items.length > 1) { // Prevent deleting the last item
      setInvoice((prev) => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index),
      }));
    }
  };

  const moveItem = (index, direction) => {
    if (
      (direction === 'up' && index > 0) ||
      (direction === 'down' && index < items.length - 1)
    ) {
      setInvoice((prev) => {
        const updatedItems = [...prev.items];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        [updatedItems[index], updatedItems[targetIndex]] = 
        [updatedItems[targetIndex], updatedItems[index]];
        return { ...prev, items: updatedItems };
      });
    }
  };

  const validateHSN = (hsn) => {
    // HSN should be 4, 6, or 8 digits for GST compliance
    return /^\d{4}(\d{2})?(\d{2})?$/.test(hsn);
  };

  return (
    <div className="item-table-container">
      <h3>Items</h3>
      
      <div className="table-wrapper">
        <table className="item-edit-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Description*</th>
              <th>HSN Code*</th>
              <th>Qty*</th>
              <th>Unit</th>
              <th>Rate*</th>
              <th>GST %</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="item-edit-row">
                <td className="serial-number">{i + 1}</td>
                <td>
                  <input
                    type="text"
                    placeholder="Enter description"
                    value={item.desc || ''}
                    onChange={(e) => updateItem(i, "desc", e.target.value)}
                    className={!item.desc ? 'required-field' : ''}
                    required
                  />
                </td>
                <td>
                  <input
                    type="text"
                    placeholder="HSN Code"
                    value={item.hsn || ''}
                    onChange={(e) => updateItem(i, "hsn", e.target.value)}
                    className={!validateHSN(item.hsn) ? 'invalid-field' : ''}
                    maxLength="8"
                    pattern="\d{4,8}"
                    title="HSN code should be 4, 6, or 8 digits"
                  />
                </td>
                <td>
                  <input
                    type="number"
                    placeholder="Qty"
                    value={item.qty || 1}
                    onChange={(e) => updateItem(i, "qty", e.target.value)}
                    min="0.01"
                    step="0.01"
                    className={!item.qty || item.qty <= 0 ? 'required-field' : ''}
                  />
                </td>
                <td>
                  <select
                    value={item.unit || 'PCS'}
                    onChange={(e) => updateItem(i, "unit", e.target.value)}
                  >
                    <option value="PCS">PCS</option>
                    <option value="KG">KG</option>
                    <option value="METER">METER</option>
                    <option value="LITER">LITER</option>
                    <option value="BOX">BOX</option>
                    <option value="SET">SET</option>
                    <option value="PAIR">PAIR</option>
                  </select>
                </td>
                <td>
                  <input
                    type="number"
                    placeholder="Rate"
                    value={item.rate || 0}
                    onChange={(e) => updateItem(i, "rate", e.target.value)}
                    min="0"
                    step="0.01"
                    className={!item.rate || item.rate <= 0 ? 'required-field' : ''}
                  />
                </td>
                <td>
                  <select
                    value={item.gst || 18}
                    onChange={(e) => updateItem(i, "gst", e.target.value)}
                  >
                    <option value="0">0%</option>
                    <option value="5">5%</option>
                    <option value="12">12%</option>
                    <option value="18">18%</option>
                    <option value="28">28%</option>
                  </select>
                </td>
                <td className="amount-display">
                  ₹{((item.qty || 0) * (item.rate || 0)).toFixed(2)}
                </td>
                <td className="action-buttons">
                  <button
                    type="button"
                    onClick={() => moveItem(i, 'up')}
                    disabled={i === 0}
                    className="move-btn"
                    title="Move Up"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(i, 'down')}
                    disabled={i === items.length - 1}
                    className="move-btn"
                    title="Move Down"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteItem(i)}
                    disabled={items.length <= 1}
                    className="delete-btn"
                    title="Delete Item"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-actions">
        <button 
          type="button" 
          onClick={addItem} 
          className="add-item-btn"
        >
          + Add New Item
        </button>
        <div className="table-summary">
          <span>Total Items: {items.length}</span>
          <span>
            Subtotal: ₹{items.reduce((sum, item) => 
              sum + ((item.qty || 0) * (item.rate || 0)), 0
            ).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ItemTable;
