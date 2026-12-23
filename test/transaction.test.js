'use strict';
require('dotenv').config({path: ".env"});
require('chai').should();
const BigNumber = require('bignumber.js');
const co = require('co');

const AvtrChainSDK = require('../index');

const sdk = new AvtrChainSDK({
  host: process.env.NODE_URL,
});

describe('Test transaction', function() {


  it('evaluateFee', function() {
    const sourceAddress = 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6';
    const destAddress = 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6';

    sdk.account.getNonce(sourceAddress).then(info => {


      if (info.errorCode !== 0) {
        console.log(info);
        return;
      }
      const nonce = new BigNumber(info.result.nonce).plus(1).toString(10);

      let sendGasOperation = sdk.operation.gasSendOperation({
        destAddress,
        gasAmount: '60000', //gasAmount is referring to the native token to be sent
        // metadata: 'oh my send gas',
      });


      if (sendGasOperation.errorCode !== 0) {
        console.log(sendGasOperation);
        return;
      }

     const operationItem = sendGasOperation.result.operation;

      // evaluation fee
      const args = {
        sourceAddress,
        nonce,
        operations: [operationItem],
        signtureNumber: '1',
        // ceilLedgerSeq: '30',
        // metadata: 'Test evaluation fee',
      };


      sdk.transaction.evaluateFee(args).then(feeData => {
        console.log(feeData)
      }).catch(err => {
        console.log(err);
      });

    }).catch(err => {
      console.log(err);
    });
  });

  it('test getInfo', function() {
    const hash = 'e21fb61a66e251ec2cb593ab09781daaacaea6701f2ac2f26eb867d8e60324ba';
    sdk.transaction.getInfo(hash).then(data => {
      // console.log(data);
    })
  });

  it('transaction', function() {
    const privateKey = 'private key';
    const sourceAddress = 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6';
    const destAddress = 'AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGp';

    co(function* () {
      const result = yield sdk.account.getNonce(sourceAddress);

      if (result.errorCode !== 0) {
        console.log(result);
        return;
      }
      let nonce = result.result.nonce;
      nonce = new BigNumber(nonce).plus(1).toString(10);

      // 1.build operation
      let sendGasInfo = sdk.operation.gasSendOperation({
        // sourceAddress,
        destAddress,
        gasAmount: '10000000', //gasAmount is referring to the native token to be sent
        // metadata: 'oh my send gas',
      });

      if (sendGasInfo.errorCode !== 0) {
        console.log(sendGasInfo);
        return;
      }

      const sendGasOperation = sendGasInfo.result.operation;
      // console.log(sendGasOperation);
      // return;
      // evaluation fee
      // const args = {
      //   sourceAddress,
      //   nonce,
      //   operations: [sendGasOperation],
      //   signtureNumber: '100',
      //   // metadata: 'Test evaluation fee',
      // };
      //
      // let feeData = yield sdk.transaction.evaluateFee(args);
      //
      // if (feeData.errorCode !== 0) {
      //   console.log(feeData);
      //   return;
      // }
      // const feeLimit = feeData.result.feeLimit; //feeLimit = gasPrice * tx_size
      // const gasPrice = feeData.result.gasPrice;

      // 2. build blob
      let blobInfo = sdk.transaction.buildBlob({
        sourceAddress,
        gasPrice: '1000',
        feeLimit: '14119000', //feeLimit = gasPrice * tx_size
        nonce,
        // ceilLedgerSeq: '',
        operations: [ sendGasOperation ],
        // metadata: '6f68206d79207478',
      });

      if (blobInfo.errorCode !== 0) {
        console.log(blobInfo);
        return;
      }

      let blob = blobInfo.result.transactionBlob;

      // 3. sign blob
      let signatureInfo = sdk.transaction.sign({
        privateKeys: [ privateKey ],
        blob,
      });

      if (signatureInfo.errorCode !== 0) {
        signatureInfo.errorCode.should.equal(11058);
        // console.log(signatureInfo);
        return;
      }

      let signature = signatureInfo.result.signatures;
      // 4. submit transaction
      let transactionInfo = yield sdk.transaction.submit({
        blob,
        signature: signature,
      });

      console.log(transactionInfo);

    }).catch(err => {
      console.log(err);
    });
  });

});
