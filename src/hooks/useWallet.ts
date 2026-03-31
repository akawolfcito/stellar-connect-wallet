import { useState, useCallback } from 'react'
import {
  isConnected as freighterIsConnected,
  requestAccess,
  signTransaction as freighterSignTransaction,
} from '@stellar/freighter-api'
import { getBalance } from '../lib/stellar'

interface WalletState {
  address: string | null
  balance: string | null
  isConnected: boolean
  isLoading: boolean
  error: string | null
}

const initialState: WalletState = {
  address: null,
  balance: null,
  isConnected: false,
  isLoading: false,
  error: null,
}

export function useWallet() {
  const [state, setState] = useState<WalletState>(initialState)

  const connect = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, error: null }))

    try {
      const { isConnected: installed } = await freighterIsConnected()
      if (!installed) {
        setState((s) => ({
          ...s,
          isLoading: false,
          error: 'Freighter extension not found. Please install it.',
        }))
        return
      }

      const { address, error } = await requestAccess()
      if (error) {
        setState((s) => ({ ...s, isLoading: false, error: error.message }))
        return
      }

      const balance = await getBalance(address)

      setState({
        address,
        balance,
        isConnected: true,
        isLoading: false,
        error: null,
      })
    } catch (err) {
      setState((s) => ({
        ...s,
        isLoading: false,
        error: err instanceof Error ? err.message : 'Failed to connect wallet',
      }))
    }
  }, [])

  const disconnect = useCallback(() => {
    setState(initialState)
  }, [])

  const refreshBalance = useCallback(async () => {
    if (!state.address) return
    try {
      const balance = await getBalance(state.address)
      setState((s) => ({ ...s, balance }))
    } catch (_err) {
      // silently fail, keep current balance
    }
  }, [state.address])

  const signTransaction = useCallback(
    async (xdr: string): Promise<string> => {
      if (!state.address) throw new Error('Wallet not connected')
      const result = await freighterSignTransaction(xdr, {
        networkPassphrase: 'Test SDF Network ; September 2015',
        address: state.address,
      })
      if (result.error) throw new Error(result.error.message)
      return result.signedTxXdr
    },
    [state.address],
  )

  return {
    ...state,
    connect,
    disconnect,
    refreshBalance,
    signTransaction,
  }
}
