import Header from './components/Header'
import BalanceDisplay from './components/BalanceDisplay'
import SendPaymentForm from './components/SendPaymentForm'
import { useWallet } from './hooks/useWallet'

function App() {
  const wallet = useWallet()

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
            <SendPaymentForm
              onSend={async () => {}}
              isLoading={false}
            />
          </div>
        ) : (
          <p className="text-center text-gray-400">
            Connect your Freighter wallet to get started
          </p>
        )}
      </main>
    </div>
  )
}

export default App
