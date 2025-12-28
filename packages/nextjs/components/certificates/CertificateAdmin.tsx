"use client";

import { useState } from "react";
import { useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

export default function CertificateAdmin() {
  const [certificateId, setCertificateId] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [courseName, setCourseName] = useState("");

  const { writeContractAsync } = useScaffoldWriteContract("CertificateRegistry");

  return (
    <div className="rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Администрирование</h2>

      <div className="grid gap-4">
        <input
          placeholder="Certificate ID (bytes32)"
          value={certificateId}
          onChange={e => setCertificateId(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        />

        <input
          placeholder="Имя владельца"
          value={ownerName}
          onChange={e => setOwnerName(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        />

        <input
          placeholder="Название курса"
          value={courseName}
          onChange={e => setCourseName(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        />

        <div className="flex gap-4">
          <button
            onClick={() =>
              writeContractAsync({
                functionName: "issueCertificate",
                args: [certificateId as `0x${string}`, ownerName, courseName],
              })
            }
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold"
          >
            Выдать сертификат
          </button>

          <button
            onClick={() =>
              writeContractAsync({
                functionName: "removeCertificate",
                args: [certificateId as `0x${string}`],
              })
            }
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold"
          >
            Отозвать
          </button>
        </div>
      </div>
    </div>
  );
}
