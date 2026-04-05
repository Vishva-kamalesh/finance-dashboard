# FinFlow – Finance Dashboard UI

Built as part of the Frontend Developer Internship Assignment for **Zorvyn**.

**Developer:** Vishva Kamalesh.S  
**Email:** vishvakamalesh.svk@gmail.com

## 🚀 Overview
FinFlow is a clean, interactive, and responsive finance dashboard designed to help users track their spending patterns and manage financial data. It features a role-based UI simulation, real-time data filtering, and high-quality visualizations.

## ✨ Key Features

### 1. Dashboard & Analytics
- **Summary Cards**: Quick view of Total Balance, Income, and Expenses with monthly trends.
- **Trend Analysis**: Interactive Area Chart (Recharts) visualizing income vs. expenses over time.
- **Spending Breakdown**: Pie Chart categorization of expenses to identify spending habits.

### 2. Transaction Management
- **Full CRUD**: Admins can add, edit, and delete transactions.
- **Global Search**: Filter transactions by description or category.
- **Advanced Sorting**: Sort by date or amount (ascending/descending).
- **Categorization**: Transactions are automatically color-coded by category.

### 3. Role-Based Access (Simulated)
- **Viewer Role**: Read-only access to charts and transaction history.
- **Admin Role**: Full control over data modification (Adding/Editing/Deleting).
- *Switch roles anytime via the sidebar footer.*

### 4. Financial Insights
- **Savings Rate Tracker**: Automatically calculates your financial health.
- **Highest Spender**: Identifies which category is consuming the most budget.

### 5. Premium UI/UX
- **Dark & Light Mode**: Seamless transition between themes.
- **Fully Responsive**: Optimized for Mobile, Tablet, and Desktop.
- **Data Persistence**: Uses `localStorage` to save your data and preferences locally.

## 🛠️ Tech Stack
- **Framework**: React 18 (Vite)
- **State Management**: Context API + useReducer
- **Styling**: Vanilla CSS (Custom Design System)
- **Charts**: Recharts
- **Icons**: Lucide-React

## 📦 Getting Started

### Prerequisites
- Node.js (v16+)
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone [repository-url]
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## 📝 Approach & Assumptions
- **State Management**: Chose Context API over Redux/Zustand for this scope to keep the bundle size small while maintaining a clean "Single Source of Truth."
- **Design System**: Built a custom CSS variable-based system to handle dark/light mode and consistent spacing without external UI libraries, demonstrating raw CSS skills.
- **Mock Data**: Pre-loaded the app with various transactions to showcase the filtering and chart behaviors immediately on first load.
