export interface Comment {
  id: number;
  suggestion_id: number;
  author?: string;
  content: string;
  status: string;
  created_at?: string | Date;
}
