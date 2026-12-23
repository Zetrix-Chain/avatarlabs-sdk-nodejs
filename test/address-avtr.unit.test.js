'use strict';
// Offline unit tests (no live node): AVTR address codec adoption.
require('chai').should();
const AvtrChainSDK = require('../index');
const errors = require('../lib/exception');

const sdk = new AvtrChainSDK({ host: 'http://127.0.0.1:1' }); // dummy host, never contacted

const AVTR = 'AVTR3faWFpAUZN38S87ghtemyaoLNzfRRSJvfX';
const AVTR2 = 'AVTR3pgdmAnu8xuE6FiqHBAfQG8H1Wf3wzhSHX';
const AVTR_DPOS = 'AVTR3mRs9t2HDHUs7MLARpcTjyqfWDGc8Usefw';
const LEGACY = 'ZTX3YY1fLqyykqFe7ZCHWHz2Q12vpAA4KD2iQ';
const NEGATIVE = [
  'AVTR3faWFpAUZN38S87ghtemyaoLNzfRRSJvfY', // checksum flipped
  'AVTR4sbKD94LguRktRXwn9ejRxchGWSFZMFJFM', // unknown type
  'AVTQPSUCiVr77E1tjwsTP31Vufwbb5BothQE5s', // new header + legacy byte
  LEGACY,
  '',
  'AVTR3invalid',
  'ZTX3invalid',
];
const AVTR_RE = /^AVTR[345][1-9A-HJ-NP-Za-km-z]{33}$/;

describe('AVTR address adoption (offline)', function() {
  describe('account.checkValid', () => {
    it('accepts AVTR vectors', async () => {
      for (const a of [AVTR, AVTR2, AVTR_DPOS, 'AVTR4Y1fMXvDe1ZNFqR6m374hxcRnCNTVsxsh5', 'AVTR5VDnd3rYMs7cufiUTD5jJbPaZ5omC2Kf4S']) {
        (await sdk.account.checkValid(a)).result.isValid.should.equal(true);
      }
    });
    it('rejects negative vectors', async () => {
      for (const a of NEGATIVE) {
        (await sdk.account.checkValid(a)).result.isValid.should.equal(false, a);
      }
    });
  });

  describe('key generation', () => {
    it('ed25519, dilithium3 and hybrid yield 38-char AVTR3/AVTR4/AVTR5 addresses, sm2 is not offered', async function () {
      this.timeout(60000);
      (await sdk.account.create('sm2')).errorCode.should.equal(errors.INVALID_ARGUMENTS.CODE);
      const prefix = { ed25519: 'AVTR3', dilithium3: 'AVTR4', hybrid: 'AVTR5' };
      for (const t of [undefined, 'ed25519', 'dilithium3', 'hybrid']) {
        const kp = await sdk.account.create(t);
        kp.errorCode.should.equal(0);
        kp.result.address.should.have.lengthOf(38);
        kp.result.address.should.match(AVTR_RE);
        kp.result.address.slice(0, 5).should.equal(prefix[t || 'ed25519']);
        (await sdk.account.checkValid(kp.result.address)).result.isValid.should.equal(true);
      }
    });
  });

  describe('operation builders', () => {
    const code = (r) => r.errorCode;
    it('gasSendOperation', async () => {
      code(await sdk.operation.gasSendOperation({ sourceAddress: AVTR, destAddress: AVTR2, gasAmount: '1' })).should.equal(0);
      code(await sdk.operation.gasSendOperation({ sourceAddress: AVTR, destAddress: LEGACY, gasAmount: '1' })).should.equal(errors.INVALID_DESTADDRESS_ERROR.CODE);
      code(await sdk.operation.gasSendOperation({ sourceAddress: LEGACY, destAddress: AVTR, gasAmount: '1' })).should.equal(errors.INVALID_SOURCEADDRESS_ERROR.CODE);
    });
    it('accountActivateOperation', async () => {
      code(await sdk.operation.accountActivateOperation({ sourceAddress: AVTR, destAddress: AVTR2, initBalance: '1' })).should.equal(0);
      code(await sdk.operation.accountActivateOperation({ sourceAddress: AVTR, destAddress: LEGACY, initBalance: '1' })).should.equal(errors.INVALID_DESTADDRESS_ERROR.CODE);
    });
    it('assetIssueOperation (sourceAddress)', async () => {
      code(await sdk.operation.assetIssueOperation({ sourceAddress: AVTR, code: 'X', assetAmount: '1' })).should.equal(0);
      code(await sdk.operation.assetIssueOperation({ sourceAddress: LEGACY, code: 'X', assetAmount: '1' })).should.equal(errors.INVALID_SOURCEADDRESS_ERROR.CODE);
    });
    it('assetSendOperation (issuer, dest)', async () => {
      const base = { sourceAddress: AVTR, destAddress: AVTR2, code: 'X', issuer: AVTR, assetAmount: '1' };
      code(await sdk.operation.assetSendOperation(Object.assign({}, base))).should.equal(0);
      code(await sdk.operation.assetSendOperation(Object.assign({}, base, { issuer: LEGACY }))).should.equal(errors.INVALID_ISSUER_ADDRESS_ERROR.CODE);
      code(await sdk.operation.assetSendOperation(Object.assign({}, base, { destAddress: LEGACY }))).should.equal(errors.INVALID_DESTADDRESS_ERROR.CODE);
    });
    it('accountSetPrivilegeOperation signers', async () => {
      code(await sdk.operation.accountSetPrivilegeOperation({ sourceAddress: AVTR, signers: [{ address: AVTR2, weight: '1' }] })).should.equal(0);
      code(await sdk.operation.accountSetPrivilegeOperation({ sourceAddress: AVTR, signers: [{ address: LEGACY, weight: '1' }] })).should.equal(errors.INVALID_SIGNER_ADDRESS_ERROR.CODE);
    });
    it('contractCreateOperation', async () => {
      code(await sdk.operation.contractCreateOperation({ sourceAddress: AVTR, payload: 'x', initBalance: '1' })).should.equal(0);
      code(await sdk.operation.contractCreateOperation({ sourceAddress: LEGACY, payload: 'x', initBalance: '1' })).should.equal(errors.INVALID_SOURCEADDRESS_ERROR.CODE);
    });
    describe('contract invoke/upgrade (contract-account lookup stubbed, no network)', () => {
      const orig = sdk.operation._isContractAddress;
      before(() => { sdk.operation._isContractAddress = () => Promise.resolve(true); });
      after(() => { sdk.operation._isContractAddress = orig; });
      it('contractInvokeByGasOperation', async () => {
        code(await sdk.operation.contractInvokeByGasOperation({ sourceAddress: AVTR, contractAddress: AVTR2, gasAmount: '1', input: '{}' })).should.equal(0);
        code(await sdk.operation.contractInvokeByGasOperation({ sourceAddress: AVTR, contractAddress: LEGACY, gasAmount: '1', input: '{}' })).should.equal(errors.INVALID_CONTRACTADDRESS_ERROR.CODE);
        code(await sdk.operation.contractInvokeByGasOperation({ sourceAddress: LEGACY, contractAddress: AVTR2, gasAmount: '1', input: '{}' })).should.equal(errors.INVALID_SOURCEADDRESS_ERROR.CODE);
      });
      it('contractUpgradeOperation', async () => {
        const r = await sdk.operation.contractUpgradeOperation({ sourceAddress: AVTR, contractAddress: AVTR2, payload: 'x', sPayload: true, sOwner: false });
        code(r).should.equal(0);
        code(await sdk.operation.contractUpgradeOperation({ sourceAddress: AVTR, contractAddress: LEGACY, payload: 'x', sPayload: true, sOwner: false })).should.equal(errors.INVALID_CONTRACTADDRESS_ERROR.CODE);
      });
    });
  });

  describe('getLatestReward (DPoS contract address)', () => {
    it('calls callContract with the AVTR DPoS address', async () => {
      let sent;
      sdk.block._request = function() { sent = JSON.parse(arguments[2]); return Promise.resolve({ error_code: 0, result: { query_rets: [{ result: { value: '{}' } }] } }); };
      try { await sdk.block.getLatestReward(); } catch (e) { /* response shape irrelevant */ }
      sent.contract_address.should.equal(AVTR_DPOS);
    });
  });
});
