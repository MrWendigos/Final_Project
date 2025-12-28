import CertificateAdmin from "~~/components/certificates/CertificateAdmin";
import CertificateVerifier from "~~/components/certificates/CertificateVerifier";
import PageHeader from "~~/components/certificates/PageHeader";

export default function CertificatesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 p-10">
      <div className="max-w-3xl mx-auto space-y-10">
        <PageHeader />
        <CertificateVerifier />
        <CertificateAdmin />
      </div>
    </div>
  );
}
