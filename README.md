avatarlabs-sdk-nodejs
=======
Node.js SDK for connecting to the AvatarLabs layer 1 blockchain.

Addresses use the AVTR format (for example `AVTR3faWFpAUZN38S87ghtemyaoLNzfRRSJvfX`, 38 characters; types `AVTR3` Ed25519, `AVTR4` Dilithium3, `AVTR5` hybrid; SM2 keys are not offered by the SDK). Addresses in the previous (pre-AvatarLabs) format are rejected. Address encoding is provided by `avatarlabs-encryption-nodejs`.

## Docs & Useful Links

  * [Encryption library](https://github.com/Zetrix-Chain/avatarlabs-encryption-nodejs)


## Installation & Prerequisite

This is a [Node.js](https://nodejs.org/en/) module available through the
[npm registry](https://www.npmjs.com/).

Before installing, [download and install Node.js](https://nodejs.org/en/download/).
Node.js 6.0.0 or higher is required.

Installation is done using the
[`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```bash
$ npm install avatarlabs-sdk-nodejs
```

We also recommend using the [dotenv](https://www.npmjs.com/package/dotenv) package to conveniently manage environment variables
```bash
$ npm install dotenv
```

## Configuration
Create a `.env` file in the root of your project and insert your key/value pairs in the following format of `KEY=VALUE`:

Point `NODE_URL` at an AvatarLabs node API endpoint (host and port):
```sh
NODE_URL=<avatarlabs-node-host>:19333
```

## Quick Start & Basic Usages
Create the avatarlabs-sdk-nodejs instance to begin using the SDK:

```js
'use strict';

const AvtrChainSDK = require('avatarlabs-sdk-nodejs');

const sdk = new AvtrChainSDK({
  host: process.env.NODE_URL,
});
```

Retrieving account balance using the SDK:
```js
// Retrieve account balance by passing the address
sdk.account.getBalance(address).then(resp => {
  if (resp.errorCode === 0) {
    console.log(resp.result.balance);
  }
}).catch(err => {
  console.log(err.message);
});
```

Creating a new account using the SDK:
```js
// Create a new account onchain
sdk.account.create().then(data => {
  console.log(data);
}).catch(err => {
  console.log(err.message);
});
```

Sample contract call using the SDK:
```js
// Querying a contract
const data = yield sdk.contract.call({
    optType: 2,
    // Insert contract address
    contractAddress: contractAddress, 
    // Pass input parameters as a JSON string
    input: JSON.stringify({
      // Calling the 'getCertificateBySerialNumber' query function from the smart contract
      method: 'getCertificateBySerialNumber',
      // Passing the paramets for querying
      params: {
        serialNumber: "1237"
      }
    }),
  });
```

Another [sample](https://github.com/Zetrix-Chain/avatarlabs-sdk-nodejs/blob/main/example/exchange.js) contract invocation:
```js
// Invoke a contract by sending tokens
const operationInfo = await sdk.operation.contractInvokeByGasOperation({
  sourceAddress: newAddress,
  contractAddress: contractAddress,
  // 0 gas will be sent
  amount: 0,
  // Input destination address under "to" and number of tokens under "value"
  input: '{\"method\":\"transfer\",\"params\":{\"to\":\"AVTR3faWFpAUZN38S87ghtemyaoLNzfRRSJvfX\",\"value\":\"10000000\"}}',
  metadata: 'invoking contract by sending tokens. 0 gas amount is sent'
});
```

More examples can be found in the [examples](https://github.com/Zetrix-Chain/avatarlabs-sdk-nodejs/tree/main/example) and [test](https://github.com/Zetrix-Chain/avatarlabs-sdk-nodejs/tree/main/test) folder in the repo.


## Tests

  To run the test suite, first install the dependencies, then run `npm test`:

```bash
$ npm install
$ npm test
```

## License

  [MIT](LICENSE)
