const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande – paiement simulé (stub)", () => {
  let paiement;

  const lignes = [{ price: 250, quantity: 2 }];
  const options = { ville: "Rabat" };

  beforeEach(() => {
    paiement = {
      debiter: async () => ({ ok: true, id: "TX-TEST" })
    };
  });

  afterEach(() => {
    sinon.restore();
  });

  it("accepte un paiement et retourne PAYEE", async () => {
    const stub = sinon.stub(paiement, "debiter")
      .resolves({ ok: true, id: "TX-123" });

    const commande = await passerCommande(lignes, options, paiement);

    expect(stub.calledOnceWithExactly(535)).to.equal(true);
    expect(commande).to.deep.equal({
      statut: "PAYEE",
      total: 535,
      transaction: "TX-123"
    });
  });

  it("refuse un paiement et retourne REFUSEE", async () => {
    const stub = sinon.stub(paiement, "debiter")
      .resolves({ ok: false });

    const commande = await passerCommande(lignes, options, paiement);

    expect(stub.calledOnceWithExactly(535)).to.equal(true);
    expect(commande).to.deep.equal({
      statut: "REFUSEE",
      total: 535
    });
  });
});
