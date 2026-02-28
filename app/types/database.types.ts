export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          phone: string | null
          profile_image: string | null
          role: 'user' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          name: string
          phone?: string | null
          profile_image?: string | null
          role?: 'user' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          phone?: string | null
          profile_image?: string | null
          role?: 'user' | 'admin'
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_at?: string
        }
      }
      items: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string | null
          category_id: string | null
          condition: 'excellent' | 'good' | 'fair' | 'poor' | null
          location: string | null
          image_url: string | null
          status: 'available' | 'borrowed' | 'unavailable'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string | null
          category_id?: string | null
          condition?: 'excellent' | 'good' | 'fair' | 'poor' | null
          location?: string | null
          image_url?: string | null
          status?: 'available' | 'borrowed' | 'unavailable'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          description?: string | null
          category_id?: string | null
          condition?: 'excellent' | 'good' | 'fair' | 'poor' | null
          location?: string | null
          image_url?: string | null
          status?: 'available' | 'borrowed' | 'unavailable'
          created_at?: string
          updated_at?: string
        }
      }
      borrow_requests: {
        Row: {
          id: string
          item_id: string
          borrower_id: string
          start_date: string
          end_date: string
          status: 'pending' | 'approved' | 'rejected' | 'cancelled' | 'completed'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          item_id: string
          borrower_id: string
          start_date: string
          end_date: string
          status?: 'pending' | 'approved' | 'rejected' | 'cancelled' | 'completed'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          item_id?: string
          borrower_id?: string
          start_date?: string
          end_date?: string
          status?: 'pending' | 'approved' | 'rejected' | 'cancelled' | 'completed'
          created_at?: string
          updated_at?: string
        }
      }
      reviews: {
        Row: {
          id: string
          reviewer_id: string
          reviewed_user_id: string
          item_id: string | null
          rating: number
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          reviewer_id: string
          reviewed_user_id: string
          item_id?: string | null
          rating: number
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          reviewer_id?: string
          reviewed_user_id?: string
          item_id?: string | null
          rating?: number
          comment?: string | null
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          message: string
          type: string
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          message: string
          type?: string
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          message?: string
          type?: string
          is_read?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
