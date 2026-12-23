'use strict';
require('dotenv').config({path: ".env"});
require('chai').should();
const AvtrChainSDK = require('../index');
const errors = require('../lib/exception');

const sdk = new AvtrChainSDK({
  host: process.env.NODE_URL,
});

describe('Test avatarlabs-sdk account service', function() {

  it('test account.create() — default (ed25519)', async() => {
    const kp = await sdk.account.create();
    kp.errorCode.should.equal(0);
    kp.result.should.be.a('object');
    // ED25519-specific lengths
    kp.result.should.have.property('privateKey').with.lengthOf(56);
    kp.result.should.have.property('publicKey').with.lengthOf(76);
    kp.result.should.have.property('address').with.lengthOf(38);
    kp.result.address.should.match(/^AVTR3/);
  });

  it('test account.create(\'sm2\') is not offered (INVALID_ARGUMENTS)', async() => {
    const kp = await sdk.account.create('sm2');
    kp.errorCode.should.equal(errors.INVALID_ARGUMENTS.CODE);
  });

  it('test account.create(\'dilithium3\')', async() => {
    const kp = await sdk.account.create('dilithium3');
    kp.errorCode.should.equal(0);
    kp.result.privateKey.should.be.a('string').with.length.above(0);
    kp.result.publicKey.should.be.a('string').with.length.above(0);
    kp.result.should.have.property('address').with.lengthOf(38);
    kp.result.address.should.match(/^AVTR4/);
  });

  it('test account.create(\'hybrid\')', async() => {
    const kp = await sdk.account.create('hybrid');
    kp.errorCode.should.equal(0);
    kp.result.privateKey.should.be.a('string').with.length.above(0);
    kp.result.publicKey.should.be.a('string').with.length.above(0);
    kp.result.should.have.property('address').with.lengthOf(38);
    kp.result.address.should.match(/^AVTR5/);
  });


  it('test account.getInfo(address)', async() => {
    // AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6 was the previous active test address;
    // replaced with AVTR3hiVkvMns3xLe45x6BGVtUVBkJeFV9Z4DR which is a funded account on the
    // single-node development network deployed on the test server.
    let address = 'AVTR3hiVkvMns3xLe45x6BGVtUVBkJeFV9Z4DR';
    let data = await sdk.account.getInfo(address);
    data.should.be.a('object');
    data.errorCode.should.equal(0);

    address = '';
    data = await sdk.account.getInfo(address);
    data.should.be.a('object');
    data.errorCode.should.equal(11006);

    address = 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6';
    data = await sdk.account.getInfo(address);
    data.should.be.a('object');
    data.errorCode.should.equal(11006);

    address = 100;
    data = await sdk.account.getInfo(address);
    data.should.be.a('object');
    data.errorCode.should.equal(11006);
  });

  it('test account.checkValid(address)', async() => {
    let data = await sdk.account.checkValid('AVTR3hiVkvMns3xLe45x6BGVtUVBkJeFV9Z4DR');
    data.should.be.a('object');
    data.result.should.be.a('object');
    data.result.should.have.property('isValid').equal(true);

    data = await sdk.account.checkValid('AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6');
    data.should.be.a('object');
    data.result.should.be.a('object');
    data.result.should.have.property('isValid').equal(false);

    data = await sdk.account.checkValid('');
    data.should.be.a('object');
    data.result.should.be.a('object');
    data.result.should.have.property('isValid').equal(false);


    data = await sdk.account.checkValid(123);
    data.should.be.a('object');
    data.result.should.be.a('object');
    data.result.should.have.property('isValid').equal(false);
  });

  it('test account.getBalance(address)', async() => {
    let address = 'AVTR3hiVkvMns3xLe45x6BGVtUVBkJeFV9Z4DR';
    let data = await sdk.account.getBalance(address);
    data.should.be.a('object');
    data.errorCode.should.equal(0);
    data.result.should.have.property('balance');

    address = '';
    data = await sdk.account.getBalance(address);
    data.should.be.a('object');
    data.errorCode.should.equal(11006);

    address = '123';
    data = await sdk.account.getBalance(address);
    data.should.be.a('object');
    data.errorCode.should.equal(11006);

    address = 123;
    data = await sdk.account.getBalance(address);
    data.should.be.a('object');
    data.errorCode.should.equal(11006);
  });

  it('test account.getNonce(address)', async() => {
    let address = 'AVTR3hiVkvMns3xLe45x6BGVtUVBkJeFV9Z4DR';
    let data = await sdk.account.getNonce(address);
    data.should.be.a('object');
    data.errorCode.should.equal(0);
    data.result.should.have.property('nonce');

    address = '';
    data = await sdk.account.getNonce(address);
    data.should.be.a('object');
    data.errorCode.should.equal(11006);
  });

  it('test account.getMetadata()', async() => {
    let data = await sdk.account.getMetadata({
      address: 'AVTR3ShKPeocEibeXM2jYZvkLARzYDMLHuNNGp',
      key: 'mykey1'
    });
    console.log(data);
    console.log(JSON.stringify(data));
  });

  it('test account.isActivated()', async() => {
    let data = await sdk.account.isActivated('AVTR3hiVkvMns3xLe45x6BGVtUVBkJeFV9Z4DR');
    data.errorCode.should.equal(0);
    data.result.isActivated.should.equal(true);

    data = await sdk.account.isActivated('AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6');
    data.errorCode.should.equal(0);
    data.result.isActivated.should.equal(false);

    data = await sdk.account.isActivated();
    data.errorCode.should.equal(15016);

    data = await sdk.account.isActivated('');
    data.errorCode.should.equal(11006);

  });

});
