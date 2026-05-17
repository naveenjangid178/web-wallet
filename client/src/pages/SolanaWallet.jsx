import { Keypair } from '@solana/web3.js';
import { mnemonicToSeed } from 'bip39';
import { derivePath } from 'ed25519-hd-key';
import React, { useState } from 'react'
import nacl from 'tweetnacl';

export const SolanaWallet = ({mnemonic}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [publicKeys, setPublicKeys] = useState([]);

  return (
    <div>
        <button onClick={async function(){
            const seed = await mnemonicToSeed(mnemonic)
            const path = `m/44'/501'/${currentIndex}'/0'`;
            const derivedSeed = derivePath(path, seed.toString("hex")).key;
            const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
            const keyPair = Keypair.fromSecretKey(secret);
            setCurrentIndex(currentIndex + 1);
            setPublicKeys([...publicKeys, keyPair.publicKey]);
        }}>
            Add Wallet
        </button>

        <div className='flex flex-col'>
            {publicKeys.map(p => <span>{p.toBase58()}</span>)}
        </div>
    </div>
  )
}
