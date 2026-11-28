export interface NoteLink {
  label: string;
  href: string;
}

export interface Note {
  slug: string;
  title: string;
  desc: string;
  topic: string; // short mono tag, e.g. "Databases"
  status?: string; // e.g. "Study notes, in progress"
  createdAt: string; // YYYY-MM-DD
  updatedAt: string; // YYYY-MM-DD, bump when the note changes
  links: NoteLink[];
  Body: () => JSX.Element;
}
