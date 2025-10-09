const sinon = require('sinon');
const chai = require('chai');
const expect = chai.expect;

//testando github actions
describe('Exemplos básicos de uso do Sinon com status do Swagger', function() {
	afterEach(() => sinon.restore());

	it('stub: deve simular criação de usuário com sucesso (201)', function() {
		const usuarioService = { criar: () => {} };
		const stub = sinon.stub(usuarioService, 'criar').returns({ id: 1, username: 'joao' });
		const resultado = usuarioService.criar('joao', 'senha123');
		expect(resultado).to.deep.equal({ id: 1, username: 'joao' });
		expect(stub.calledOnceWith('joao', 'senha123')).to.be.true;
		// Simula status 201
		const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
		res.status(201).json({ message: 'Usuário criado' });
		expect(res.status.calledWith(201)).to.be.true;
		expect(res.json.calledWith({ message: 'Usuário criado' })).to.be.true;
	});

	it('stub: deve simular erro de validação ao criar usuário (400)', function() {
		const usuarioService = { criar: () => {} };
		const stub = sinon.stub(usuarioService, 'criar').throws(new Error('Usuário já existe'));
		try {
			usuarioService.criar('joao', 'senha123');
		} catch (e) {
			expect(e.message).to.equal('Usuário já existe');
		}
		// Simula status 400
		const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
		res.status(400).json({ error: 'Erro de validação ou usuário já existe' });
		expect(res.status.calledWith(400)).to.be.true;
		expect(res.json.calledWith({ error: 'Erro de validação ou usuário já existe' })).to.be.true;
	});

	it('stub: deve simular criação de transferência com sucesso (201)', function() {
		const transferenciaService = { criar: () => {} };
		const stub = sinon.stub(transferenciaService, 'criar').returns({ id: 1, from: 'a', to: 'b', value: 10 });
		const resultado = transferenciaService.criar('a', 'b', 10);
		expect(resultado).to.deep.equal({ id: 1, from: 'a', to: 'b', value: 10 });
		expect(stub.calledOnceWith('a', 'b', 10)).to.be.true;
		// Simula status 201
		const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
		res.status(201).json({ message: 'Transferência realizada' });
		expect(res.status.calledWith(201)).to.be.true;
		expect(res.json.calledWith({ message: 'Transferência realizada' })).to.be.true;
	});

	it('stub: deve simular erro de validação ao criar transferência (400)', function() {
		const transferenciaService = { criar: () => {} };
		const stub = sinon.stub(transferenciaService, 'criar').throws(new Error('Erro de validação ou regra de negócio'));
		try {
			transferenciaService.criar('a', 'b', 10);
		} catch (e) {
			expect(e.message).to.equal('Erro de validação ou regra de negócio');
		}
		// Simula status 400
		const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
		res.status(400).json({ error: 'Erro de validação ou regra de negócio' });
		expect(res.status.calledWith(400)).to.be.true;
		expect(res.json.calledWith({ error: 'Erro de validação ou regra de negócio' })).to.be.true;
	});
});
