
export type ItemType = 'PDF' | 'VIDEO';

export interface LibraryItem {
  id: string;
  name: string;
  description: string;
  type: ItemType;
  fileUrl: string;
  uploader: string;
  dateAdded: number;
  aiSummary?: string;
  size: string;
  tags: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
