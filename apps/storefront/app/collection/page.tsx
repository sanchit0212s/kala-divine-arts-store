import { Suspense } from "react";
import CollectionContent from "./CollectionContent";

export default function CollectionPage() {
  return (
    <Suspense fallback={
      <div className="bg-surface min-h-screen flex items-center justify-center">
        <div className="font-body text-on-surface-faint text-sm">Loading collection...</div>
      </div>
    }>
      <CollectionContent />
    </Suspense>
  );
}
