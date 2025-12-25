import React, { useState } from "react";
import { downloadInvoiceAsPDF } from "../utils/downloadUtils";

export default function InvoicePreview({ invoice }) {
  const [isDownloading, setIsDownloading] = useState(false);

  const subtotal = invoice.items.reduce(
    (s, i) => s + i.qty * i.rate, 0
  );
  const gst = invoice.items.reduce(
    (s, i) => s + (i.qty * i.rate * i.gst) / 100, 0
  );
  const total = subtotal + gst;
  const balance = total - invoice.payment.received;

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const filename = `GST_Invoice_${invoice.header.invoiceNo || 'draft'}`;
      await downloadInvoiceAsPDF('invoice-preview', filename);
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  // HSN Summary Aggregation Function with GST Compliance
  const generateHsnSummary = (items) => {
    const hsnGroups = {};
    
    items.forEach(item => {
      const hsnCode = item.hsn;
      const taxableAmount = item.qty * item.rate;
      const gstRate = item.gst;
      
      // HSN Validation: Ensure minimum 4-digit HSN code (GST compliance)
      if (!hsnCode || hsnCode.length < 4) {
        console.warn(`Invalid HSN code: ${hsnCode}. HSN codes must be at least 4 digits for B2B invoices.`);
      }
      
      if (!hsnGroups[hsnCode]) {
        hsnGroups[hsnCode] = {
          hsn_code: hsnCode,
          taxable_amount: 0,
          gst_rate: gstRate,
          cgst_rate: gstRate / 2, // For intra-state (CGST + SGST)
          sgst_rate: gstRate / 2
        };
      } else {
        // Rate Matching Validation: Ensure CGST Rate == SGST Rate for intra-state
        if (hsnGroups[hsnCode].gst_rate !== gstRate) {
          console.warn(`GST rate mismatch for HSN ${hsnCode}. All items with same HSN should have same GST rate.`);
        }
      }
      
      hsnGroups[hsnCode].taxable_amount += taxableAmount;
    });
    
    // Calculate tax amounts for each HSN group with proper rounding (GST compliance)
    return Object.values(hsnGroups).map(group => ({
      ...group,
      // Round to 2 decimal places as per GST law
      taxable_amount: Math.round(group.taxable_amount * 100) / 100,
      cgst_amount: Math.round((group.taxable_amount * group.cgst_rate) / 100 * 100) / 100,
      sgst_amount: Math.round((group.taxable_amount * group.sgst_rate) / 100 * 100) / 100,
      total_tax: Math.round((group.taxable_amount * group.gst_rate) / 100 * 100) / 100
    }));
  };

  const hsnSummary = generateHsnSummary(invoice.items);
  
  // Calculate totals for HSN summary
  const hsnTotals = hsnSummary.reduce((totals, item) => ({
    grand_taxable: totals.grand_taxable + item.taxable_amount,
    grand_cgst: totals.grand_cgst + item.cgst_amount,
    grand_sgst: totals.grand_sgst + item.sgst_amount,
    grand_tax: totals.grand_tax + item.total_tax
  }), { grand_taxable: 0, grand_cgst: 0, grand_sgst: 0, grand_tax: 0 });

  return (
    <div className="preview">
      {/* Download Button */}
      <div className="download-section">
        <button 
          className="download-btn"
          onClick={handleDownload}
          disabled={isDownloading}
        >
          {isDownloading ? 'Generating PDF...' : 'Download Invoice PDF'}
        </button>
      </div>

      {/* Invoice Content */}
      <div id="invoice-preview" className="invoice-content">
        <div className="invoice-header">
        <h2>GST INVOICE</h2>
        <div className="header-info">
          <p><strong>Invoice No:</strong> {invoice.header.invoiceNo}</p>
          <p><strong>Date:</strong> {invoice.header.invoiceDate}</p>
          <p><strong>Place of Supply:</strong> {invoice.header.placeOfSupply}</p>
        </div>
      </div>

      <div className="seller-section">
        <h3>{invoice.seller.name}</h3>
        <p>{invoice.seller.address}</p>
        <p><strong>GSTIN:</strong> {invoice.seller.gst}</p>
        <p><strong>Phone:</strong> {invoice.seller.phone}</p>
        <p><strong>Email:</strong> {invoice.seller.email}</p>
        <p><strong>State:</strong> {invoice.seller.state}</p>
      </div>

      <div className="buyer-section">
        <h4>Bill To:</h4>
        <p><strong>{invoice.buyer.name}</strong></p>
        <p>{invoice.buyer.address}</p>
        <p><strong>Contact:</strong> {invoice.buyer.contact}</p>
        <p><strong>State:</strong> {invoice.buyer.state}</p>
      </div>

      <div className="items-section">
        <table className="items-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Description</th>
              <th>HSN</th>
              <th>Qty</th>
              <th>Unit</th>
              <th>Rate</th>
              <th>GST%</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, idx) => (
              <tr key={idx}>
                <td>{idx + 1}</td>
                <td>{item.desc}</td>
                <td>{item.hsn}</td>
                <td>{item.qty}</td>
                <td>{item.unit}</td>
                <td>₹{item.rate.toFixed(2)}</td>
                <td>{item.gst}%</td>
                <td>₹{(item.qty * item.rate).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="totals-section">
        <div className="totals-row">
          <span>Subtotal:</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="totals-row">
          <span>GST:</span>
          <span>₹{gst.toFixed(2)}</span>
        </div>
        <div className="totals-row total">
          <span><strong>Total Amount:</strong></span>
          <span><strong>₹{total.toFixed(2)}</strong></span>
        </div>
      </div>

      <div className="payment-section">
        <h4>Payment Details</h4>
        <p><strong>Payment Mode:</strong> {invoice.payment.mode}</p>
        <p><strong>Amount Received:</strong> ₹{invoice.payment.received.toFixed(2)}</p>
        {balance > 0 && (
          <p><strong>Balance Due:</strong> ₹{balance.toFixed(2)}</p>
        )}
      </div>

      {/* HSN Summary Table */}
      <div className="hsn-summary-section">
        <h4>HSN Summary</h4>
        <table className="hsn-summary-table">
          <thead>
            <tr>
              <th>HSN/SAC</th>
              <th>Taxable Value</th>
              <th>CGST Rate</th>
              <th>CGST Amount</th>
              <th>SGST Rate</th>
              <th>SGST Amount</th>
              <th>Total Tax</th>
            </tr>
          </thead>
          <tbody>
            {hsnSummary.map((item, idx) => (
              <tr key={idx}>
                <td>{item.hsn_code}</td>
                <td>₹{item.taxable_amount.toFixed(2)}</td>
                <td>{item.cgst_rate.toFixed(1)}%</td>
                <td>₹{item.cgst_amount.toFixed(2)}</td>
                <td>{item.sgst_rate.toFixed(1)}%</td>
                <td>₹{item.sgst_amount.toFixed(2)}</td>
                <td>₹{item.total_tax.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="hsn-total-row">
              <td><strong>Total</strong></td>
              <td><strong>₹{hsnTotals.grand_taxable.toFixed(2)}</strong></td>
              <td></td>
              <td><strong>₹{hsnTotals.grand_cgst.toFixed(2)}</strong></td>
              <td></td>
              <td><strong>₹{hsnTotals.grand_sgst.toFixed(2)}</strong></td>
              <td><strong>₹{hsnTotals.grand_tax.toFixed(2)}</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Three-Column Bottom Section */}
      <div className="invoice-footer">
        {/* Left Column: QR Code & Banking Details */}
        <div className="footer-left">
          <div className="qr-section">
            <div className="qr-code-placeholder">
              <div className="qr-code">QR</div>
            </div>
          </div>
          <div className="banking-details">
            <p><strong>Name:</strong> {invoice.footer.payment_info.bank_name}, {invoice.footer.payment_info.bank_branch}</p>
            <p><strong>Account No:</strong> {invoice.footer.payment_info.account_number}</p>
            <p><strong>IFSC Code:</strong> {invoice.footer.payment_info.ifsc}</p>
            <p><strong>Account Holder Name:</strong> {invoice.footer.payment_info.account_holder}</p>
          </div>
        </div>

        {/* Middle Column: Terms and Conditions */}
        <div className="footer-middle">
          <h4>Terms and conditions</h4>
          <div className="terms-list">
            {invoice.footer.legal.terms.map((term, index) => (
              <p key={index} className="term-item">
                {index + 1}.{term}
              </p>
            ))}
          </div>
        </div>

        {/* Right Column: Signature & Stamp */}
        <div className="footer-right">
          <div className="signature-area">
            <p className="entity-label">For : {invoice.footer.authentication.entity}</p>
            <div className="signature-space">
              <div className="signature-name">{invoice.footer.authentication.signatory_name}</div>
              <div className="signature-date">{invoice.footer.authentication.signed_date}</div>
            </div>
            <p className="auth-label">Authorized Signature</p>
            
            <div className="stamp-area">
              <div className="circular-stamp">
                <div className="stamp-content">
                  <div className="stamp-company">{invoice.footer.authentication.stamp_details.company_name}</div>
                  <div className="stamp-location">{invoice.footer.authentication.stamp_details.location}</div>
                  <div className="stamp-contacts">
                    {invoice.footer.authentication.stamp_details.contact_numbers.map((contact, idx) => (
                      <div key={idx} className="stamp-contact">{contact}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
