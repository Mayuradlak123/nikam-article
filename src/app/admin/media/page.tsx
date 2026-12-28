import { AdminMediaManager } from "@/components/admin-media-manager";

export default function AdminMediaPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
          Assets
        </p>
        <h1 className="mt-1 font-serif text-3xl font-medium text-ink">Media Library</h1>
      </div>
      <AdminMediaManager />
    </div>
  );
}
