import { useState } from 'react'
import Header from './components/Header'
import BalanceDisplay from './components/BalanceDisplay'
import SendPaymentForm from './components/SendPaymentForm'
import TransactionResult from './components/TransactionResult'
import { useWallet } from './hooks/useWallet'
import { sendPayment } from './lib/stellar'

interface TransactionStatus {
  hash: string | null
  success: boolean
  error: string | null
}

function App() {
  const wallet = useWallet()
  const [txStatus, setTxStatus] = useState<TransactionStatus | null>(null)
  const [isSending, setIsSending] = useState(false)

  const handleSend = async (destination: string, amount: string) => {
    if (!wallet.address) return

    setIsSending(true)
    setTxStatus(null)

    try {
      const hash = await sendPayment(
        wallet.address,
        destination,
        amount,
        wallet.signTransaction,
      )
      setTxStatus({ hash, success: true, error: null })
      await wallet.refreshBalance()
    } catch (err) {
      setTxStatus({
        hash: null,
        success: false,
        error: err instanceof Error ? err.message : 'Transaction failed',
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header
        address={wallet.address}
        isConnected={wallet.isConnected}
        isLoading={wallet.isLoading}
        onConnect={wallet.connect}
        onDisconnect={wallet.disconnect}
      />
      <main className="max-w-lg mx-auto p-6">
        {wallet.error && (
          <div className="p-4 mb-4 bg-red-900/50 border border-red-700 rounded-lg text-red-200">
            {wallet.error}
          </div>
        )}
        {wallet.isConnected ? (
          <div className="space-y-6">
            <BalanceDisplay balance={wallet.balance} />
            <SendPaymentForm onSend={handleSend} isLoading={isSending} />
            {txStatus && (
              <TransactionResult
                hash={txStatus.hash}
                success={txStatus.success}
                error={txStatus.error}
                onDismiss={() => setTxStatus(null)}
              />
            )}
          </div>
        ) : (
          <p className="text-center text-gray-400">
            Connect your Freighter wallet to get started
          </p>
        )}
      </main>
      <footer className="text-center p-4 text-gray-600 text-sm">
        Built on Stellar Testnet
      </footer>
    </div>
  )
}

export default App
