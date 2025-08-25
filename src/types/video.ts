export interface Video {
  id: string;
  title: string;
  description: string | null;
  content_url: string;
  created_at: string;
  updated_at: string;
}

export interface VideoListResponse {
  data: Video[] | null;
  error: any;
}
