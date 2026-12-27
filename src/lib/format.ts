export function formatDate(date: string) {
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(new Date(date));
}

export function readingTime(blocks: unknown[] = []) {
  const words = blocks
    .flatMap((block) => (typeof block === "object" && block && "children" in block ? (block.children as { text?: string }[]) : []))
    .map((child) => child.text ?? "")
    .join(" ")
    .trim()
    .split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}

export function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "Baru saja";
  }

  const minutes = Math.floor(diffInSeconds / 60);
  if (minutes < 60) {
    return `${minutes} menit yang lalu`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} jam yang lalu`;
  }

  const days = Math.floor(hours / 24);
  if (days < 7) {
    return `${days} hari yang lalu`;
  }

  const weeks = Math.floor(days / 7);
  if (weeks < 4) {
    return `${weeks} minggu yang lalu`;
  }

  const months = Math.floor(days / 30);
  if (months < 12) {
    return `${months} bulan yang lalu`;
  }

  const years = Math.floor(days / 365);
  return `${years} tahun yang lalu`;
}