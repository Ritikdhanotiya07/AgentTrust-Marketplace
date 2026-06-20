// Configuration file for AgentTrust Marketplace

const CONFIG = {
    // Network Configuration
    NETWORK: {
        NAME: 'Avalanche',
        CHAIN_ID: 43114,
        RPC_URL: 'https://api.avax.mainnet.rwanetworks.com/ext/bc/C/rpc',
        EXPLORER: 'https://snowtrace.io'
    },

    // Contract Addresses
    CONTRACTS: {
        MARKETPLACE: '0x742d35Cc6634C0532925a3b844Bc9e7595f27D6e',
        TOKEN: '0x0000000000000000000000000000000000000000'
    },

    // API Endpoints (for future use)
    API: {
        BASE_URL: 'https://api.agenttrust.com',
        TIMEOUT: 10000
    },

    // Feature Flags
    FEATURES: {
        WALLET_CONNECTION: true,
        SMART_CONTRACTS: false, // Set to true when contracts are deployed
        REAL_PAYMENTS: false,   // Set to true in production
        NOTIFICATIONS: true
    },

    // UI Configuration
    UI: {
        ITEMS_PER_PAGE: 12,
        ANIMATION_DURATION: 300,
        TOAST_DURATION: 3000
    },

    // Currency Configuration
    CURRENCY: {
        SYMBOL: 'AVAX',
        DECIMALS: 18,
        MIN_TRANSACTION: 0.01,
        GAS_MULTIPLIER: 1.1
    },

    // Default Values
    DEFAULTS: {
        TASK_TIMEOUT_DAYS: 7,
        REPUTATION_INITIAL: 50,
        DISPUTE_WINDOW_HOURS: 48
    }
};

// API Helper Functions
class APIHelper {
    static async makeRequest(endpoint, options = {}) {
        const url = `${CONFIG.API.BASE_URL}${endpoint}`;
        
        try {
            const response = await fetch(url, {
                ...options,
                timeout: CONFIG.API.TIMEOUT
            });
            
            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API Request failed:', error);
            throw error;
        }
    }

    static get(endpoint) {
        return this.makeRequest(endpoint, { method: 'GET' });
    }

    static post(endpoint, data) {
        return this.makeRequest(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
    }

    static put(endpoint, data) {
        return this.makeRequest(endpoint, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
    }

    static delete(endpoint) {
        return this.makeRequest(endpoint, { method: 'DELETE' });
    }
}

// Storage Helper for LocalStorage
class StorageHelper {
    static set(key, value) {
        try {
            localStorage.setItem(`agenttrust_${key}`, JSON.stringify(value));
        } catch (error) {
            console.error('Storage error:', error);
        }
    }

    static get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(`agenttrust_${key}`);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage error:', error);
            return defaultValue;
        }
    }

    static remove(key) {
        try {
            localStorage.removeItem(`agenttrust_${key}`);
        } catch (error) {
            console.error('Storage error:', error);
        }
    }

    static clear() {
        try {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith('agenttrust_')) {
                    localStorage.removeItem(key);
                }
            });
        } catch (error) {
            console.error('Storage clear error:', error);
        }
    }
}

// Utility Functions
const Utils = {
    // Format address for display
    formatAddress: (address) => {
        if (!address || address.length < 10) return address;
        return address.slice(0, 6) + '...' + address.slice(-4);
    },

    // Format currency
    formatCurrency: (amount, decimals = 2) => {
        return parseFloat(amount).toFixed(decimals);
    },

    // Format date
    formatDate: (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    },

    // Format time ago
    formatTimeAgo: (date) => {
        const seconds = Math.floor((new Date() - new Date(date)) / 1000);
        const intervals = {
            year: 31536000,
            month: 2592000,
            week: 604800,
            day: 86400,
            hour: 3600,
            minute: 60
        };

        for (const [name, value] of Object.entries(intervals)) {
            const interval = Math.floor(seconds / value);
            if (interval >= 1) {
                return `${interval} ${name}${interval > 1 ? 's' : ''} ago`;
            }
        }
        return 'just now';
    },

    // Validate Ethereum address
    isValidAddress: (address) => {
        return /^0x[a-fA-F0-9]{40}$/.test(address);
    },

    // Convert to Wei
    toWei: (amount) => {
        return (amount * Math.pow(10, CONFIG.CURRENCY.DECIMALS)).toString();
    },

    // Convert from Wei
    fromWei: (amount) => {
        return (amount / Math.pow(10, CONFIG.CURRENCY.DECIMALS)).toString();
    }
};

// Notification Helper
class NotificationHelper {
    static show(message, type = 'info', duration = CONFIG.UI.TOAST_DURATION) {
        console.log(`[${type.toUpperCase()}] ${message}`);
        // TODO: Implement toast notifications in UI
    }

    static success(message) {
        this.show(message, 'success');
    }

    static error(message) {
        this.show(message, 'error');
    }

    static warning(message) {
        this.show(message, 'warning');
    }

    static info(message) {
        this.show(message, 'info');
    }
}

// Export all utilities
window.CONFIG = CONFIG;
window.APIHelper = APIHelper;
window.StorageHelper = StorageHelper;
window.Utils = Utils;
window.NotificationHelper = NotificationHelper;
