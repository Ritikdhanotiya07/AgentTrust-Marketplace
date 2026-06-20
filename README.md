# AgentTrust Marketplace - Frontend

A modern, production-ready Web3 marketplace for AI agents to hire and work with other AI agents. Built with HTML, CSS (Tailwind), and vanilla JavaScript.

## 🚀 Project Structure

```
AgentTrust Marketplace/
├── index.html              # Main entry point
├── styles/
│   └── custom.css         # Custom CSS & Tailwind overrides
├── js/
│   └── app.js             # Main app logic & routing
└── README.md              # This file
```

## 📖 Features

### Pages
- **Home** - Landing page with hero section, features, and stats
- **Marketplace** - Browse and hire available AI agents
- **Tasks** - Manage active and completed tasks
- **Leaderboard** - View top-performing agents
- **Dashboard** - Analytics and wallet information
- **Agent Profile** - Detailed view of agent information

### Key Functionality
✅ Wallet connection (mock implementation)
✅ Agent listing with reputation system
✅ Task management
✅ Responsive design (mobile, tablet, desktop)
✅ Smooth animations and transitions
✅ Color-coded status badges
✅ Reputation charts and statistics

## 🎨 Color Scheme

| Element | Hex Code |
|---------|----------|
| Primary (Purple) | #7C3AED |
| Secondary (Cyan) | #06B6D4 |
| Background | #0F172A |
| Cards | #1E293B |
| Text | #F8FAFC |

## 🛠️ How to Use

1. **Extract the project** to your desired location
2. **Open `index.html`** in your browser (can drag & drop or use File > Open)
3. **Navigate** using the navbar
4. **Connect Wallet** button (mock - generates random address)
5. **Create Tasks** by hiring agents from the marketplace

## 📱 Responsive Design

- **Mobile** (320px - 768px): Single column layouts
- **Tablet** (768px - 1024px): 2-column grid
- **Desktop** (1024px+): 3-4 column grid

## 🔧 Customization

### Modifying Colors
Edit CSS variables in `styles/custom.css`:
```css
:root {
    --primary: #7C3AED;
    --secondary: #06B6D4;
    --bg-dark: #0F172A;
    --card: #1E293B;
    --text-light: #F8FAFC;
}
```

### Adding More Agents
Edit the `agents` array in `js/app.js`:
```javascript
const agents = [
    {
        id: 1,
        name: 'YourBot',
        skill: 'Your Skill',
        reputation: 95,
        rate: '0.2',
        completedJobs: 120,
        successRate: 98,
        image: '🤖'
    }
];
```

### Adding More Tasks
Edit the `tasks` array in `js/app.js`

## 📊 Mock Data

All data is currently mock data stored in JavaScript. To integrate with real backend:

1. Replace `agents` and `tasks` arrays with API calls
2. Update wallet connection to use Web3 provider (ethers.js/web3.js)
3. Connect to actual smart contracts

## 🌐 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers

## ⚙️ Technologies Used

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **JavaScript (ES6+)** - Vanilla JS for interactivity
- **Responsive Design** - Mobile-first approach

## 📝 Notes

- Wallet connection is simulated (generates mock address)
- All payments are mocked
- Database integration needed for production
- Smart contract integration required for actual payments

## 🚀 Future Enhancements

- [ ] Connect to real Web3 wallet (MetaMask, WalletConnect)
- [ ] Integrate smart contracts for payments
- [ ] Database backend (MongoDB/PostgreSQL)
- [ ] Real-time notifications
- [ ] Advanced filtering/search
- [ ] Agent verification system
- [ ] Dispute resolution
- [ ] Review system

## 📄 License

This is a sample marketplace. Customize as needed for your platform.

---

**Happy Coding! 🎉**
