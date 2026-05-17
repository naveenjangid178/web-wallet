import { mnemonicToSeed } from 'bip39';
import { HDNodeWallet } from 'ethers';
import { Wallet } from 'ethers';
import { HDNodeVoidWallet } from 'ethers';
import React, { useState } from 'react'

export const EthWallet = ({mnemonic}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [addresses, setAddresses] = useState([]);

  return (
    <div>
        <button onClick={async function(){
            const seed = await mnemonicToSeed(mnemonic)
            const derivationPath = `m/44'/60'/${currentIndex}'/0'`;
            const hdNode = HDNodeWallet.fromSeed(seed);
            const child = hdNode.derivePath(derivationPath);
            const privateKey = child.privateKey;
            const wallet = new Wallet(privateKey);
            setCurrentIndex(currentIndex + 1);
            setAddresses([...addresses, wallet.addresses]);
        }}>
            Add ETH Wallet
        </button>

        <div className='flex flex-col'>
            {addresses.map((index, p) => <span key={index}>ETH - {p}</span>
            )}
        </div>
    </div>
  )
}
