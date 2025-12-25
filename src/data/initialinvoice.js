export const initialInvoice = {
  header: {
    invoiceNo: "ATS/25-26/00316",
    invoiceDate: "08-12-2025",
    placeOfSupply: "Odisha"
  },
  seller: {
    name: "ANAND TECH SOLUTION",
    address: "Plot No-400/7321, Natikuka Sahi, Bhubaneswar",
    gst: "21ABCDE1234F1Z5",
    phone: "8912345678",
    email: "anandtech@gmail.com",
    state: "Odisha"
  },
  buyer: {
    name: "THE PRINCIPAL, BALLAVI DEVI MAHILA H S SCHOOL",
    address: "VANIVIHAR, CUTTACK",
    contact: "7873692014",
    state: "Odisha"
  },  items: [
    {
      desc: "SSD AARVEX AX950 256GB M.2 NVME",
      hsn: "85235100",
      qty: 1,
      unit: "PCS",
      rate: 3177.97,
      gst: 18
    },
    {
      desc: "USB Flash Drive 32GB",
      hsn: "85235100",
      qty: 2,
      unit: "PCS",
      rate: 550.85,
      gst: 18
    },
    {
      desc: "Wireless Mouse",
      hsn: "84716070",
      qty: 1,
      unit: "PCS",
      rate: 850.00,
      gst: 18
    },
    {
      desc: "Keyboard Mechanical",
      hsn: "84716070",
      qty: 1,
      unit: "PCS",
      rate: 1200.00,
      gst: 18
    }
  ],
  payment: {
    mode: "Credit",
    received: 0
  },  bank: {
    name: "HDFC BANK",
    branch: "MAHANADI VIHAR, CUTTACK",
    accNo: "50200058182815",
    ifsc: "HDFC0002456",
    holder: "ANAND TECH SOLUTION"
  },
  footer: {
    payment_info: {
      bank_name: "HDFC BANK",
      bank_branch: "MAHANADI VIHAR, CUTTACK",
      account_number: "50200058182815",
      ifsc: "HDFC0002456",
      account_holder: "ANAND TECH SOLUTION",
      qr_present: true
    },
    legal: {
      terms: [
        "Please Pay by A/C Payee Cheque only in favor of ANAND TECH SOLUTION.",
        "In case of Cheque Bouncing Charges Rs.500/- and Interest @36% p.a. will be charged till the date of realization of the payment.",
        "All disputes subject to Bhubaneswar Jurisdiction.",
        "Warranty of all items are covered by the principles or by their authorized service centers.",
        "Goods once sold cannot be exchanged or taken back.",
        "Overdues Interest Will Be Charged @2% Per Day If Not Paid Dues Amount as Per Terms Credit Period."
      ]
    },
    authentication: {
      entity: "ANAND TECH SOLUTION",
      signature_detected: true,
      stamp_detected: true,
      signed_date: "2025-12-01",
      signatory_name: "Dinesh",
      stamp_details: {
        company_name: "ANAND TECH SOLUTION",
        location: "BHUBANESWAR",
        contact_numbers: ["8260316694", "8080076990"]
      }
    }
  },
  terms: "Goods once sold will not be returned."
};
