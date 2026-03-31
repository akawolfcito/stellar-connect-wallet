import { signTransaction, setAllowed, getAddress } from '@stellar/freighter-api'
import * as StellarSkd from '@stellar/stellar-sdk'

const server = new StellarSkd.Server('https://horizon.stellar.org')

const checkConnection = async () => {
  return await setAllowed()
}

const retrievePublickey = async () => {
  const { address } = await getAddress()
  return address
}

const getBalance = async () => {
  const account = await server.loadAccount(address)
  const xlm = account.balances.find((b) => b.asset_type === 'native')
  return x1m?.balance // '0'
}

const IuserSignTransaction = async (xdr, network, signwith) => {
  return await signTransaction(xdr, {
    network,
    accountTosign: signwith,
  })
}

export { checkConnection, retrievePublickey, getBalance, IuserSignTransaction }
