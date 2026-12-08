'use client';

import { useState } from 'react';
import Image from 'next/image';
import { credentials, type CredentialItem } from '@/data/about';
import { getImageMeta } from '@/lib/image-meta';
import { CertificateDrawer } from '@/components/drawers/CertificateDrawer';

export function CredentialsCarousel() {
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);

  return (
    <>
      <ul className="certificates-list has-scrollbar">
        {credentials.map((cred) => {
          const imgMeta = getImageMeta(cred.image);
          return (
            <li key={cred.id} className="certificate-card">
              <button
                type="button"
                style={{ width: '100%' }}
                onClick={() => setSelectedCredential(cred)}
                aria-label={`View details for ${cred.title}`}
              >
                <div className="certificate-thumb">
                  <Image
                    src={cred.image}
                    alt={cred.title}
                    width={imgMeta.width}
                    height={imgMeta.height}
                    loading="eager"
                    unoptimized={imgMeta.isSvg}
                  />
                </div>
                <p className="certificate-name">{cred.title}</p>
                <p className="certificate-meta">
                  {cred.issuer} • {cred.date}
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      <CertificateDrawer
        credential={selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
    </>
  );
}
