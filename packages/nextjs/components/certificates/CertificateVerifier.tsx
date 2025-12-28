"use client";

import { useState } from "react";
import { useScaffoldReadContract } from "~~/hooks/scaffold-eth";

export default function CertificateVerifier() {
  const [certificateId, setCertificateId] = useState("");

  const { data } = useScaffoldReadContract({
    contractName: "CertificateRegistry",
    functionName: "verifyCertificate",
    args: [certificateId as `0x${string}`],
  });

  const isValid = data?.[0];

  return (
    <div className="rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Проверка сертификата</h2>

      <input
        value={certificateId}
        onChange={e => setCertificateId(e.target.value)}
        placeholder="Certificate ID (bytes32)"
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
      />

      {data && (
        <div className={`mt-4 p-4 rounded-lg ${isValid ? "border border-green-400" : "border border-red-400"}`}>
          {isValid ? (
            <>
              <p className="text-green-700 font-semibold">Сертификат действителен</p>
              <p>
                <b>Владелец:</b> {data[1]}
              </p>
              <p>
                <b>Курс:</b> {data[2]}
              </p>
              <p>
                <b>Дата выдачи:</b> {new Date(Number(data[3]) * 1000).toLocaleDateString()}
              </p>
            </>
          ) : (
            <p className="text-red-700 font-semibold">Сертификат не найден</p>
          )}
        </div>
      )}
    </div>
  );
}
