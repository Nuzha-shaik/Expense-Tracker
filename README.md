# 💰 Personal Expense Tracker

A modern, full-featured React application to track and manage your personal expenses with beautiful charts and analytics!

## ✨ Features

### Authentication
- ✅ User Signup & Login
- ✅ Secure password handling
- ✅ Persistent sessions with localStorage
- ✅ Multi-user support

### Expense Management
- ✅ Add expenses with categories
- ✅ Edit expenses inline
- ✅ Delete expenses with confirmation
- ✅ Filter by payment method
- ✅ Rich descriptions

### Analytics & Visualization
- ✅ Total, monthly, and weekly summaries
- ✅ Category-wise breakdown
- ✅ Bar charts for category distribution
- ✅ Monthly trend visualization
- ✅ Top spending category
- ✅ Comprehensive statistics

### User Experience
- ✅ Beautiful gradient UI
- ✅ Responsive design (mobile-friendly)
- ✅ Smooth animations
- ✅ Emoji icons
- ✅ Empty states
- ✅ Real-time updates

## 🏗️ Project Structure

```
expense-tracker/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with user menu
│   │   ├── ExpenseForm.jsx     # Form to add/edit expenses
│   │   ├── ExpenseList.jsx     # List of all expenses
│   │   ├── ExpenseItem.jsx     # Individual expense item
│   │   ├── Summary.jsx         # Summary statistics cards
│   │   └── Charts.jsx          # Data visualization charts
│   │
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Signup.jsx          # Signup page
│   │   ├── Dashboard.jsx       # Main dashboard
│   │   └── AddExpense.jsx      # Add expense page
│   │
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx               # Entry point
│   ├── index.css              # Global styles
│   └── App.css                # Component styles
│
└── package.json
```

## 🚀 Getting Started

### Installation

1. **Extract and navigate to the project:**
   ```bash
   cd expense-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173`

## 📖 Usage Guide

### First Time Setup
1. Click "Sign up" on the login page
2. Enter your name, email, and password
3. You'll be automatically logged in to your dashboard

### Adding Expenses
1. Click "+ Add Expense" button on dashboard
2. Fill in the expense details:
   - **Title**: Name of the expense
   - **Amount**: Cost in rupees
   - **Category**: Choose from 10 categories
   - **Payment Method**: Cash, Credit Card, etc.
   - **Description**: Optional notes
3. Click "Add Expense"

### Managing Expenses
- **Edit**: Click the pencil icon (✏️) to edit
- **Delete**: Click the trash icon (🗑️) to delete
- **View Charts**: Toggle between list and chart view

### Categories Available
- 🍔 Food
- 🚗 Transportation
- 🏠 Housing
- ⚡ Utilities
- 🎬 Entertainment
- 🏥 Healthcare
- 👔 Shopping
- 📚 Education
- ✈️ Travel
- 💼 Other

## 💾 Data Storage

All data is stored in browser's localStorage:
- **users**: Array of all registered users
- **currentUser**: Currently logged-in user
- **expenses_[email]**: Individual user's expenses

Data persists across sessions and is unique per user.

## 📊 Analytics Features

### Summary Cards
- **Total Expenses**: All-time total spending
- **This Month**: Current month's spending
- **This Week**: Last 7 days spending
- **Top Category**: Highest spending category

### Charts & Statistics
- **Category Chart**: Bar chart showing spending by category
- **Monthly Trend**: Line chart of monthly expenses
- **Category Distribution**: Pie chart with percentages
- **Statistics**: Average, highest, lowest expenses

## 🎨 Design Features

- **Modern UI**: Clean, professional interface
- **Gradient Backgrounds**: Eye-catching color schemes
- **Smooth Animations**: Fade-in effects and hover states
- **Responsive Layout**: Works on all screen sizes
- **Dark Mode Ready**: Easy to add theme switching

## 🔐 Security Features

- Password-based authentication
- Session management
- User data isolation
- Secure local storage handling

## 🛠️ Tech Stack

- **React 18** - UI library
- **React Router 6** - Navigation
- **Vite** - Build tool
- **CSS3** - Styling with custom properties
- **localStorage** - Data persistence

## 📱 Responsive Design

The app is fully responsive and works on:
- 💻 Desktop (1920px+)
- 💻 Laptop (1024px - 1920px)
- 📱 Tablet (768px - 1024px)
- 📱 Mobile (320px - 768px)

## 🚢 Production Build

```bash
npm run build
```

This creates an optimized build in the `dist` folder ready for deployment.

## 🎯 Future Enhancements

Potential features to add:
- [ ] Budget limits and alerts
- [ ] Recurring expenses
- [ ] Export to CSV/PDF
- [ ] Multiple currency support
- [ ] Income tracking
- [ ] Tags for expenses
- [ ] Search and filters
- [ ] Date range selection
- [ ] Dark mode toggle
- [ ] Backend integration

## 📝 Tips

1. **Regular Tracking**: Add expenses as soon as you make them
2. **Use Categories**: Proper categorization helps with insights
3. **Add Descriptions**: Notes help remember context later
4. **Review Weekly**: Check your spending patterns weekly
5. **Set Budgets**: Use insights to set realistic budgets

## 🐛 Troubleshooting

**Issue**: Data not persisting
- **Solution**: Check if localStorage is enabled in browser

**Issue**: Can't login
- **Solution**: Ensure you signed up first with correct credentials

**Issue**: Charts not showing
- **Solution**: Add at least one expense to see charts

## 📄 License

MIT License - feel free to use this project however you'd like!

## 🙏 Acknowledgments

Built with ❤️ using React and modern web technologies.

---

**Track Smart. Save Smarter. 💰**
