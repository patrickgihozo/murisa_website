import Link from "next/link";

import { PageHeader } from "@/components/common/page-header";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/ui/container";
import { ContentCard } from "@/components/ui/content-card";
import { getDonationSettings } from "@/sanity/lib/donations";
import { getWebsiteSettings } from "@/sanity/lib/settings";

export default async function DonatePage() {
  const [donations, website] = await Promise.all([
    getDonationSettings(),
    getWebsiteSettings(),
  ]);
  const contactEmail = donations.contactEmail || website.email;
  const canDonate =
    donations.enabled && (donations.methods.length > 0 || Boolean(donations.paymentLink));

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Make a difference"
        title={donations.heading}
        description={donations.introduction}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title={canDonate ? "Choose how to contribute" : "Donation arrangements"}
            description={donations.usageNote}
          />

          {canDonate ? (
            <>
              {donations.methods.length > 0 && (
                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {donations.methods.map((method, index) => (
                    <ContentCard key={method._key || `${method.name}-${index}`}>
                      <p className="eyebrow">{method.name}</p>
                      <h2 className="mt-3 text-2xl font-bold">{method.provider || method.name}</h2>
                      <dl className="mt-5 space-y-4">
                        <div>
                          <dt className="text-sm font-bold text-foreground-muted">Account name</dt>
                          <dd className="mt-1 font-semibold">{method.accountName}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-bold text-foreground-muted">Account / number</dt>
                          <dd className="mt-1 break-words text-xl font-bold text-primary">
                            {method.accountNumber}
                          </dd>
                        </div>
                      </dl>
                      {method.instructions && (
                        <p className="mt-5 text-base leading-7 text-foreground-muted">
                          {method.instructions}
                        </p>
                      )}
                    </ContentCard>
                  ))}
                </div>
              )}
              {donations.paymentLink && (
                <a
                  className="button button-primary mt-10"
                  href={donations.paymentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Continue to secure payment
                </a>
              )}
            </>
          ) : (
            <ContentCard className="mt-10 max-w-3xl">
              <h2 className="text-2xl font-bold">Contact the association to donate</h2>
              <p className="mt-3 text-foreground-muted">
                The MURISA team will provide the current verified donation guidance directly.
                Please do not send funds using details received from unofficial sources.
              </p>
              <a className="button button-primary mt-6" href={`mailto:${contactEmail}`}>
                Ask about supporting MURISA
              </a>
            </ContentCard>
          )}

          <p className="mt-10 max-w-3xl text-sm leading-6 text-foreground-muted">
            For your security, use only the official details shown on this page. If anything is
            unclear, <Link className="font-bold text-primary hover:text-primary-dark" href="/contact">contact MURISA</Link> before paying.
          </p>
        </Container>
      </section>
    </main>
  );
}
