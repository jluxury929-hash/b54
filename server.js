/**
 * ===============================================================================
 * APEX PREDATOR v204.8 (FIXED JS-UNIFIED) - REINFORCED AI
 * ===============================================================================
 */

// Ensure BigInts don't crash the logs
BigInt.prototype.toJSON = function() { return this.toString(); };

const { ethers } = require('ethers');
// ... (imports remain same)

class ApexOmniGovernor {
    constructor() {
        this.wallets = {};
        this.providers = {};
        this.localBalances = {}; // Local RAM cache for balances

        for (const [name, config] of Object.entries(NETWORKS)) {
            try {
                // Correct Ethers v6 Static Initialization
                const provider = new ethers.JsonRpcProvider(config.rpc, config.chainId, {
                    staticNetwork: true
                });
                this.providers[name] = provider;
                this.wallets[name] = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
                this.localBalances[name] = { val: 0n, lastUpdate: 0 };
            } catch (e) { console.error(`[${name}] Init Fail: ${e.message}`.red); }
        }
    }

    async getSafeBalance(net) {
        const now = Date.now();
        const cache = this.localBalances[net];
        // Only call RPC if cache is older than 20 seconds
        if (now - cache.lastUpdate > 20000) {
            cache.val = await this.providers[net].getBalance(this.wallets[net].address);
            cache.lastUpdate = now;
        }
        return cache.val;
    }

    async strike(networkName, token, source = "WEB_AI") {
        const balance = await this.getSafeBalance(networkName);
        // ... (math and execution logic using the cached balance)
        
        try {
            const txData = await contract.executeComplexPath.populateTransaction(
                ["ETH", "USDC", "ETH"], 
                m.loan, 
                { value: m.premium, gasLimit: 2000000 }
            );
            // Flashbots sim or direct broadcast...
        } catch (e) {
            // Error handling that won't crash on BigInt serialization
            console.log(`[${networkName}] Strike Aborted: ${e.message}`);
        }
    }
}
