const { expect } = require("chai");
const {
  verifierQuantite,
  calculerTotal
} = require("../../src/panier");

describe("Panier", () => {
  let panier;

  // Arrange : panier commun avant chaque test
  beforeEach(() => {
    panier = [{ price: 250, quantity: 2 }];
  });

  describe("verifierQuantite", () => {
    it("TC01 - refuse une quantité de 0", () => {
      // Arrange
      const quantite = 0;
      const stock = 12;

      // Act et Assert
      expect(() => verifierQuantite(quantite, stock))
        .to.throw(RangeError, "entier positif");
    });

    it("TC02 - accepte une quantité de 1", () => {
      // Arrange
      const quantite = 1;
      const stock = 12;

      // Act et Assert
      expect(() => verifierQuantite(quantite, stock)).to.not.throw();
    });

    it("TC03 - accepte une quantité de 12", () => {
      // Arrange
      const quantite = 12;
      const stock = 12;

      // Act et Assert
      expect(() => verifierQuantite(quantite, stock)).to.not.throw();
    });

    it("TC04 - refuse une quantité de 13 si le stock est de 12", () => {
      // Arrange
      const quantite = 13;
      const stock = 12;

      // Act et Assert
      expect(() => verifierQuantite(quantite, stock))
        .to.throw(RangeError, "Stock insuffisant");
    });
  });

  describe("calculerTotal", () => {
    it("TC05 - calcule 535 MAD avec livraison payante à Rabat", () => {
      // Arrange : 2 tajines à 250 MAD
      const options = { ville: "Rabat" };

      // Act
      const total = calculerTotal(panier, options);

      // Assert
      expect(total).to.equal(535);
    });

    it("TC06 - offre la livraison à partir de 1000 MAD", () => {
      // Arrange : 4 tajines à 250 MAD
      panier = [{ price: 250, quantity: 4 }];
      const options = { ville: "Rabat" };

      // Act
      const total = calculerTotal(panier, options);

      // Assert
      expect(total).to.equal(1000);
    });


it("TC07 - applique RAMADAN20 une seule fois même si le code est répété", () => {
  // Arrange : 2 tajines à 250 MAD et deux fois le même code promo
  const options = {
    ville: "Rabat",
    codes: ["RAMADAN20", "RAMADAN20"]
  };

  // Act
  const total = calculerTotal(panier, options);

  // Assert : la remise doit être appliquée une seule fois
  expect(total).to.equal(435);
});

  });
});
