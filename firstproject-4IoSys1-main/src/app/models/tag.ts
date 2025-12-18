export interface Tag {
  id: number;
  name: string;
  description?: string;
  color?: string;
  status: string;
  created_at?: string | Date;
}
