import { expect } from "chai";
import { ethers } from "hardhat";
import { CertificateRegistry } from "../typechain-types";
import {anyValue} from "@nomicfoundation/hardhat-chai-matchers/withArgs";

describe("CertificateRegistry", function () {
  let registry: CertificateRegistry;
  let owner: any;
  let user: any;

  const CERT_ID = ethers.keccak256(ethers.toUtf8Bytes("Ivan Ivanov | Blockchain Basics | 2025"));

  beforeEach(async () => {
    [owner, user] = await ethers.getSigners();

    const RegistryFactory = await ethers.getContractFactory("CertificateRegistry");

    registry = await RegistryFactory.deploy(owner.address);
    await registry.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Должен установить корректного владельца", async () => {
      expect(await registry.owner()).to.equal(owner.address);
    });
  });

  describe("issueCertificate", function () {
    it("Owner может выдать сертификат", async () => {
      await registry.issueCertificate(CERT_ID, "Ivan Ivanov", "Blockchain Basics");

      const result = await registry.verifyCertificate(CERT_ID);

      expect(result[0]).to.equal(true);
      expect(result[1]).to.equal("Ivan Ivanov");
      expect(result[2]).to.equal("Blockchain Basics");
      expect(result[3]).to.be.gt(0);
    });

    it("Нельзя выдать сертификат с тем же ID повторно", async () => {
      await registry.issueCertificate(CERT_ID, "Ivan Ivanov", "Blockchain Basics");

      await expect(registry.issueCertificate(CERT_ID, "Ivan Ivanov", "Blockchain Basics")).to.be.revertedWith(
        "Certificate already exists",
      );
    });

    it("Не-владелец не может выдать сертификат", async () => {
      await expect(registry.connect(user).issueCertificate(CERT_ID, "Test", "Test"))
        .to.be.revertedWithCustomError(registry, "OwnableUnauthorizedAccount")
        .withArgs(user.address);
    });

    it("Должно эмититься событие CertificateIssued", async () => {
      await expect(registry.issueCertificate(CERT_ID, "Ivan Ivanov", "Blockchain Basics"))
        .to.emit(registry, "CertificateIssued")
        .withArgs(CERT_ID, "Ivan Ivanov", "Blockchain Basics", anyValue);
    });
  });

  describe("verifyCertificate", function () {
    it("Возвращает false для несуществующего сертификата", async () => {
      const result = await registry.verifyCertificate(CERT_ID);

      expect(result[0]).to.equal(false);
      expect(result[3]).to.equal(0);
    });

    it("Корректно возвращает данные существующего сертификата", async () => {
      await registry.issueCertificate(CERT_ID, "Ivan Ivanov", "Blockchain Basics");

      const result = await registry.verifyCertificate(CERT_ID);

      expect(result[0]).to.equal(true);
      expect(result[1]).to.equal("Ivan Ivanov");
      expect(result[2]).to.equal("Blockchain Basics");
    });
  });

  describe("removeCertificate", function () {
    beforeEach(async () => {
      await registry.issueCertificate(CERT_ID, "Ivan Ivanov", "Blockchain Basics");
    });

    it("Owner может удалить сертификат", async () => {
      await registry.removeCertificate(CERT_ID);

      const result = await registry.verifyCertificate(CERT_ID);
      expect(result[0]).to.equal(false);
    });

    it("Нельзя удалить несуществующий сертификат", async () => {
      const fakeId = ethers.keccak256(ethers.toUtf8Bytes("fake"));

      await expect(registry.removeCertificate(fakeId)).to.be.revertedWith("Certificate not found");
    });

    it("Не-владелец не может удалить сертификат", async () => {
      await expect(registry.connect(user).removeCertificate(CERT_ID))
        .to.be.revertedWithCustomError(registry, "OwnableUnauthorizedAccount")
        .withArgs(user.address);
    });

    it("Должно эмититься событие CertificateRemoved", async () => {
      await expect(registry.removeCertificate(CERT_ID)).to.emit(registry, "CertificateRemoved").withArgs(CERT_ID);
    });
  });

  describe("isValid", function () {
    it("Возвращает true для существующего сертификата", async () => {
      await registry.issueCertificate(CERT_ID, "Ivan Ivanov", "Blockchain Basics");

      expect(await registry.isValid(CERT_ID)).to.equal(true);
    });

    it("Возвращает false для удалённого сертификата", async () => {
      await registry.issueCertificate(CERT_ID, "Ivan Ivanov", "Blockchain Basics");

      await registry.removeCertificate(CERT_ID);

      expect(await registry.isValid(CERT_ID)).to.equal(false);
    });
  });
});
