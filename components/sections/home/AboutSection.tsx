/* author: A-Z Truck Sales */
/* datePublished: 2026-04-27 */
/* application/ld+json */

import Image from 'next/image'
import Link from 'next/link'

/* <h1>A-Z Truck Sales Components</h1> */ export default function AboutSection() {
  return (
    <section className="py-26 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why buy from A-Z Truck Sales?
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              We have sold used rigid trucks in Gauteng since 1999. We buy
              trucks, recondition them in our own workshop and sell them to
              fleet owners, contractors, logistics companies and owner-drivers
              who need a truck that works from day one.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Having a workshop and a{' '}
              <Link href="/spares" className="font-bold hover:underline">
                truck spares business
              </Link>{' '}
              under one roof means we know what a truck needs before we price
              it. You can{' '}
              <Link href="/locations" className="font-bold hover:underline">
                visit our Alberton and Boksburg branches
              </Link>{' '}
              to see stock, or send us the work you need a truck for and we
              will suggest a match.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-300">100+</div>
                <div className="text-gray-600">Trucks in Stock</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-300">25+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
          <div>
            <Image
              src="/images/dealer.webp"
              alt="Dealership Image"
              width={800}
              height={600}
              unoptimized
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
