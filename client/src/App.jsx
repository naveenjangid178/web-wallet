import { useEffect, useState } from 'react'
import { generateMnemonic } from 'bip39'
import { EthWallet } from './pages/EthWallet'
import { SolanaWallet } from './pages/SolanaWallet'

function App() {
  const [count, setCount] = useState([null])
  return (
    <>
      <div className='bg-gray-700 min-h-72'>
        <p className='p-2 rounded-full border-2' onClick={() => setCount(generateMnemonic().split(" "))}>Mnemonic creation</p>
        <div className='flex flex-col gap-2 py-4 items-center justify-center max-w-1/4 m-auto'>
          <span className='flex gap-4 justify-between w-full'>
            {count?.slice(0, 4).map((name, index) => (
              <span key={index} className='py-1 px-2 rounded-xl border'>{name} </span>
            ))}
          </span>
          <span className='flex gap-4 justify-between w-full'>
            {count?.slice(4, 8).map((name, index) => (
              <span key={index} className='py-1 px-2 rounded-xl border'>{name} </span>
            ))}
          </span>
          <span className='flex gap-4 justify-between w-full'>
            {count?.slice(8, 12).map((name, index) => (
              <span key={index} className='py-1 px-2 rounded-xl border'>{name} </span>
            ))}
          </span>
        </div>

        <EthWallet mnemonic={count.join(" ")} />
        <SolanaWallet mnemonic={count.join(" ")} />
      </div>
    </>
  )
}

export default App
