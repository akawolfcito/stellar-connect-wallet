interface HeaderProps {
  address: string | null
  isConnected: boolean
  isLoading: boolean
  onConnect: () => void
  onDisconnect: () => void
}

function truncateAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export default function Header({
  address,
  isConnected,
  isLoading,
  onConnect,
  onDisconnect,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
      <h1 className="text-xl font-bold text-white">Stellar Pay</h1>
      <div>
        {isConnected && address ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-300 font-mono">
              {truncateAddress(address)}
            </span>
            <button
              onClick={onDisconnect}
              className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            onClick={onConnect}
            disabled={isLoading}
            className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
          >
            {isLoading ? 'Connecting...' : 'Connect Wallet'}
          </button>
        )}
      </div>
    </header>
  )
}
