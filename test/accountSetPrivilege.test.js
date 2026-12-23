'use strict';
require('dotenv').config({path: ".env"});
require('chai').should();
const AvtrChainSDK = require('../index');
const BigNumber = require('bignumber.js');

const sdk = new AvtrChainSDK({
  host: process.env.NODE_URL,
});

describe('Test account Set Privilege Operation', function() {

  it('test operation.accountSetPrivilegeOperation()', async() => {

    const privateKey = 'private key';
    const sourceAddress = 'AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGp';

    // Get nonce
    const result = await sdk.account.getNonce(sourceAddress);
    if (result.errorCode !== 0) {
      console.log(result);
      return;
    }
    let nonce = result.result.nonce;
    nonce = new BigNumber(nonce).plus(1).toString(10);

    // build operation
    let accountSetPrivilegeOperation = sdk.operation.accountSetPrivilegeOperation({
      // signers: [{
      //   address: 'AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGp',
      //   weight: '0'
      // }],
      typeThresholds: [{
        type: '3',
        threshold: '100',
      }],
    });

    if (accountSetPrivilegeOperation.errorCode !== 0) {
      console.log(accountSetPrivilegeOperation);
      return;
    }

    const operationItem = accountSetPrivilegeOperation.result.operation;

    const args = {
      sourceAddress,
      nonce,
      operations: [operationItem],
      signtureNumber: '100',
    };

    let feeData = await sdk.transaction.evaluateFee(args);
    if (feeData.errorCode !== 0) {
      console.log(feeData);
      return;
    }

    let feeLimit = feeData.result.feeLimit; //feeLimit = gasPrice * tx_size
    let gasPrice = feeData.result.gasPrice;

    console.log(feeData);
  });


});
