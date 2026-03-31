interface BalanceDisplayProps {
  balance: string | null
}

export default function BalanceDisplay({ balance }: BalanceDisplayProps) {
  return (
    <div className="p-6 bg-gray-800 rounded-xl text-center">
      <p className="text-sm text-gray-400 mb-1">Your XLM Balance</p>
      <p className="text-4xl font-bold text-white">
        {balance ? Number(balance).toFixed(2) : '0.00'}
        <span className="text-lg text-gray-400 ml-2">XLM</span>
      </p>
    </div>
  )
}
