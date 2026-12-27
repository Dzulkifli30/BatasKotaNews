import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { urlForImage } from "@/sanity/lib/image";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mt-10 font-serif text-3xl font-semibold leading-tight">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 font-serif text-2xl font-semibold leading-tight">{children}</h3>,
    normal: ({ children }) => <p className="mt-5 leading-[1.75]">{children}</p>,
    blockquote: ({ children }) => <blockquote className="my-7 border-l-4 border-accent pl-5 font-serif text-xl italic leading-relaxed text-muted">{children}</blockquote>,
  },
  list: { bullet: ({ children }) => <ul className="my-5 list-disc space-y-2 pl-6 leading-relaxed marker:text-accent">{children}</ul>, number: ({ children }) => <ol className="my-5 list-decimal space-y-2 pl-6 leading-relaxed marker:text-accent">{children}</ol> },
  marks: { link: ({ children, value }) => <a href={value?.href} target="_blank" rel="noreferrer" className="font-medium text-accent underline decoration-accent-soft underline-offset-4">{children}</a> },
  types: {
    image: ({ value }) => {
      const image = urlForImage(value)?.width(1200).auto("format").url();
      if (!image) return null;
      return <figure className="my-8"><Image src={image} alt={value.alt || "Gambar artikel"} width={1200} height={675} sizes="(min-width: 768px) 70ch, 100vw" className="aspect-video rounded-lg object-cover" />{value.caption && <figcaption className="mt-2 text-center text-xs text-muted">{value.caption}</figcaption>}</figure>;
    },
  },
};

export function PortableTextCustom({ value }: { value: unknown[] }) {
  return <PortableText value={value} components={components} />;
}
