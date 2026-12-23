'use strict';
require('dotenv').config({path: ".env"});
require('chai').should();
const AvtrChainSDK = require('../index');

const sdk = new AvtrChainSDK({
  host: process.env.NODE_URL,
});

describe('Test asset service', function() {

  it('test asset.getInfo()', async() => {
    let data = await sdk.token.asset.getInfo({
      address: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'BTC',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
    });
    data.errorCode.should.equal(0);
    data.result.should.be.a('object');
    data.result.should.have.property('assets');
    data.result.assets.should.be.a('array');

    // empty argument
    data = await sdk.token.asset.getInfo();
    data.errorCode.should.equal(15016);

    // invalid address
    data = await sdk.token.asset.getInfo({
      address: '',
      code: 'BTC',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
    });
    data.errorCode.should.equal(11006);

    // invalid code
    data = await sdk.token.asset.getInfo({
      address: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: '',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
    });
    data.errorCode.should.equal(11023);

    // invalid issuer address
    data = await sdk.token.asset.getInfo({
      address: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'BTC',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6A',
    });
    data.errorCode.should.equal(11027);

    // BTCDEMO asset does not exist
    data = await sdk.token.asset.getInfo({
      address: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
      code: 'BTCDEMO',
      issuer: 'AVTR3accDXbTk8QvoHbEfapQyqKzfqNcU7GHG6',
    });
    data.errorCode.should.equal(0);
    data.result.should.be.a('object');
    data.result.should.have.property('assets');
    data.result.assets.should.have.lengthOf(0);
  });

});
