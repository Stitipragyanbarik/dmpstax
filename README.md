# GST Invoice Generator

A comprehensive React-based GST Invoice Generator application that allows users to create, preview, and download professional GST-compliant invoices in PDF format. This application is built with modern React features and provides a user-friendly interface for managing invoice data.

## 🚀 Features

### ✨ Core Functionality
- **Real-time Invoice Creation**: Create invoices with live preview updates
- **GST Compliance**: Full GST compliance with CGST/SGST calculations for intra-state transactions
- **PDF Export**: High-quality PDF generation using html2canvas and jsPDF
- **HSN Code Management**: Automatic HSN summary generation with validation
- **Item Management**: Add, edit, remove, and reorder invoice items
- **Payment Tracking**: Track received payments and outstanding balances
- **Professional Layout**: Clean, professional invoice design suitable for business use

### 📋 Invoice Sections
- **Header Information**: Invoice number, date, and place of supply
- **Seller Details**: Company name, address, GST number, contact information
- **Buyer Details**: Customer name, address, contact information
- **Item Details**: Description, HSN codes, quantity, unit, rate, GST percentage
- **Tax Calculations**: Automatic CGST/SGST calculations
- **Payment Information**: Payment terms, received amount, balance due
- **HSN Summary**: Automated HSN-wise tax summary for compliance
- **Terms & Conditions**: Customizable terms and signature section

## 🛠️ Prerequisites

Before setting up this project, ensure you have the following installed on your system:

### Required Software
1. **Node.js** (version 16.0 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js) or **yarn**
   - Verify npm: `npm --version`
   - Or install yarn: `npm install -g yarn`

3. **Git** (for version control)
   - Download from: https://git-scm.com/
   - Verify installation: `git --version`

4. **Code Editor** (recommended)
   - Visual Studio Code: https://code.visualstudio.com/
   - Or any preferred code editor

## 📦 Installation & Setup

### Step 1: Clone or Download the Project
```bash
# If you have the project as a zip file, extract it
# Or if it's in a git repository:
git clone <repository-url>
cd gst-invoice-generator
```

### Step 2: Install Dependencies
```bash
# Using npm
npm install

# Or using yarn
yarn install
```

### Step 3: Start the Development Server
```bash
# Using npm
npm start

# Or using yarn
yarn start
```

### Step 4: Access the Application
- Open your browser and navigate to: `http://localhost:3000`
- The application will automatically reload when you make changes
- Check the console for any errors or warnings

## 🏗️ Project Structure

```
gst-invoice-generator/
├── public/                     # Static files
│   ├── index.html             # Main HTML template
│   └── ...                    # Other static assets
├── src/                       # Source code
│   ├── components/            # React components
│   │   ├── invoiceform.jsx    # Main invoice form component
│   │   ├── invoicepreview.jsx # Invoice preview and PDF generation
│   │   └── itemtable.jsx      # Item management table
│   ├── data/                  # Data files
│   │   └── initialinvoice.js  # Default invoice template
│   ├── utils/                 # Utility functions
│   │   └── downloadUtils.js   # PDF download functionality
│   ├── App.js                 # Main application component
│   ├── App.css                # Main application styles
│   ├── index.js               # Application entry point
│   ├── index.css              # Global styles
│   └── styles.css             # Additional styles
├── package.json               # Project dependencies and scripts
├── package-lock.json          # Dependency lock file
└── README.md                  # Project documentation
```

## 🎯 Usage Instructions

### Creating a New Invoice

1. **Start the Application**
   - Run `npm start` and open `http://localhost:3000`

2. **Fill Invoice Header**
   - Enter invoice number (e.g., "ATS/25-26/00316")
   - Set invoice date
   - Specify place of supply

3. **Enter Seller Information**
   - Company name and address
   - GST registration number
   - Contact details (phone, email)
   - State information

4. **Add Buyer Details**
   - Customer name and address
   - Contact information
   - State (for GST calculation)

5. **Manage Invoice Items**
   - Click "Add Item" to add new products/services
   - Fill in description, HSN code, quantity, unit, rate
   - Set GST percentage (0%, 5%, 12%, 18%, 28%)
   - Use move up/down buttons to reorder items
   - Delete unwanted items using the delete button

6. **Configure Payment Terms**
   - Set payment terms and conditions
   - Enter received amount
   - View calculated balance

7. **Review and Download**
   - Preview the invoice in real-time on the right panel
   - Click "Download PDF" to generate and save the invoice
   - The PDF will be saved with filename format: `GST_Invoice_[InvoiceNumber].pdf`

### Key Features in Detail

#### Automatic Calculations
- **Subtotal**: Automatically calculated from quantity × rate for all items
- **GST Amount**: Calculated based on individual item GST percentages
- **Total Amount**: Subtotal + GST amount
- **Balance Due**: Total amount - received amount

#### HSN Summary
- Automatically groups items by HSN code
- Calculates taxable amount per HSN
- Shows CGST/SGST breakdown for intra-state transactions
- Validates HSN codes (minimum 4 digits for B2B compliance)

#### PDF Generation
- High-quality PDF output (2x scale for crisp text)
- Professional formatting
- Includes all invoice sections
- Optimized file size

## 🔧 Available Scripts

### Development Scripts
```bash
# Start development server
npm start

# Run tests
npm test

# Build for production
npm run build

# Eject from Create React App (one-way operation)
npm run eject
```

### Production Build
```bash
# Create optimized production build
npm run build

# The build folder will contain optimized files ready for deployment
```

## 📚 Technical Implementation

### Key Technologies Used
- **React 19.2.3**: Modern React with hooks and functional components
- **html2canvas 1.4.1**: For capturing invoice preview as image
- **jsPDF 3.0.4**: For PDF generation from canvas
- **Create React App 5.0.1**: Build toolchain and development server

### Component Architecture
- **App.js**: Main container managing invoice state
- **InvoiceForm**: Form component with controlled inputs
- **InvoicePreview**: Preview component with PDF generation
- **ItemTable**: Reusable table component for item management

### State Management
- Uses React's `useState` hook for state management
- Centralized invoice state in App component
- Props drilling for state updates to child components

### PDF Generation Process
1. Capture invoice preview element using html2canvas
2. Convert canvas to image data
3. Create PDF document with jsPDF
4. Add image to PDF with proper scaling
5. Download PDF file to user's device

## 🐛 Troubleshooting

### Common Issues and Solutions

#### 1. Application Won't Start
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 2. PDF Download Not Working
- Ensure popup blockers are disabled
- Check browser console for errors
- Verify html2canvas and jsPDF are properly installed

#### 3. Styling Issues
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Check if CSS files are properly imported
- Verify no conflicting styles

#### 4. Build Errors
```bash
# Check for syntax errors in code
npm run build

# If build fails, check the error messages and fix accordingly
```

#### 5. Port Already in Use
```bash
# If port 3000 is busy, specify a different port
PORT=3001 npm start
```

### Browser Compatibility
- **Recommended**: Chrome, Firefox, Safari, Edge (latest versions)
- **Minimum**: ES6 support required
- **PDF Generation**: Works best in modern browsers with canvas support

## 🚀 Deployment

### Local Production Build
```bash
# Create production build
npm run build

# Serve locally (install serve globally first)
npm install -g serve
serve -s build
```

### Deployment Options
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect GitHub repository for automatic deployment
- **GitHub Pages**: Use `gh-pages` package for deployment
- **Traditional Hosting**: Upload `build` folder contents to web server

## 🤝 Development Guidelines

### Code Style
- Use functional components with hooks
- Follow React best practices
- Maintain consistent indentation (2 spaces)
- Use meaningful variable and function names

### Adding New Features
1. Create new components in `src/components/`
2. Add utility functions in `src/utils/`
3. Update state management in App.js if needed
4. Test thoroughly before committing

### Customization
- **Styling**: Modify CSS files in `src/`
- **Default Data**: Update `src/data/initialinvoice.js`
- **PDF Layout**: Modify `InvoicePreview` component
- **Form Fields**: Update `InvoiceForm` component

## 📄 License

This project is created for educational and business purposes. Feel free to modify and use according to your needs.

## 🆘 Support

If you encounter any issues or need help:
1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Ensure all dependencies are properly installed
4. Verify Node.js and npm versions meet requirements

---

**Happy Invoice Generation! 🧾✨**
