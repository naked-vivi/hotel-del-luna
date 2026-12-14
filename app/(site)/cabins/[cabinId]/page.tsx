import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CabinFact from "@/app/_components/cabin-fact";
import CabinNumber from "@/app/_components/cabin-number";
import CabinPrice from "@/app/_components/cabin-price";
import PageHeader from "@/app/_components/page-header";
import SectionHeading from "@/app/_components/section-heading";
import TextExpander from "@/app/_components/text-expander";
import { Button } from "@/app/_components/ui/button";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import { LABEL_CLASS } from "@/app/_lib/constants";

export async function generateMetadata({ params }: CabinPageProps): Promise<Metadata> {
  const { cabinId } = await params;
  const { name } = await getCabin(Number(cabinId));
  return { title: `Cabin ${name}` };
}

export async function generateStaticParams(): Promise<{ cabinId: string }[]> {
  const cabins = await getCabins();
  return cabins.map((cabin) => ({ cabinId: String(cabin.id) }));
}

export default async function Page({ params }: CabinPageProps) {
  const { cabinId } = await params;
  const { name, maxCapacity, regularPrice, discount, image, description } = await getCabin(Number(cabinId));

  return (
    <>
      <PageHeader
        eyebrow="Cabin"
        title={<CabinNumber name={name} />}
        actions={
          <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
            <Link href="/cabins">&larr; All cabins</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="relative aspect-4/3 border border-border">
          <Image
            fill
            preload
            src={image}
            alt={`Cabin ${name}`}
            sizes="(min-width: 1280px) 760px, (min-width: 1024px) 60vw, 100vw"
            className="object-cover"
          />
        </div>

        <aside className="flex flex-col self-start border border-border bg-card">
          <div className="space-y-3 border-b border-border p-6">
            <p className={LABEL_CLASS}>Per night</p>
            <CabinPrice regularPrice={regularPrice} discount={discount} className="text-2xl" />
          </div>
          <dl className="grid grid-cols-2 divide-x divide-border">
            <CabinFact label="Sleeps">Up to {maxCapacity} guests</CabinFact>
            <CabinFact label="Discount">{discount > 0 ? `$${discount} off` : "None"}</CabinFact>
          </dl>
        </aside>
      </div>

      {description && (
        <section className="mt-16 max-w-3xl">
          <SectionHeading eyebrow="The cabin" title="A closer look" />
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            <TextExpander>{description}</TextExpander>
          </p>
        </section>
      )}

      <section className="mt-16 border-t border-border pt-12 text-center">
        <SectionHeading eyebrow="Reservations" title="Reserve today. Pay on arrival." />
      </section>
    </>
  );
}
