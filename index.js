'use strict';

const AvtrChainSDK = require('./lib/sdk');

if (typeof window !== 'undefined' && typeof window.AvtrChainSDK === 'undefined') {
  window.AvtrChainSDK = AvtrChainSDK;
}

module.exports = AvtrChainSDK;
