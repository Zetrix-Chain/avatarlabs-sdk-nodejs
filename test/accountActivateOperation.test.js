'use strict';
require('dotenv').config({path: ".env"});
require('chai').should();
const AvtrChainSDK = require('../index');

const sdk = new AvtrChainSDK({
  host: process.env.NODE_URL,
});

describe('Test account activate operation', function() {

  it('test operation.accountActivateOperation()', function() {

    let data = sdk.operation.accountActivateOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      initBalance: '1000',
      metadata: 'Test Account Activate',
    });

    data.should.be.a('object');
    data.errorCode.should.equal(0);
    data.result.should.have.property('operation').be.a('object');
    data.result.operation.should.have.property('type');
    data.result.operation.should.have.property('data');
    data.result.operation.type.should.equal('activateAccount');

    // Invalid sourceAddress
    data = sdk.operation.accountActivateOperation({
      sourceAddress: '',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      initBalance: '1000',
    });
    data.errorCode.should.equal(11002);

    data = sdk.operation.accountActivateOperation({
      sourceAddress: null,
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      initBalance: '1000',
    });
    data.errorCode.should.equal(11002);

    // Invalid destAddress
    data = sdk.operation.accountActivateOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: '',
      initBalance: '1000',
    });
    data.errorCode.should.equal(11003);

    // sourceAddress === destAddress
    data = sdk.operation.accountActivateOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      initBalance: '1000',
    });
    data.errorCode.should.equal(11005);

    // Invalid initBalance
    data = sdk.operation.accountActivateOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      initBalance: 1000,
    });
    data.errorCode.should.equal(11004);

    data = sdk.operation.accountActivateOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      initBalance: '',
    });
    data.errorCode.should.equal(11004);

    data = sdk.operation.accountActivateOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
    });
    data.errorCode.should.equal(11004);

    // Invalid metadata
    data = sdk.operation.accountActivateOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      initBalance: '1000',
      metadata: '',
    });
    data.errorCode.should.equal(15028);

    data = sdk.operation.accountActivateOperation({
      sourceAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      destAddress: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      initBalance: '1000',
      metadata: 123,
    });
    data.errorCode.should.equal(15028);

  });

});
