# PhonePe Clone - Frontend

Modern React TypeScript application with custom CSS, Context API state management, and real backend integration.

## 🎨 Features

### UI/UX
- ✅ Professional, clean design (no emojis)
- ✅ Custom CSS (800+ lines, no Tailwind)
- ✅ Responsive layout (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ PIN-protected balance viewing

### Pages
- **Home** - Dashboard with balance, services, recent transactions
- **Login/Register** - Authentication
- **Send Money** - Transfer to phone/UPI
- **Add Money** - Add funds to wallet
- **Recharge** - Mobile recharge
- **Pay Bills** - Utility bill payments (horizontal grid layout)
- **Transactions** - Complete history with filters
- **Transaction Detail** - Detailed view of each transaction
- **Profile** - User settings
- **Payment Success** - Confirmation page

### State Management
Uses React Context API for global state:
- User authentication
- Transaction history
- Loading states
- Auto-refresh after operations

## 🛠️ Tech Stack

- **React** 18.3.1
- **TypeScript** 5.6.2
- **Vite** 5.4.21 (Build tool)
- **React Router** 7.9.6 (Routing)
- **Context API** (State management)
- **Custom CSS** (No frameworks)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── context/
│   └── AuthContext.tsx # Global state (user, transactions, auth methods)
├── pages/              # Route components (13 pages)
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── SendMoney.tsx
│   ├── AddMoney.tsx
│   ├── Recharge.tsx
│   ├── PayBills.tsx
│   ├── Transactions.tsx
│   ├── TransactionDetail.tsx
│   ├── Profile.tsx
│   └── PaymentSuccess.tsx
├── services/
│   └── api.ts          # Backend API integration
├── types/
│   └── index.ts        # TypeScript interfaces
├── index.css           # Custom styles (800+ lines)
├── App.tsx             # Root component with routing
└── main.tsx            # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20.11.1 or higher
- Backend running on http://localhost:5000

### Installation

```bash
cd phonepe-clone
npm install
```

### Development

```bash
npm run dev
```

Runs on: **http://localhost:5174**

### Build for Production

```bash
npm run build
```

Output in `dist/` folder

### Preview Production Build

```bash
npm run preview
```

## 🔌 API Integration

### Base URL
```typescript
const API_BASE_URL = 'http://localhost:5000/api';
```

### API Modules

#### authAPI
- `login(phoneNumber, pin)` - Authenticate user
- `register(name, email, phoneNumber, pin)` - Create account
- `verifyPin(pin)` - Verify PIN (uses JWT)
- `logout()` - Clear session

#### userAPI
- `getProfile()` - Get user data
- `updateProfile(name, email)` - Update profile
- `addMoney(amount)` - Add funds
- `getBalance()` - Get current balance

#### paymentAPI
- `sendMoney(amount, recipient, description, pin)` - Transfer money
- `recharge(phoneNumber, operator, amount, pin)` - Mobile recharge
- `payBill(billType, provider, accountNumber, amount, pin)` - Pay bills

#### transactionAPI
- `getAll()` - Get all transactions
- `getById(id)` - Get specific transaction
- `filterByType(type)` - Filter by credit/debit

### JWT Authentication

All API requests (except login/register) include JWT:

```typescript
headers: {
  'Authorization': `Bearer ${localStorage.getItem('token')}`,
  'Content-Type': 'application/json'
}
```

## 🎯 Key Features

### 1. PIN-Protected Balance

```typescript
// Balance hidden by default
{showBalance ? (
  <div>
    <h2>₹{user?.balance.toLocaleString()}</h2>
    <button onClick={() => setShowBalance(false)}>Hide</button>
  </div>
) : (
  <div>
    <h2>₹ ••••••</h2>
    <button onClick={handleViewBalance}>View</button>
  </div>
)}

// Modal for PIN verification
const handleVerifyPin = async () => {
  await authAPI.verifyPin(pin);
  setShowBalance(true);
  setShowBalanceModal(false);
};
```

### 2. State Management (Context API)

```typescript
// AuthContext provides
interface AuthContextType {
  user: User | null;
  transactions: Transaction[];
  isLoading: boolean;
  login: (phoneNumber: string, pin: string) => Promise<...>;
  register: (...) => Promise<...>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  refreshTransactions: () => Promise<void>;
}

// Usage in components
const { user, transactions, refreshUser } = useAuth();
```

### 3. Auto-Refresh After Operations

```typescript
// After send money
await paymentAPI.sendMoney(...);
await refreshUser();           // Update balance
await refreshTransactions();   // Update history
navigate('/payment-success');
```

### 4. Transaction ID Compatibility

Backend returns `id` (normalized from MongoDB `_id`):

```typescript
// Frontend can directly use transaction.id
const transaction = transactions.find(t => t.id === id);
```

### 5. Custom CSS Grid Layouts

```css
/* Bill types - horizontal responsive grid */
.bill-types-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
}

/* Services grid */
.services-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

## 🎨 CSS Architecture

### Color Palette
```css
:root {
  --primary-purple: #5f259f;
  --secondary-purple: #702c91;
  --light-purple: #f3e8ff;
  --white: #ffffff;
  --text-dark: #1a1a1a;
  --text-gray: #666666;
  --border-gray: #e0e0e0;
  --success-green: #10b981;
  --error-red: #ef4444;
}
```

### Component Styles
- Dashboard layout
- Balance cards
- Service icons
- Transaction items
- Forms and inputs
- Buttons
- Modals
- Responsive grids

## 🔄 Component Lifecycle

### Home Page Flow
```
1. Component mounts
2. useAuth() provides user & transactions
3. Filter recent transactions (first 5)
4. Display balance (hidden/visible)
5. Show services grid
6. Map transaction items
```

### Payment Flow
```
1. User fills form
2. Validate inputs
3. Show PIN modal
4. Verify PIN
5. Call payment API
6. Refresh user state
7. Refresh transactions
8. Navigate to success page
```

## 🐛 Debugging

### Check Auth State
```typescript
// In any component
const { user, transactions, isLoading } = useAuth();
console.log('User:', user);
console.log('Transactions:', transactions);
console.log('Loading:', isLoading);
```

### Check LocalStorage
```javascript
// Browser console
console.log('Token:', localStorage.getItem('token'));
console.log('User:', JSON.parse(localStorage.getItem('user')));
```

### Network Requests
- Open DevTools → Network tab
- Check API calls to http://localhost:5000
- Verify Authorization header includes JWT
- Check response status and data

## 📱 Responsive Breakpoints

```css
/* Tablet */
@media (max-width: 768px) {
  /* 2-column grids, adjusted spacing */
}

/* Mobile */
@media (max-width: 480px) {
  /* Single column, larger touch targets */
}
```

## ⚡ Performance

### Optimizations
- Context API (single provider)
- Custom CSS (no framework overhead)
- Vite fast refresh
- Code splitting via React Router
- Minimal re-renders

### Bundle Size
- React + TypeScript: ~140 KB
- React Router: ~30 KB
- Custom code: ~50 KB
- **Total: ~220 KB** (minified + gzipped)

## 🧪 Testing

### Manual Testing Checklist
- [ ] Login with credentials
- [ ] Register new user
- [ ] View balance with PIN
- [ ] Hide balance
- [ ] Send money to another user
- [ ] Add money to wallet
- [ ] Recharge mobile
- [ ] Pay utility bill
- [ ] View transaction history
- [ ] Filter transactions
- [ ] View transaction details
- [ ] Update profile
- [ ] Logout

## 📚 TypeScript Types

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  balance: number;
  upiId: string;
}

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  recipient?: string;
  sender?: string;
  description: string;
  date: string;
  status: 'success' | 'pending' | 'failed';
  category?: string;
}
```

## 🔧 Configuration

### Vite Config
```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174
  }
});
```

### TypeScript Config
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "jsx": "react-jsx",
    "strict": true
  }
}
```

## 🚀 Deployment

### Build
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect GitHub repo
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Update API_BASE_URL to production backend

## 📝 Common Issues

### API_BASE_URL
If backend runs on different port:
```typescript
// src/services/api.ts
const API_BASE_URL = 'http://localhost:YOUR_PORT/api';
```

### CORS Errors
Ensure backend has CORS enabled for frontend URL

### Token Expired
Automatic redirect to login page with localStorage cleared

---

**For complete documentation, see main README in project root**

**Version:** 2.0.0  
**Last Updated:** November 26, 2025


## Features

✅ **Authentication**
- Login & Registration
- Session management with localStorage

✅ **Wallet Management**
- View wallet balance
- Add money to wallet
- Transaction history

✅ **Payment Features**
- Send money to contacts
- Request money
- Mobile recharge
- Bill payments (Electricity, Water, Gas, etc.)

✅ **User Interface**
- Modern, responsive design
- PhonePe-inspired purple theme
- Smooth animations and transitions
- Mobile-first approach

✅ **Mock APIs**
- Complete mock backend
- Simulated delays for realistic experience
- Transaction management
- Contact management

## Tech Stack

- **React 18** with TypeScript
- **Vite** for blazing fast development
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Context API** for state management

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd phonepe-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

## Demo Credentials

Use these credentials to login:

- **Phone Number**: +91 9876543210
- **UPI PIN**: 1234

## Project Structure

```
phonepe-clone/
├── src/
│   ├── components/         # Reusable components
│   │   └── PrivateRoute.tsx
│   ├── context/           # React Context for state management
│   │   └── AuthContext.tsx
│   ├── pages/             # Page components
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Home.tsx
│   │   ├── SendMoney.tsx
│   │   ├── RequestMoney.tsx
│   │   ├── Recharge.tsx
│   │   ├── PayBills.tsx
│   │   ├── AddMoney.tsx
│   │   ├── Contacts.tsx
│   │   ├── Transactions.tsx
│   │   ├── TransactionDetail.tsx
│   │   ├── PaymentSuccess.tsx
│   │   └── Profile.tsx
│   ├── services/          # Mock API services
│   │   └── mockAPI.ts
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   ├── App.tsx            # Main app component with routing
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Breakdown

### Authentication
- Login with phone number and PIN
- Registration for new users
- Persistent sessions using localStorage
- Private routes protection

### Home Dashboard
- Wallet balance display
- Quick service shortcuts
- Recent transactions list
- User profile access

### Send Money
- Send money to phone/UPI ID
- Quick amount selection
- UPI PIN verification
- Transaction confirmation

### Request Money
- Request money from contacts
- Add description for requests
- Instant notification simulation

### Mobile Recharge
- Enter mobile number
- Choose from popular plans
- Quick recharge options
- PIN verification

### Bill Payments
- Multiple bill types (Electricity, Water, Gas, Mobile, DTH, Broadband)
- Provider and account selection
- Secure PIN verification
- Payment confirmation

### Transaction History
- View all transactions
- Grouped by date
- Detailed transaction view
- Success/Failed status indicators

### Profile Management
- View user details
- Wallet balance
- Settings access
- Logout functionality

## Mock API Details

All APIs are simulated with realistic delays:

- **authAPI**: Login and registration
- **paymentAPI**: Send money, recharge, pay bills
- **userAPI**: Profile management, add money
- **transactionAPI**: Transaction history
- **contactAPI**: Contact management and search

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      'phonepe-purple': '#5f259f',
      'phonepe-purple-dark': '#3d1869',
      'phonepe-purple-light': '#7834b8',
    },
  },
}
```

### Mock Data
Edit `src/services/mockAPI.ts` to customize:
- User data
- Transaction history
- Contacts
- API responses

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is created for educational purposes.

## Note

This is a demo application with mocked APIs. No actual financial transactions are processed.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# PhonePe-Clone-WebApp
