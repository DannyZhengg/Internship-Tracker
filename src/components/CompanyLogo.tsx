type CompanyLogoProps = {
    company: string;
}

function CompanyLogo({ company }: CompanyLogoProps) {
    return (
        <div className="company-logo">
            {company.charAt(0).toUpperCase()}
        </div>
    )
}

export default CompanyLogo