/* author: A-Z Truck Sales */
/* datePublished: 2026-04-27 */
/* application/ld+json */

import React from 'react'
import Link from 'next/link'
import JsonLd from '@/components/global/JsonLd'

const guideSections = [
  {
    heading: 'Where is A-Z Truck Sales located?',
    summary:
      'We have two branches in Gauteng, in Alberton and Boksburg, serving Johannesburg, Ekurhuleni and the East Rand. We also deliver trucks across South Africa.',
    content: (
      <p>
        We have two branches in Gauteng, in Alberton and Boksburg, serving
        Johannesburg, Ekurhuleni and the East Rand. We also deliver trucks
        across South Africa.
      </p>
    ),
  },
  {
    heading: 'Do your prices include VAT?',
    summary:
      'Yes, every price on our site includes VAT at the standard rate of 15%, and each listing also shows the price without VAT. VAT-registered businesses can usually claim that VAT back as input tax.',
    content: (
      <p>
        Yes, every price on our site includes{' '}
        <a
          href="https://www.sars.gov.za/types-of-tax/value-added-tax/"
          className="font-semibold text-gray-900 underline underline-offset-2 hover:text-amber-700"
        >
          VAT at the standard rate of 15%
        </a>
        , and each listing also shows the price without VAT. VAT-registered
        businesses can usually claim that VAT back as input tax.
      </p>
    ),
  },
  {
    heading: 'Can I trade in my current truck?',
    summary:
      'Yes, we take trade-ins and put the value towards your next truck. Send us the make, model, mileage, condition and service history so we can value it before you visit.',
    content: (
      <p>
        Yes, we take trade-ins and put the value towards your next truck. Send
        us the make, model, mileage, condition and service history so we can
        value it before you visit.
      </p>
    ),
  },
  {
    heading: 'Do you offer finance on used trucks?',
    summary:
      'Finance is available to qualifying buyers through our bank and lender partners. Have your ID, proof of income or business financials and bank statements ready before you apply.',
    content: (
      <p>
        Finance is available to qualifying buyers through our bank and lender
        partners. Have your ID, proof of income or business financials and
        bank statements ready, and read our{' '}
        <Link href="/guides/finance-trade-ins-export" className="font-semibold text-gray-900 underline underline-offset-2 hover:text-amber-700">
          guide to finance, trade-ins and export
        </Link>
        .
      </p>
    ),
  },
  {
    heading: 'Can I buy a truck for export to a neighbouring country?',
    summary:
      'Yes, we sell to buyers in SADC countries such as Zimbabwe, Zambia, Botswana, Mozambique and Namibia. We help with the export paperwork, including NATIS clearance, roadworthy certificates and export permits.',
    content: (
      <p>
        Yes, we sell to buyers in SADC countries such as Zimbabwe, Zambia,
        Botswana, Mozambique and Namibia. We help with the export paperwork,
        including NATIS clearance, roadworthy certificates and export permits.
      </p>
    ),
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: guideSections.map((s) => ({
    '@type': 'Question',
    name: s.heading,
    acceptedAnswer: {
      '@type': 'Answer',
      text: s.summary,
    },
  })),
}

/* <h1>A-Z Truck Sales Components</h1> */ export default function FAQSection() {
  return (
    <section className="py-20 bg-neutral-50">
      <JsonLd data={faqSchema} />
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Buying from A-Z Truck Sales: your questions answered
            </h2>
            <p className="text-neutral-600 text-lg">
              Branches, VAT, trade-ins, finance and export. For
              advice on choosing and inspecting a used truck, read our{' '}
              <Link
                href="/guides/buying-guide"
                className="text-amber-600 hover:underline"
              >
                full buying guide
              </Link>
              .
            </p>
          </div>

          <div className="space-y-12">
            {guideSections.map((section, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-8 border border-neutral-200"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {section.heading}
                </h3>
                <div className="text-neutral-600 leading-relaxed">
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
