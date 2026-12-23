'use strict';
require('dotenv').config({path: ".env"});
require('chai').should();
const AvtrChainSDK = require('../index');

const sdk = new AvtrChainSDK({
  host: process.env.NODE_URL,
});

describe('Test avatarlabs-sdk contract service', function() {

  it('test contract.getInfo()', async() => {
    let data = await sdk.contract.getInfo('AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGp');
    data.errorCode.should.equal(0);
    data = await sdk.contract.getInfo('AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6');
    data.errorCode.should.equal(11038);
    data = await sdk.contract.getInfo('AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6A');
    data.errorCode.should.equal(11006);

    data = await sdk.contract.getInfo('AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGp');
    data.errorCode.should.equal(11038);

  });

  it('test contract.checkValid()', async() => {

    let data = await sdk.contract.checkValid('AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGp');
    data.errorCode.should.equal(0);
    data.result.should.be.a('object');
    data.result.isValid.should.equal(false);

    data = await sdk.contract.checkValid('AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGp');
    data.errorCode.should.equal(0);
    data.result.should.be.a('object');
    data.result.isValid.should.equal(true);

    data = await sdk.contract.checkValid('AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGpA');
    data.errorCode.should.equal(11037);
  });

  it('test contract.getAddress()', async() => {
    let hash = 'f298d08ec3987adc3aeef73e81cbb49cbad2316145ba190700de2d78657880c0';
    // hash = 'AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGpA';
    let data = await sdk.contract.getAddress(hash);
    console.log(data);
    console.log(JSON.stringify(data))
  });

  it('test contract.call()', async() => {

    let data = await sdk.contract.call({
      optType: 2,
      // code: 'leo'
      // contractAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      contractAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      input: JSON.stringify({
        // method: 'contractInfo',
        method: 'name',
      }),
    });
    console.log(JSON.stringify(data));
  });

});
