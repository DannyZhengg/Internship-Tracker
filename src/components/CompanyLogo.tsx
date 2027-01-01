import { useState } from 'react'

type CompanyLogoProps = {
    company: string;
}

function CompanyLogo({ company }: CompanyLogoProps) {
    const [failedCompany, setFailedCompany] = useState("")

    const apiKey = import.meta.env.VITE_LOGO_API_KEY

    const logoUrl = `https://img.logo.dev/name/${encodeURIComponent(company)}?token=${apiKey}&size=64&fallback=404`

    return (
        <div className="company-logo">
            {apiKey && failedCompany !== company ? (
                <img
                    src={logoUrl}
                    alt={`${company} logo`}
                    onError={() => setFailedCompany(company)}
                    loading="lazy"
                />
            ) : (
                company.charAt(0).toUpperCase()
            )}
        </div>
    )
}

export default CompanyLogo