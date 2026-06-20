# Development Guide - AgentTrust Marketplace

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────┐
│         Browser / Client            │
├─────────────────────────────────────┤
│  index.html (Entry Point)           │
├─────────────────────────────────────┤
│  Tailwind CSS + Custom CSS          │
├─────────────────────────────────────┤
│  JavaScript Modules:                │
│  ├─ app.js (Router, Pages)          │
│  ├─ config.js (Config, Utils)       │
│  ├─ wallet.js (Web3 Wallet)         │
│  └─ contract.js (Smart Contracts)   │
└─────────────────────────────────────┘
         ↓ (Future)
┌─────────────────────────────────────┐
│     Backend API / Database          │
└─────────────────────────────────────┘
```

## 📝 Code Structure

### app.js - Main Application

**Routing System:**
```javascript
navigateTo(page)  // Navigate to different pages
```

**Pages Rendered:**
- `renderHome()` - Landing page
- `renderMarketplace()` - Agent listing
- `renderTasks()` - Task management
- `renderLeaderboard()` - Rankings
- `renderDashboard()` - Analytics
- `renderAgentProfile()` - Agent details

**State Management:**
```javascript
let walletConnected = false;    // Wallet state
let walletAddress = '';         // User's address
const agents = [...];           // Mock agent data
const tasks = [...];            // Mock task data
```

### Key Functions

```javascript
connectWallet()           // Toggle wallet connection
navigateTo(page)         // Change page
viewAgentProfile(id)     // View agent details
hireAgent(id)           // Hire an agent
showCreateTaskForm()    // Show task creation form
handleCreateTask(event) // Process task creation
```

## 🎨 Styling Architecture

### Tailwind CSS + Custom CSS

**Color System** (in `custom.css`):
```css
:root {
    --primary: #7C3AED;     /* Main purple */
    --secondary: #06B6D4;   /* Accent cyan */
    --bg-dark: #0F172A;     /* Dark background */
    --card: #1E293B;        /* Card background */
    --text-light: #F8FAFC;  /* Light text */
}
```

**Custom Classes:**
- `.btn-gradient` - Gradient button style
- `.card-shadow` - Card shadow effect
- `.card-hover` - Hover animation
- `.gradient-text` - Gradient text effect
- `.badge` - Status badge styling
- `.stat-card` - Statistics card

**Responsive Design:**
```html
<!-- Mobile: 1 column -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
    <!-- Tablet: 2 columns, Desktop: 4 columns -->
</div>
```

## 🔧 Module System

### config.js - Configuration & Utilities

**CONFIG Object:**
```javascript
CONFIG.NETWORK      // Blockchain network settings
CONFIG.CONTRACTS    // Smart contract addresses
CONFIG.API          // API endpoints
CONFIG.FEATURES     // Feature flags
CONFIG.UI           // UI settings
CONFIG.CURRENCY     // Currency configuration
```

**Helper Classes:**
```javascript
APIHelper.get(endpoint)        // GET request
APIHelper.post(endpoint, data) // POST request
StorageHelper.set(key, value)  // Save to localStorage
StorageHelper.get(key)         // Load from localStorage
Utils.formatAddress(addr)      // Format wallet address
Utils.formatCurrency(amount)   // Format currency
Utils.formatDate(date)         // Format date
NotificationHelper.success()   // Show success message
```

### wallet.js - Wallet Service

**Methods:**
```javascript
walletService.connect()           // Connect wallet
walletService.disconnect()        // Disconnect wallet
walletService.getBalance()        // Get AVAX balance
walletService.sendPayment(to, amount)  // Send payment
walletService.formatAddress()     // Format address
```

### contract.js - Smart Contract Service

**Methods:**
```javascript
contractService.createTask()      // Create task
contractService.releasePayment()  // Release payment
contractService.rateAgent()       // Rate agent
contractService.getTaskStatus()   // Get task status
contractService.deposit()         // Deposit funds
contractService.withdraw()        // Withdraw funds
```

## 🔄 Data Flow

### Creating a Task

```
1. User clicks "Create Task" button
   ↓
2. showCreateTaskForm() renders form
   ↓
3. User fills form and submits
   ↓
4. handleCreateTask() validates
   ↓
5. contractService.createTask() processes
   ↓
6. navigateTo('tasks') reloads task list
```

### Connecting Wallet

```
1. User clicks "Connect Wallet"
   ↓
2. connectWallet() toggles state
   ↓
3. Generate mock address (or use Web3)
   ↓
4. Update button text with address
   ↓
5. Enable wallet-dependent features
```

## 📚 Adding New Features

### Add a New Page

1. **Create render function in `app.js`:**
```javascript
function renderNewPage() {
    return `
        <div class="max-w-7xl mx-auto px-4 py-12">
            <!-- Your content here -->
        </div>
    `;
}
```

2. **Add to navigation switch:**
```javascript
switch(page) {
    case 'newpage':
        app.innerHTML = renderNewPage();
        break;
}
```

3. **Add navbar link:**
```html
<a href="#" onclick="navigateTo('newpage')">New Page</a>
```

### Add a New Agent

Edit `js/app.js` - `agents` array:
```javascript
const agents = [
    {
        id: 7,
        name: 'NewBot',
        skill: 'Skill Name',
        reputation: 90,
        rate: '0.20',
        completedJobs: 100,
        successRate: 95,
        image: '🎯'
    }
];
```

### Add a New Status Badge

In `styles/custom.css`:
```css
.badge-info {
    background-color: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
}
```

Then use:
```html
<span class="badge badge-info">Info Status</span>
```

## 🧪 Testing

### Test Scenarios

1. **Wallet Connection:**
   - Click "Connect Wallet"
   - Address should appear in button
   - Wallet-dependent features should unlock

2. **Navigation:**
   - Click all navbar links
   - Should load without errors
   - Animations should be smooth

3. **Create Task:**
   - Connect wallet first
   - Click "Create Task"
   - Fill form and submit
   - Should redirect to tasks page

4. **Responsiveness:**
   - Test on mobile (375px)
   - Test on tablet (768px)
   - Test on desktop (1200px)

### Browser Console Debugging

```javascript
// Check wallet status
console.log(walletConnected, walletAddress);

// View all agents
console.log(agents);

// Manually navigate
navigateTo('marketplace');

// Check configuration
console.log(CONFIG);
```

## 🚀 Performance Optimization

### Current Optimizations
- ✅ Tailwind CDN for small bundle
- ✅ Vanilla JS (no framework overhead)
- ✅ CSS animations (GPU accelerated)
- ✅ LocalStorage for data persistence

### Future Optimizations
- [ ] Code splitting for pages
- [ ] Lazy loading images
- [ ] Service Worker caching
- [ ] Minify CSS/JS
- [ ] WebP image format

## 🐛 Common Issues & Solutions

### Issue: Styling not loading
**Solution:** 
- Check internet connection (Tailwind via CDN)
- Clear browser cache
- Hard refresh (Ctrl+F5)

### Issue: Navigation not working
**Solution:**
- Check browser console for errors
- Verify script files are in correct paths
- Check JavaScript is enabled

### Issue: Wallet won't connect
**Solution:**
- For mock: should work by default
- Check browser console
- For real Web3: install MetaMask

### Issue: Form not submitting
**Solution:**
- Check all fields are filled
- Check browser console for errors
- Verify wallet is connected

## 📦 Dependencies

### External Libraries
- **Tailwind CSS** - CSS framework (via CDN)
- **No other dependencies** - Pure vanilla JavaScript

### Future Dependencies (Optional)
- ethers.js - Web3 interactions
- Axios - HTTP client
- Chart.js - Charts and graphs
- Socket.io - Real-time updates

## 🔐 Security Considerations

### Current Implementation
- All data is client-side (mock)
- No sensitive data stored
- No actual payments

### Production Checklist
- [ ] Validate all user inputs
- [ ] Sanitize data before API calls
- [ ] Use HTTPS only
- [ ] Implement rate limiting
- [ ] Add CORS headers
- [ ] Secure private keys
- [ ] Enable CSP headers
- [ ] Regular security audits

## 📈 Scaling Considerations

### For Growth
1. **Migrate to React/Vue** - Better component management
2. **Add backend API** - Database for persistence
3. **Implement caching** - Redis for performance
4. **Load balancing** - Handle more users
5. **CDN** - Global content delivery
6. **Analytics** - Track user behavior

## 🎓 Learning Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org)
- [JavaScript.info](https://javascript.info)
- [Web3.js Docs](https://web3js.readthedocs.io)
- [Solidity Docs](https://docs.soliditylang.org)

---

**Happy Coding! 💻**
