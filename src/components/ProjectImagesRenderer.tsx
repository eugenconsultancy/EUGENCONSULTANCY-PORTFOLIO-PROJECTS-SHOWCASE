"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { Lightbox } from "./Lightbox";
import { ZoomIn, Expand } from "lucide-react";
import { CodeModal } from "./CodeModal";
import Image from "next/image";

type ImageInfo = {
  src: string;
  alt: string;
};

type CodeRendererProps = {
  className?: string;
  children?: React.ReactNode;
  inline?: boolean;
};

function ResponsiveTable({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-sm">
        {children}
      </table>
    </div>
  );
}

export function ProjectImagesRenderer({
  content,
  images,
}: {
  content: string;
  images: ImageInfo[];
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [codeModal, setCodeModal] = useState<{ code: string; language?: string } | null>(null);

  const openLightbox = (src: string) => {
    const idx = images.findIndex((img) => img.src === src);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const handleClose = () => setLightboxIndex(null);
  const handlePrev = () =>
    setLightboxIndex((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
  const handleNext = () =>
    setLightboxIndex((prev) =>
      prev !== null ? Math.min(images.length - 1, prev + 1) : null
    );

  const CodeRenderer = ({ className, children, inline, ...props }: CodeRendererProps) => {
    const match = /language-(\w+)/.exec(className || "");
    const language = match ? match[1] : undefined;
    const codeString = String(children).replace(/\n$/, "");

    if (!inline && language) {
      return (
        <div className="relative group my-4">
          <div className="absolute top-2 right-2 left-2 flex justify-between items-center z-10 px-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              {language}
            </span>
            <button
              onClick={() => setCodeModal({ code: codeString, language })}
              className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100"
              aria-label="Expand code"
            >
              <Expand size={12} />
              Expand
            </button>
          </div>
          <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
            <pre className={`${className || ""} p-4 pt-8 text-sm leading-relaxed`} {...props}>
              <code className={className}>{children}</code>
            </pre>
          </div>
        </div>
      );
    }

    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  };

  const ImageRenderer = ({ src, alt }: { src?: string; alt?: string }) => {
    if (!src) return null;
    return (
      <span className="relative inline-block max-w-full my-2">
        <Image
          src={src}
          alt={alt || ""}
          width={800}
          height={450}
          className="cursor-zoom-in rounded-lg hover:opacity-90 transition-opacity shadow-sm"
          style={{ maxWidth: "100%", height: "auto" }}
          onClick={() => openLightbox(src)}
          loading="lazy"
        />
      </span>
    );
  };

  const showGallery = images.length > 1;

  return (
    <>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[
            rehypeHighlight,
            rehypeSlug,
            rehypeRaw,          // allow HTML in markdown
            rehypeSanitize,      // sanitize the HTML to prevent XSS
          ]}
          components={{
            code: CodeRenderer,
            img: ImageRenderer,
            table: ({ children }) => <ResponsiveTable>{children}</ResponsiveTable>,
            thead: ({ children }) => (
              <thead className="bg-gray-50 dark:bg-gray-800/50">{children}</thead>
            ),
            th: ({ children }) => (
              <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="px-4 py-3 text-gray-600 dark:text-gray-300 border-t border-gray-200 dark:border-gray-800">
                {children}
              </td>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      {showGallery && (
        <div className="mt-12">
          <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Project Gallery
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 hover:shadow-xl transition-all duration-300 h-64 cursor-pointer"
                onClick={() => {
                  const foundIdx = images.findIndex((i) => i.src === img.src);
                  if (foundIdx !== -1) setLightboxIndex(foundIdx);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    const foundIdx = images.findIndex((i) => i.src === img.src);
                    if (foundIdx !== -1) setLightboxIndex(foundIdx);
                  }
                }}
                aria-label={`View ${img.alt || `image ${idx + 1}`} in lightbox`}
              >
                <Image
                  src={img.src}
                  alt={img.alt || `Gallery image ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ZoomIn className="w-10 h-10 text-white drop-shadow-lg" />
                </div>
                {img.alt && (
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-sm text-white bg-gradient-to-t from-black/70 to-transparent">
                    {img.alt}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}

      {codeModal && (
        <CodeModal
          code={codeModal.code}
          language={codeModal.language}
          onClose={() => setCodeModal(null)}
        />
      )}
    </>
  );
}
