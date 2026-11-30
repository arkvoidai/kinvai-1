import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Download, Infinity as InfinityIcon, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyCatalogueBanner } from '../components/layout/EmptyCatalogueBanner';
import { ProductCard, ProductCardSkeleton } from '../components/layout/ProductCard';
import { Button, PriceTag, ProductCover, TagPill } from '../components/primitives';
import { useCart } from '../lib/cart/CartProvider';
import { getFeatured } from '../lib/data/repository';
import type { Product } from '../lib/data/types';
import { usePageMeta } from '../lib/seo/usePageMeta';

const COLLECTION_SURFACES: Record<string, string> = {
  apricot: 'bg-peach-muted',
  butter: 'bg-butter-muted',
  lilac: 'bg-lilac-muted',
  rose: 'bg-rose-muted',
  cocoa: 'bg-stone',
};

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Find the right starting point',
    detail: 'Browse by the work you need to do, then open a product to inspect what is included.',
  },
  {
    number: '02',
    title: 'Know what you are buying',
    detail: 'Every product page lists its files, formats, requirements and first-use guidance.',
  },
  {
    number: '03',
    title: 'Pick up where it matters',
    detail: 'After payment is confirmed, your purchase appears in your account library for download.',
  },
] as const;

const FAQ_ITEMS = [
  {
    question: 'Are Kinvai products physical items?',
    answer: 'No. Kinvai sells downloadable digital products. The product page lists the exact files and formats before you buy.',
  },
  {
    question: 'Can I inspect a product before purchasing?',
    answer: 'Yes. Open any product page to review its gallery, included files, requirements and first-hour guidance.',
  },
  {
    question: 'Where do my downloads go?',
    answer: 'After payment is verified, your purchase is added to your Kinvai account library. You can return there to download your files.',
  },
] as const;

export function HomePage() {
  usePageMeta({
    title: 'Kinvai — The hard first draft, already done.',
    description: 'Spreadsheets, playbooks, templates and worlds, built properly once, so your project starts at step two.',
  });

  const { collections, catalogueProducts, catalogueIsPreview, catalogueLoaded } = useCart();
  const [featured, setFeatured] = useState<Product[]>([]);
  const [featuredPreview, setFeaturedPreview] = useState(false);
  const [featuredLoaded, setFeaturedLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    getFeatured(8)
      .then((result) => {
        if (!active) return;
        setFeatured(result.data);
        setFeaturedPreview(result.isPreviewData);
        setFeaturedLoaded(true);
      })
      .catch(() => {
        if (active) setFeaturedLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const products = useMemo(() => {
    const seen = new Set<string>();
    return [...featured, ...catalogueProducts].filter((product) => {
      if (seen.has(product.id)) return false;
      seen.add(product.id);
      return true;
    });
  }, [featured, catalogueProducts]);

  const orderedCollections = useMemo(
    () => [...collections].sort((a, b) => a.sort_order - b.sort_order).slice(0, 4),
    [collections]
  );

  const collectionById = useMemo(
    () => new Map(collections.map((collection) => [collection.id, collection])),
    [collections]
  );

  const heroProduct = products[0] ?? null;
  const heroCollection = heroProduct?.collection_id
    ? collectionById.get(heroProduct.collection_id) ?? null
    : null;
  const heroSurface = heroCollection
    ? COLLECTION_SURFACES[heroCollection.accent] ?? 'bg-stone'
    : 'bg-stone';
  const isPreviewData = catalogueIsPreview || featuredPreview;
  const loading = !catalogueLoaded && !featuredLoaded;

  return (
    <div className="kv-container flex flex-col gap-16 py-5 pb-20 sm:gap-20 sm:py-8 lg:gap-24 lg:py-10">
      <section
        aria-label="Kinvai introduction"
        className="overflow-hidden rounded-[30px] border border-line bg-surface lg:rounded-[36px]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center gap-8 p-6 sm:p-9 lg:col-span-7 lg:gap-10 lg:p-14 xl:p-16">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                Ready-made systems
              </span>
              {isPreviewData && <TagPill tone="warning">Preview data</TagPill>}
            </div>

            <div className="flex flex-col gap-5">
              <h1 className="max-w-[780px] text-[clamp(2.75rem,6.8vw,5.5rem)] font-light leading-[0.99] tracking-[-0.065em] text-ink text-balance">
                The hard first draft,
                <span className="block font-semibold">already <span className="font-accent-serif font-normal italic">done.</span></span>
              </h1>
              <p className="max-w-[46ch] text-base leading-[1.65] text-ink-2 sm:text-lg">
                Spreadsheets, playbooks, templates and worlds, built properly once, so your project starts at step two.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button variant="primary" size="lg" to="/shop" className="min-h-12 w-full sm:w-auto">
                Explore the shop
                <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="lg" to="/how-it-works" className="min-h-12 w-full sm:w-auto">
                How it works
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5 text-xs text-ink-2 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                Instant download
              </span>
              <span className="inline-flex items-center gap-2">
                <InfinityIcon size={16} strokeWidth={1.75} aria-hidden="true" />
                Yours for life
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
                Secure checkout
              </span>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-5 border-t border-line bg-page/70 p-4 sm:p-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-7">
            {heroProduct ? (
              <>
                <div className="flex items-center justify-between gap-3 px-1">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-2">
                    A place to begin
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                    Featured system
                  </span>
                </div>
                <Link
                  to={'/products/' + heroProduct.slug}
                  viewTransition
                  aria-label={'Preview ' + heroProduct.name}
                  className="group flex min-w-0 flex-1 flex-col overflow-hidden rounded-[24px] border border-line bg-surface p-3 transition-colors hover:border-line-strong sm:p-4"
                >
                  <div className={'flex min-h-[250px] flex-1 items-center justify-center rounded-[18px] p-4 sm:min-h-[320px] sm:p-6 ' + heroSurface}>
                    <div className="w-full max-w-[260px] transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:-translate-y-1">
                      <ProductCover
                        product={heroProduct}
                        collection={heroCollection}
                        ratio="4/5"
                        size="md"
                        priority
                        sizes="(max-width: 1024px) 78vw, 320px"
                        className="rounded-[16px]"
                      />
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-3 px-1 pb-1 pt-4">
                    <div className="min-w-0">
                      {heroCollection && (
                        <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2">
                          {heroCollection.name}
                        </span>
                      )}
                      <h2 className="line-clamp-2 text-base font-semibold tracking-tight text-ink sm:text-lg">
                        {heroProduct.name}
                      </h2>
                      {heroProduct.tagline && (
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-2 sm:text-sm">
                          {heroProduct.tagline}
                        </p>
                      )}
                    </div>
                    <span className="flex shrink-0 flex-col items-end gap-2">
                      <PriceTag cents={heroProduct.price_cents} size="md" />
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                        <ArrowUpRight size={17} strokeWidth={1.8} />
                      </span>
                    </span>
                  </div>
                </Link>
                <p className="px-1 text-[11px] leading-relaxed text-ink-2">
                  Open the product page to inspect the files, formats and purchase options.
                </p>
              </>
            ) : (
              <div className="flex h-full flex-col justify-center gap-5 rounded-[24px] border border-line bg-surface p-6 sm:p-8">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-2">Find your starting point</span>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Four ways to get a head start.</h2>
                  <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-ink-2">
                    Browse by the kind of work you want to move forward.
                  </p>
                </div>
                <div className="flex flex-col divide-y divide-line border-t border-line">
                  {orderedCollections.map((collection, index) => (
                    <Link
                      key={collection.id}
                      to={'/collections/' + collection.slug}
                      viewTransition
                      className="group flex min-h-14 items-center justify-between gap-3 py-3 text-ink"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="font-mono text-[10px] tabular-nums text-ink-2">0{index + 1}</span>
                        <span className="truncate text-sm font-medium">{collection.name}</span>
                      </span>
                      <ArrowUpRight size={16} className="shrink-0 text-ink-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
                <Button variant="secondary" to="/collections">Browse collections</Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-products-heading" className="flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[680px]">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-2">The catalogue</span>
            <h2 id="home-products-heading" className="mt-2 text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-ink">
              Good work starts <span className="font-accent-serif font-normal italic">somewhere.</span>
            </h2>
          </div>
          <Link to="/shop" viewTransition className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-ink transition-colors hover:text-brand-deep sm:self-auto">
            Browse all systems
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 min-[390px]:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => <ProductCardSkeleton key={item} variant="standard" />)}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 min-[390px]:grid-cols-2 xl:grid-cols-4">
            {products.slice(0, 4).map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                collection={product.collection_id ? collectionById.get(product.collection_id) ?? null : null}
                isPreviewData={isPreviewData}
                priority={index < 2}
              />
            ))}
          </div>
        ) : (
          <EmptyCatalogueBanner />
        )}
      </section>

      <section aria-labelledby="home-collections-heading" className="flex flex-col gap-6 sm:gap-8">
        <div className="max-w-[680px]">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-2">Collections</span>
          <h2 id="home-collections-heading" className="mt-2 text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-ink">
            Four ways to get a <span className="font-accent-serif font-normal italic">head start.</span>
          </h2>
        </div>
        {orderedCollections.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {orderedCollections.map((collection, index) => (
              <Link
                key={collection.id}
                to={'/collections/' + collection.slug}
                viewTransition
                className={'group flex min-h-[190px] flex-col justify-between rounded-[24px] border border-ink/[0.07] p-5 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none sm:min-h-[220px] sm:p-6 ' + (COLLECTION_SURFACES[collection.accent] ?? 'bg-stone')}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-2">0{index + 1}</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-surface/80 text-ink transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                    <ArrowUpRight size={17} strokeWidth={1.8} />
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl">{collection.name}</h3>
                  {collection.tagline && <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-ink-2">{collection.tagline}</p>}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-ink-2">Collections will appear here as they become available.</p>
            <Link to="/shop" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink hover:text-brand-deep">
              Browse the shop <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      <section aria-labelledby="home-process-heading" className="rounded-[30px] border border-line bg-surface p-6 sm:p-9 lg:rounded-[36px] lg:p-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-2">A clearer way to start</span>
            <h2 id="home-process-heading" className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-ink">
              From browse to <span className="font-accent-serif font-normal italic">first use.</span>
            </h2>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-ink-2">
              Know what is included before you buy, and where to find it afterwards.
            </p>
          </div>
          <div className="flex flex-col lg:col-span-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="grid grid-cols-[42px_1fr] gap-4 border-t border-line py-5 sm:grid-cols-[56px_1fr] sm:gap-5">
                <span className="font-mono text-xs tabular-nums text-ink-2">{step.number}</span>
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-ink sm:text-lg">{step.title}</h3>
                  <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-ink-2">{step.detail}</p>
                </div>
              </div>
            ))}
            <div className="border-t border-line pt-5">
              <Link to="/how-it-works" viewTransition className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink hover:text-brand-deep">
                Read how it works
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-faq-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-2">Good to know</span>
          <h2 id="home-faq-heading" className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-ink">
            A few things, <span className="font-accent-serif font-normal italic">answered.</span>
          </h2>
          <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-ink-2">
            Clear information on digital files, product previews and downloads.
          </p>
          <Link to="/support" viewTransition className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink hover:text-brand-deep">
            Visit support <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="flex flex-col border-y border-line lg:col-span-8">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group border-b border-line last:border-b-0">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-medium text-ink marker:content-none sm:text-base">
                <span>{item.question}</span>
                <ChevronDown size={18} strokeWidth={1.7} className="shrink-0 text-ink-2 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-[66ch] pb-5 pr-8 text-sm leading-relaxed text-ink-2">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-7 rounded-[30px] bg-ink px-6 py-9 text-ink-on-dark sm:flex-row sm:items-center sm:px-10 sm:py-12 lg:rounded-[36px] lg:px-14 lg:py-14">
        <div className="max-w-[620px]">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-on-dark-muted">Your next starting point</span>
          <h2 className="mt-3 text-[clamp(2.25rem,4.8vw,4rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-ink-on-dark">
            Make room for the work that matters.
          </h2>
          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-on-dark-muted sm:text-base">
            Start with a system that gives your next idea a little more structure.
          </p>
        </div>
        <Link to="/shop" viewTransition className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:bg-page">
          Explore the shop
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
