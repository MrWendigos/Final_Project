import { HardhatRuntimeEnvironment } from "hardhat/types";

export default async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  await deploy("CertificateRegistry", {
    from: deployer,
    args: [deployer],
    log: true,
    autoMine: true,
  });
}
