// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract CertificateRegistry is Ownable {

    struct Certificate {
        string ownerName;
        string courseName;
        uint256 issuedAt;
    }

    mapping(bytes32 => Certificate) private certificates;

    event CertificateIssued(
        bytes32 indexed certificateId,
        string ownerName,
        string courseName,
        uint256 issuedAt
    );

    event CertificateRemoved(bytes32 indexed certificateId);

    constructor(address initialOwner) Ownable(initialOwner) {}

    /**
     * Выдача сертификата
     */
    function issueCertificate(
        bytes32 certificateId,
        string calldata ownerName,
        string calldata courseName
    ) external onlyOwner {
        require(
            certificates[certificateId].issuedAt == 0,
            "Certificate already exists"
        );

        certificates[certificateId] = Certificate({
            ownerName: ownerName,
            courseName: courseName,
            issuedAt: block.timestamp
        });

        emit CertificateIssued(
            certificateId,
            ownerName,
            courseName,
            block.timestamp
        );
    }

    /**
     * Удаление (отзыв) сертификата
     */
    function removeCertificate(bytes32 certificateId) external onlyOwner {
        require(
            certificates[certificateId].issuedAt != 0,
            "Certificate not found"
        );

        delete certificates[certificateId];

        emit CertificateRemoved(certificateId);
    }

    /**
     * Проверка подлинности сертификата
     */
    function verifyCertificate(bytes32 certificateId)
        external
        view
        returns (
            bool valid,
            string memory ownerName,
            string memory courseName,
            uint256 issuedAt
        )
    {
        Certificate memory cert = certificates[certificateId];

        if (cert.issuedAt == 0) {
            return (false, "", "", 0);
        }

        return (
            true,
            cert.ownerName,
            cert.courseName,
            cert.issuedAt
        );
    }

    /**
     * Упрощённая проверка для UI
     */
    function isValid(bytes32 certificateId) external view returns (bool) {
        return certificates[certificateId].issuedAt != 0;
    }
}
