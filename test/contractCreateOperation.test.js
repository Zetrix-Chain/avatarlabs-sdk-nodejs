'use strict';
require('dotenv').config({path: ".env"});
require('chai').should();
const AvtrChainSDK = require('../index');

const sdk = new AvtrChainSDK({
  host: process.env.NODE_URL,
});

describe('Test contract create operation', function() {

  it('test operation.contractCreateOperation()', function() {

    let contractCreateOperation = sdk.operation.contractCreateOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      initBalance: '1000',
      type: 0,
      payload: 'afasfsaff',
      initInput: 'aaaaa',
      metadata: 'Test contract create operation',
    });

    if (contractCreateOperation.errorCode !== 0) {
      console.log(contractCreateOperation);
      return;
    }

    const operationItem = contractCreateOperation.result.operation;

    const blobInfo = sdk.transaction.buildBlob({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      gasPrice: '1000',
      feeLimit: '1000000', //feeLimit = gasPrice * tx_size
      nonce: '123',
      operations: [ operationItem ],
    });

    console.log(blobInfo);
  });

});
