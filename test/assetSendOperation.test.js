'use strict';
require('dotenv').config({path: ".env"});
require('chai').should();
const AvtrChainSDK = require('../index');

const sdk = new AvtrChainSDK({
  host: process.env.NODE_URL,
});

describe('Test asset send operation', function() {

  it('test operation.assetSendOperation(args)', function() {
    let data = sdk.operation.assetSendOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'leo',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      assetAmount: '100',
      metadata: 'oh my test send asset',
    });
    data.errorCode.should.equal(0);
    data.result.should.be.a('object');
    data.result.should.have.property('operation');
    data.result.operation.should.be.a('object');
    data.result.operation.should.have.property('type').equal('payAsset');
    data.result.operation.should.have.property('data');

    // sourceAddress === destAddress
    data = sdk.operation.assetSendOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'leo',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      assetAmount: '100',
      metadata: 'oh my test send asset',
    });
    data.errorCode.should.equal(11005);

    // Invalid sourceAddress
    data = sdk.operation.assetSendOperation({
      sourceAddress: '',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'leo',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      assetAmount: '100',
      metadata: 'oh my test send asset',
    });
    data.errorCode.should.equal(11002);

    // sourceAddress is undefined
    data = sdk.operation.assetSendOperation({
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'leo',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      assetAmount: '100',
      metadata: 'oh my test send asset',
    });
    data.errorCode.should.equal(0);

    // Invalid code
    data = sdk.operation.assetSendOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: '',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      assetAmount: '100',
      metadata: 'oh my test send asset',
    });
    data.errorCode.should.equal(11023);

    // Invalid assetAmount
    data = sdk.operation.assetSendOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'leo',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      assetAmount: '',
      metadata: 'oh my test send asset',
    });
    data.errorCode.should.equal(11024);

    // Invalid metadata
    data = sdk.operation.assetSendOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'leo',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      assetAmount: '100',
      metadata: '',
    });
    data.errorCode.should.equal(15028);

    // metadata is undefined
    data = sdk.operation.assetSendOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'leo',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      assetAmount: '100',
    });
    data.errorCode.should.equal(0);
  });
});
