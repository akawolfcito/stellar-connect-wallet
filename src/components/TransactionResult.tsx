interface TransactionResultProps {
  hash: string | null
  success: boolean
  error: string | null
  onDismiss: () => void
}

const EXPLORER_URL = 'https://stellar.expert/explorer/testnet/tx'

export default function TransactionResult({
  hash,
  success,
  error,
  onDismiss,
}: TransactionResultProps) {
  return (
    <div
      className={`p-6 rounded-xl ${
        success
          ? 'bg-green-900/50 border border-green-700'
          : 'bg-red-900/50 border border-red-700'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className={`font-semibold ${success ? 'text-green-300' : 'text-red-300'}`}>
          {success ? 'Transaction Successful' : 'Transaction Failed'}
        </h3>
        <button
          onClick={onDismiss}
          className="text-gray-400 hover:text-white text-sm"
        >
          Dismiss
        </button>
      </div>
      {success && hash && (
        <div className="space-y-2">
          <p className="text-sm text-gray-300">Transaction Hash:</p>
          <a
            href={`${EXPLORER_URL}/${hash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-400 hover:text-blue-300 font-mono break-all"
          >
            {hash}
          </a>
        </div>
      )}
      {!success && error && (
        <p className="text-sm text-red-200">{error}</p>
      )}
    </div>
  )
}
