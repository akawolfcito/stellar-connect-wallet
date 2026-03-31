import { useState, type FormEvent } from 'react'

interface SendPaymentFormProps {
  onSend: (destination: string, amount: string) => Promise<void>
  isLoading: boolean
}

export default function SendPaymentForm({ onSend, isLoading }: SendPaymentFormProps) {
  const [destination, setDestination] = useState('')
  const [amount, setAmount] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await onSend(destination, amount)
    setDestination('')
    setAmount('')
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-gray-800 rounded-xl space-y-4">
      <h2 className="text-lg font-semibold text-white">Send XLM</h2>
      <div>
        <label htmlFor="destination" className="block text-sm text-gray-400 mb-1">
          Destination Address
        </label>
        <input
          id="destination"
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="G..."
          required
          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
      </div>
      <div>
        <label htmlFor="amount" className="block text-sm text-gray-400 mb-1">
          Amount (XLM)
        </label>
        <input
          id="amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          min="0.0000001"
          step="any"
          required
          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading || !destination || !amount}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
      >
        {isLoading ? 'Sending...' : 'Send Payment'}
      </button>
    </form>
  )
}
