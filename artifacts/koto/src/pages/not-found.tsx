import { useEffect } from "react";
import { Link } from "wouter";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { updatePageSEO } from "@/utils/seo";
import { useStrings } from "../contexts/LocaleContext";
import { Sticker } from "../components/practice/Sticker";

export default function NotFound() {
  const t = useStrings();
  const notFound = t.common.notFound;
  useEffect(() => {
    updatePageSEO(notFound.seoTitle, notFound.seoDescription, { noindex: true });
  }, [notFound]);

  return (
    <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10">
      <div className="pg-empty">
        <p aria-hidden="true" className="nb-lost"><span>4</span><span><Sticker pose="crying" eager className="w-full h-auto" /></span><span>4</span></p>
        <h1 className="pg-h2">{notFound.seoTitle}</h1>
        <p className="pg-lead">{notFound.message}</p>
        <Link href="/" className="pg-btn pg-btn-primary">
          <MaterialIcon name="home" filled size={20} />
          {notFound.backHome}
        </Link>
      </div>
    </div>
  );
}
