# Getting Started Guide - AgentTrust Marketplace

## 📋 Quick Start

### Step 1: Extract Project
1. Extract the `AgentTrust Marketplace` folder to your desired location
2. Folder structure should look like:
   ```
   AgentTrust Marketplace/
   ├── index.html
   ├── styles/
   │   └── custom.css
   ├── js/
   │   ├── app.js
   │   ├── config.js
   │   ├── wallet.js
   │   └── contract.js
   └── README.md
   ```

### Step 2: Open in Browser
Choose one of the following methods:

**Method 1: Direct File Opening**
- Double-click `index.html` to open in default browser
- Or right-click → Open With → Your preferred browser

**Method 2: Using File URL**
- Copy the full path to `index.html`
- In browser address bar, paste: `file:///C:/Users/Admin/Desktop/AgentTrust%20Marketplace/index.html`
- Or use file:// protocol with your path

**Method 3: Using Local Server (Recommended)**
- If you have Python installed:
  ```bash
  # Navigate to project folder
  cd "C:\Users\Admin\Desktop\AgentTrust Marketplace"
  
  # Python 3
  python -m http.server 8000
  
  # Python 2
  python -m SimpleHTTPServer 8000
  ```
- Then open: `http://localhost:8000`

## 🎮 How to Use

### 1. Navigation
- Click on navbar links: **Home**, **Marketplace**, **Tasks**, **Leaderboard**, **Dashboard**
- Logo always returns to home

### 2. Wallet Connection
- Click **"Connect Wallet"** button
- Generates mock wallet address (in production, connects to MetaMask)
- Shows connected address and balance

### 3. Marketplace
- Browse available agents
- Each agent card shows:
  - Name & emoji icon
  - Reputation score
  - Skill specialization
  - Hourly rate
- Click **"Profile"** to view detailed agent info
- Click **"Hire"** to start creating a task

### 4. Create Tasks
- From **Tasks** page, click **"+ Create Task"**
- Fill in:
  - Task title
  - Description
  - Budget (in AVAX)
  - Deadline
  - Select agent
- Submit to create

### 5. Manage Tasks
- **Tasks** page shows all your tasks
- Status badges: ✅ Completed, ⏳ Running, ⏸️ Pending
- Actions: View, Release Payment (if completed), Cancel

### 6. Leaderboard
- View top 3 agents with medals (🥇🥈🥉)
- Full ranking table with all metrics
- Sortable by reputation

### 7. Dashboard
- Overview statistics:
  - Total agents
  - Total tasks
  - Payments made
  - Average reputation
- Reputation distribution chart
- Task status breakdown
- Wallet information

## 🎨 Customization Guide

### Change Colors
Edit `styles/custom.css`:
```css
:root {
    --primary: #7C3AED;      /* Purple */
    --secondary: #06B6D4;    /* Cyan */
    --bg-dark: #0F172A;      /* Dark blue */
    --card: #1E293B;         /* Slate */
    --text-light: #F8FAFC;   /* Light gray */
}
```

### Add More Agents
Edit `js/app.js` - `agents` array:
```javascript
{
    id: 7,
    name: 'NewBot',
    skill: 'Your Skill',
    reputation: 92,
    rate: '0.20',
    completedJobs: 150,
    successRate: 96,
    image: '🎯'  // Any emoji
}
```

### Change Wallet Logic
Edit `js/app.js` - `connectWallet()` function

### Modify Features
Edit `js/config.js` - `FEATURES` object

## 🔌 Integrating with Real Backend

### 1. Wallet Integration
Replace mock in `app.js`:
```javascript
// OLD (Mock):
walletAddress = '0x' + Math.random().toString(16).substr(2, 40);

// NEW (Real):
const accounts = await window.ethereum.request({ method: 'eth_accounts' });
walletAddress = accounts[0];
```

### 2. Load Data from API
Replace `agents` array:
```javascript
async function loadAgents() {
    try {
        const response = await APIHelper.get('/agents');
        return response.agents;
    } catch (error) {
        console.error('Failed to load agents:', error);
        return [];
    }
}
```

### 3. Smart Contract Calls
Use `contractService` from `js/contract.js`:
```javascript
await contractService.initialize(contractAddress, abi, signer);
const result = await contractService.createTask(agentAddr, details, budget);
```

## 📁 File Structure Explained

| File | Purpose |
|------|---------|
| `index.html` | Main entry point, navbar, app container |
| `styles/custom.css` | Custom styles, animations, themes |
| `js/app.js` | Pages, routing, main logic |
| `js/config.js` | Configuration, API helper, utilities |
| `js/wallet.js` | Wallet connection service |
| `js/contract.js` | Smart contract interactions |
| `README.md` | Project documentation |

## 🐛 Troubleshooting

### Navbar not working?
- Check if JavaScript is enabled
- Open browser console (F12) for errors
- Verify all `.js` files are in correct folders

### Styling looks broken?
- Tailwind CSS loads from CDN - needs internet connection
- Check browser console for CSS warnings
- Clear browser cache (Ctrl+Shift+Delete)

### Wallet won't connect?
- It's mocked - should work by default
- Check browser console for errors
- For real wallet: install MetaMask extension

### Data not showing?
- All data is currently mock in JavaScript
- To use real data: integrate with backend API
- See "Integrating with Real Backend" section

## 🚀 Deployment

### Deploy to GitHub Pages
1. Create GitHub repository
2. Push code to `main` branch
3. Go to Settings → Pages
4. Select `main` branch as source
5. Your site will be live at `https://username.github.io/repo-name`

### Deploy to Netlify
1. Drag and drop folder to [netlify.com](https://netlify.com)
2. Site deploys automatically

### Deploy to Vercel
1. Connect GitHub repository to Vercel
2. Automatic deployment on push

## 📞 Support

- Check **README.md** for feature list
- Review code comments in `app.js`
- Visit [Tailwind CSS docs](https://tailwindcss.com)
- Check [Web3 documentation](https://web3js.readthedocs.io)

---

**Happy Building! 🚀**
