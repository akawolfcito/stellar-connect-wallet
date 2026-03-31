import React, { useState } from 'react'
import { checkConnection, retrievePublickey, getBalance } from './Freighter'

const Header = () => {
  const [publickey, setPublickey] = useState('')
  const [balance, setBalance] = useState('0')
  const connectwallet = async () => {
    try {
      const allowed = await checkConnection()
      if (!allowed) return alert('Permission denied')
      const key = await retrievePublickey()
      const bal = await getBalance()

      setPublickey(key)
      setBalance(Number(bal).toFixed(2))
      setConnected(true)
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div>
      <div>Stellar dApp</div>
      <div>
        {publicKey && (
          <>
            <div>{`${publickey.slice(0, 4)}...${publicKey.slice(-4)}`}</div>
            <div>Balance: {balance} XLM</div>
          </>
        )}
      </div>
      <div>
        <button onCLick={connectWallet} disabled={connected}>
          {connected ? 'Connected' : 'Connect Wallet'}
        </button>
      </div>
    </div>
  )
}
