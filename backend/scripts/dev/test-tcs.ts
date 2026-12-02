// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
﻿import { resolveSymbolInsightContext, findStockBySymbol } from './src/analysis/stock_scanner'; (async () => { const s = await findStockBySymbol('TCS'); const c = await resolveSymbolInsightContext(s, [], true); console.log('Length:', c?.candles?.length, 'Snapshot:', !!c?.snapshot); process.exit(0); })();
